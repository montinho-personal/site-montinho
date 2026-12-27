/**
 * Calculadora de preço de personal (Alphaville e região).
 * Trava as regras de honestidade: sempre faixa, arredondamento único,
 * fallback declarado e nenhuma palavra que finja pesquisa de campo.
 */
import * as fs from "fs";
import { FORMATOS, FREQUENCIAS, LOCAIS, PACOTE_AULA, REFERENCIAS, arredondar, calcular, sessoesPorMes } from "../lib/preco-personal";

let falhas = 0;
const ok = (nome: string, cond: boolean, extra = "") => { if (!cond) { falhas++; console.log(`  FALHOU  ${nome} ${extra}`); } else console.log(`  ok      ${nome}`); };

ok("sessões por mês: 1×=4, 2×=9, 3×=13, 4×=17, 5×=22", [1, 2, 3, 4, 5].map((f) => sessoesPorMes(f as 1)).join() === "4,9,13,17,22");
ok("arredonda para a dezena até R$ 1.000", arredondar(454) === 450 && arredondar(455) === 460 && arredondar(1000) === 1000);
ok("arredonda para a cinquentena acima de R$ 1.000", arredondar(1024) === 1000 && arredondar(1026) === 1050 && arredondar(2318) === 2300);

const todos = LOCAIS.flatMap((l) => FORMATOS.flatMap((f) => FREQUENCIAS.map((q) => calcular(l.id, f.id, q))));
ok("todo resultado é faixa (mínimo menor que máximo)", todos.every((r) => r.mensal[0] < r.mensal[1] && (!r.avulsa || r.avulsa[0] < r.avulsa[1]) && (!r.aulaNoPacote || r.aulaNoPacote[0] < r.aulaNoPacote[1])));
ok("todo valor exibido obedece ao arredondamento", todos.every((r) => [...r.mensal, ...(r.aulaNoPacote ?? [])].every((v) => v === arredondar(v))));
ok("mensal presencial = aula no pacote × sessões, arredondado", todos.filter((r) => r.formato.presencial).every((r) => r.mensal[0] === arredondar(PACOTE_AULA[r.local.id][0] * r.sessoes) && r.mensal[1] === arredondar(PACOTE_AULA[r.local.id][1] * r.sessoes)));
ok("aula no pacote: R$ 50 a 300 em Alphaville, Tamboré e Aldeia; R$ 40 a 250 em Barueri e Santana", ["alphaville", "tambore", "aldeia-da-serra"].every((l) => PACOTE_AULA[l as "alphaville"].join() === "50,300") && ["barueri-centro", "santana-de-parnaiba"].every((l) => PACOTE_AULA[l as "alphaville"].join() === "40,250"));
ok("mais aulas nunca custam menos por mês", LOCAIS.every((l) => { const m = [1, 2, 3, 5].map((f) => calcular(l.id, "academia", f as 1).mensal[1]); return m[0] < m[1] && m[1] < m[2] && m[2] < m[3]; }));
ok("online é mensal e não muda com a frequência", LOCAIS.every((l) => FREQUENCIAS.every((f) => { const r = calcular(l.id, "online", f); return r.avulsa === null && r.aulaNoPacote === null && r.mensal[0] === REFERENCIAS[l.ref].online[0] && r.mensal[1] === REFERENCIAS[l.ref].online[1]; })));
ok("Alphaville 3×: R$ 650 a R$ 3.900 por mês", calcular("alphaville", "condominio", 3).mensal.join() === "650,3900");
ok("online parte de R$ 110 por mês em todos os locais", LOCAIS.every((l) => calcular(l.id, "online", 3).mensal[0] === 110));
ok("aula avulsa: R$ 100 a 350 em Alphaville, Tamboré e Aldeia; R$ 90 a 220 em Barueri e Santana", ["alphaville", "tambore", "aldeia-da-serra"].every((l) => calcular(l as "alphaville", "academia", 3).avulsa!.join() === "100,350") && ["barueri-centro", "santana-de-parnaiba"].every((l) => calcular(l as "alphaville", "academia", 3).avulsa!.join() === "90,220"));
ok("Barueri 2×: R$ 360 a R$ 2.250 por mês", calcular("barueri-centro", "academia", 2).mensal.join() === "360,2250");
ok("fallback nunca é silencioso", LOCAIS.filter((l) => l.id !== l.ref).every((l) => !!l.aviso && l.aviso.includes(REFERENCIAS[l.ref].nome)));
ok("local com faixa própria não leva aviso", LOCAIS.filter((l) => l.id === l.ref).every((l) => l.aviso === null));
ok("a memória diz de onde vem cada número", todos.every((r) => /informad[ao] pelo Montinho/.test(r.memoria[0]) && r.memoria.filter((m) => /R\$ \d.* a R\$|Teto:/.test(m) && !m.startsWith("Faixa mensal")).every((m) => m.includes("informada pelo Montinho") || m.includes("referência editorial"))));

