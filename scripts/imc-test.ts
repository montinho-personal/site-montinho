/**
 * Teste da Calculadora de IMC (auditoria de 20/12/2026).
 * Roda com: npx tsx scripts/imc-test.ts
 */
import { readFileSync } from "node:fs";
import { ALTURAS_TABELA, FAIXAS_IMC, FONTES_IMC, IMC_PLAUSIVEL, faixaImc, faixaPesoNormal, fmt1, imc, parseNumero } from "../lib/imc";

let falhas = 0;
const ok = (nome: string, cond: boolean, extra = "") => {
  if (cond) console.log(`  ok      ${nome}`);
  else { falhas++; console.log(`  FALHOU  ${nome} ${extra}`); }
};

// Casos refeitos à mão pela avaliadora física.
ok("70 kg, 1,70 m = 24,2, normal", imc(70, 1.7) === 24.2 && faixaImc(24.2).id === "normal");
ok("70 kg, 1,75 m = 22,9, normal", imc(70, 1.75) === 22.9);
ok("50 kg, 1,65 m = 18,4, baixo peso", imc(50, 1.65) === 18.4 && faixaImc(18.4).id === "baixo");
ok("95 kg, 1,80 m = 29,3, sobrepeso", imc(95, 1.8) === 29.3 && faixaImc(29.3).id === "sobrepeso");
ok("120 kg, 1,70 m = 41,5, grau III", imc(120, 1.7) === 41.5 && faixaImc(41.5).id === "ob3");
ok("85 kg, 1,75 m = 27,8 (FAQ)", imc(85, 1.75) === 27.8);
ok("78 kg: 24,1 / 27,0 / 30,5 (FAQ)", imc(78, 1.8) === 24.1 && imc(78, 1.7) === 27 && imc(78, 1.6) === 30.5);

// Limites com 2 m: o número da tela e a faixa sempre concordam.
const lim: [number, number, string][] = [[73.7, 18.4, "baixo"], [73.8, 18.5, "normal"], [99.7, 24.9, "normal"], [99.8, 25, "sobrepeso"], [119.8, 30, "ob1"], [139.8, 35, "ob2"], [159.8, 40, "ob3"]];
for (const [kg, v, id] of lim) ok(`${kg} kg com 2 m = ${fmt1(v)}, ${id}`, imc(kg, 2) === v && faixaImc(imc(kg, 2)).id === id, `${imc(kg, 2)}`);
ok("ponto flutuante: 35,2 kg com 1,60 m = 13,8 (não 13,7)", imc(35.2, 1.6) === 13.8, `${imc(35.2, 1.6)}`);
ok("altura zero não vira 'obesidade grau III'", Number.isNaN(imc(70, 0)));

// Faixa de peso normal: cada ponta, arredondada, cai em "peso normal", e 0,1 kg além já sai.
let fora = 0;
for (let cm = 120; cm <= 230; cm++) {
  const h = cm / 100;
  const p = faixaPesoNormal(h);
  if (faixaImc(imc(p.de, h)).id !== "normal" || faixaImc(imc(p.ate, h)).id !== "normal") fora++;
  if (faixaImc(imc(Math.round((p.de - 0.1) * 10) / 10, h)).id === "normal" || faixaImc(imc(Math.round((p.ate + 0.1) * 10) / 10, h)).id === "normal") fora++;
}
ok("faixa de peso normal bate com a classificação (120 a 230 cm)", fora === 0, String(fora));
ok("2 m: 99,76 kg é normal e a faixa vai até 99,8", faixaImc(imc(99.76, 2)).id === "normal" && faixaPesoNormal(2).ate >= 99.7);
ok("tabela de alturas sem buraco", ALTURAS_TABELA.every((a) => faixaPesoNormal(a).de < faixaPesoNormal(a).ate));

// Leitura dos campos.
ok("'1,75' e '175' viram número", parseNumero("1,75") === 1.75 && parseNumero("175") === 175);
ok("'0x46', '1e2', 'abc', '1,7,5', vazio e 'Infinity' recusados", ["0x46", "1e2", "abc", "1,7,5", " ", "Infinity"].every((s) => parseNumero(s) === null));
ok("IMC plausível de 10 a 80", IMC_PLAUSIVEL.min === 10 && IMC_PLAUSIVEL.max === 80 && imc(300, 1.2) > IMC_PLAUSIVEL.max && imc(30, 2.3) < IMC_PLAUSIVEL.min);
ok("faixas da OMS na ordem", FAIXAS_IMC.map((f) => f.ate).join(",") === "18.5,25,30,35,40,Infinity");

const comp = readFileSync("components/imc/CalculadoraImc.tsx", "utf8");
const pag = readFileSync("app/ferramentas/calculadora-imc/page.tsx", "utf8");
ok("sem aria-live no bloco inteiro; resumo curto com role=status", !/aria-live/.test(comp) && /role="status" data-testid="resumo-imc"/.test(comp));
ok("resultado não fica sob o cabeçalho no celular", /scroll-mt-24/.test(comp));
ok("aviso de idade: adultos a partir de 20 anos", /a partir de 20 anos/.test(comp));
ok("CTA fala de plano de treino", /plano de treino para você/.test(comp) && /montar um plano de treino/.test(comp));
ok("NICE nas fontes", FONTES_IMC.some((f) => /nice\.org\.uk/.test(f.url)));
ok("página sem 'século 19' e sem 'alguns serviços' sem fonte", !/século 19/.test(pag) && !/Alguns serviços de saúde/.test(pag));
ok("FAQ do peso ideal usa a mesma faixa da tabela", /faixaPesoNormal\(1\.7\)\.de/.test(pag));
ok("um H1", (pag.match(/<h1[\s>]/g) ?? []).length === 1);

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM\n" : `\n${falhas} TESTE(S) FALHARAM\n`);
process.exit(falhas === 0 ? 0 : 1);