const fontes = ["app/ferramentas/calculadora-preco-personal-trainer-alphaville/page.tsx", "components/preco/CalculadoraPrecoPersonal.tsx"].map((f) => fs.readFileSync(f, "utf8")).join("\n");
const semComentario = fontes.replace(/\/\*[\s\S]*?\*\//g, "");
ok("a página não afirma preço médio", !/preço médio de R\$|custa, em média|em média R\$/i.test(semComentario));
ok("a página não cita conselho profissional", !/\bCREF\b|\bCONFEF\b|Educação Física/i.test(fontes));
ok("a página não fala em dieta", !/dieta|plano alimentar|cardápio/i.test(semComentario));
ok("a página não cita academia como local confirmado além da Arena 18", !/Ironberg|Bodytech|Bio Ritmo|Smart Fit|Bluefit|Gaviões|NitroGym/i.test(semComentario));
ok("o cálculo não chama servidor", !/fetch\(|"use server"|\/api\//.test(fs.readFileSync("components/preco/CalculadoraPrecoPersonal.tsx", "utf8") + fs.readFileSync("lib/preco-personal.ts", "utf8")));

console.log("================================================================");
// ── Auditoria de 27/12/2026 ──
{
  const { avisoDe } = require("../lib/preco-personal");
  const comp2 = require("fs").readFileSync("components/preco/CalculadoraPrecoPersonal.tsx", "utf8");
  ok("aviso do teto do online não aparece no presencial de Tamboré e Aldeia", ["tambore", "aldeia-da-serra"].every((l) => avisoDe(calcular(l as never, "condominio", 3)) === null && /Teto do online/.test(avisoDe(calcular(l as never, "online", 3)) ?? "")));
  ok("aviso de Barueri (cidade inteira) continua em todos os formatos", !!avisoDe(calcular("barueri-centro", "academia", 2)) && !!avisoDe(calcular("barueri-centro", "online", 2)));
  ok("a tela usa avisoDe", /avisoDe\(res\) &&/.test(comp2) && !/res\.local\.aviso/.test(comp2));
  const mem = (l: string, f: string, n: number) => calcular(l as never, f as never, n as never).memoria.join(" | ");
  ok("3× por semana: '= 13.' sem 'arredondado para 13'", /3 × 52 ÷ 12 = 13\./.test(mem("alphaville", "condominio", 3)) && !/arredondado para 13/.test(mem("alphaville", "condominio", 3)));
  ok("4× por semana: '17,3, arredondado para 17'", /17,3, arredondado para 17/.test(mem("alphaville", "condominio", 4)));
  let semArred = true;
  for (const l of ["alphaville", "tambore", "aldeia-da-serra", "barueri-centro", "santana-de-parnaiba"]) for (const n of [1, 2, 3, 4, 5]) if (/Arredondamento/.test(mem(l, "academia", n))) semArred = false;
  ok("linha de arredondamento só aparece quando muda algum valor (hoje, nunca)", semArred);
  ok("arredondar: 995, 1.004, 1.025 e 1.074", arredondar(995) === 1000 && arredondar(1004) === 1000 && arredondar(1025) === 1050 && arredondar(1074) === 1050 && arredondar(994) === 990);
  ok("memória diz 'no Centro de Barueri'", /no Centro de Barueri/.test(mem("barueri-centro", "academia", 1)) && !/em Centro de Barueri/.test(mem("barueri-centro", "academia", 1)));
  ok("piso do online é 'valor', não 'faixa'", /valor informado pelo Montinho/.test(mem("alphaville", "online", 1)) && !/frequência escolhida/.test(mem("alphaville", "online", 1)));
  let cresce = true;
  for (const l of ["alphaville", "barueri-centro"]) for (const f of ["condominio", "academia", "domicilio"]) for (const n of [1, 2, 3, 4]) {
    const a = calcular(l as never, f as never, n as never).mensal, b = calcular(l as never, f as never, (n + 1) as never).mensal;
    if (!(b[0] > a[0] && b[1] > a[1])) cresce = false;
  }
  ok("piso e teto crescem de 1× a 5×, em todos os formatos presenciais", cresce);
  ok("evento do online não leva frequência", comp2.includes("...(online ? {} : { frequencia: freq })"));
  ok("resultado com margem para o cabeçalho fixo e rótulo de região", /role="region" aria-label="Resultado"/.test(comp2) && /scroll-mt-24/.test(comp2));
}

console.log(falhas ? `${falhas} TESTE(S) FALHARAM` : "TODOS OS TESTES PASSARAM");
process.exit(falhas ? 1 : 0);
