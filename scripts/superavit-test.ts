/**
 * Calculadora de Superávit Calórico. Criado na auditoria de 16/12/2026.
 * Fontes: Mifflin-St Jeor (1990), fatores de atividade clássicos, Iraki et al. 2019.
 * Rode: npx tsx scripts/superavit-test.ts
 */
import { readFileSync } from "node:fs";
import {
  FAIXAS_SUPERAVIT, NIVEIS, arredondaKcal, calculaTDEE, calculaTMB, formataFaixa, metaDaFaixa, normalizaAltura, normalizaIdade, normalizaNumero, tmbPorSexo,
} from "../lib/calorias";

let falhas = 0;
const ok = (nome: string, cond: boolean, d = "") => { if (!cond) { falhas++; console.error("FALHOU:", nome, d); } else console.log("ok:", nome); };
const faixa = (id: string) => FAIXAS_SUPERAVIT.find((f) => f.id === id)!;
const fator = (id: string) => NIVEIS.find((n) => n.id === id)!.fator;

ok("Mifflin-St Jeor: homem 70/175/25 = 1673,75; mulher 60/163/25 = 1332,75", Math.abs(tmbPorSexo(70, 175, 25, "masculino") - 1673.75) < 1e-9 && Math.abs(tmbPorSexo(60, 163, 25, "feminino") - 1332.75) < 1e-9);
ok("fatores 1,2 / 1,375 / 1,55 / 1,725 / 1,9", JSON.stringify(NIVEIS.map((n) => n.fator)) === JSON.stringify([1.2, 1.375, 1.55, 1.725, 1.9]));
ok("faixas entre 5% e 20%; moderado dentro de 10–20% (Iraki 2019)", FAIXAS_SUPERAVIT.every((f) => f.percentualMin >= 5 && f.percentualMax <= 20) && faixa("moderado").percentualMin >= 10 && faixa("moderado").percentualMax <= 20);

const t1 = calculaTDEE(calculaTMB(70, 175, 25, "masculino"), fator("moderado"));
ok("homem 70/175/25, moderadamente ativo: gasto 2.590", formataFaixa(t1) === "2.590");
ok("moderado: 2.850–2.980", formataFaixa(metaDaFaixa(t1, faixa("moderado"))) === "2.850–2.980", formataFaixa(metaDaFaixa(t1, faixa("moderado"))));
const t2 = calculaTDEE(calculaTMB(60, 163, 25, "feminino"), fator("moderado"));
ok("mulher 60/163/25: gasto 2.070; moderado 2.270–2.380", formataFaixa(t2) === "2.070" && formataFaixa(metaDaFaixa(t2, faixa("moderado"))) === "2.270–2.380");
const t3 = calculaTDEE(calculaTMB(80, 180, 30, "nao_informado"), fator("moderado"));
ok("sexo não informado 80/180/30: gasto 2.500–2.760; moderado 2.750–3.170", formataFaixa(t3) === "2.500–2.760" && formataFaixa(metaDaFaixa(t3, faixa("moderado"))) === "2.750–3.170");

/* Gasto da tela + "+ X" da tela = meta da tela, em toda a grade (era 2.250 + 340 = 2.580). */
let fecha = true, exemplo = "";
for (const kg of [30, 50, 63.5, 80, 120, 300]) for (const cm of [120, 160, 175, 230]) for (const idade of [18, 30, 55, 100]) for (const sx of ["masculino", "feminino"] as const) for (const n of NIVEIS) {
  const t = calculaTDEE(calculaTMB(kg, cm, idade, sx), n.fator);
  for (const f of FAIXAS_SUPERAVIT) {
    const m = metaDaFaixa(t, f);
    const corteMin = arredondaKcal(m.min) - arredondaKcal(t.min), corteMax = arredondaKcal(m.max) - arredondaKcal(t.max);
    if (arredondaKcal(t.min) + corteMin !== arredondaKcal(m.min) || arredondaKcal(t.max) + corteMax !== arredondaKcal(m.max)) { fecha = false; exemplo = `${kg}/${cm}/${idade}`; }
  }
}
ok("gasto + superávit = meta, como aparece na tela", fecha, exemplo);

ok("leitura dos números", normalizaAltura("1,75") === 175 && normalizaNumero("80,5") === 80.5 && normalizaNumero("1.000,5") === null && normalizaIdade("35,5") === null);

const comp = readFileSync("components/calorias/CalculadoraSuperavit.tsx", "utf8");
ok("'+ X' calculado dos números arredondados", /arredondaKcal\(metaBaixa\.min\) - arredondaKcal\(resultado\.tdee\.min\)/.test(comp));
ok("'Próximo passo' usa a mesma faixa do cartão", /metaDaFaixa\(resultado\.tdee, f\)/.test(comp) && !/Sua meta está definida/.test(comp));
ok("método mostra o percentual da faixa escolhida, não sempre 10%", !/Superávit de 10%: × 1,10/.test(comp));
ok("aria-live só no resumo", /data-testid="resumo-superavit"/.test(comp) && !/<div aria-live="polite">/.test(comp));
const pos = readFileSync("lib/ferramentas/pos-resultado.ts", "utf8");
const bloco = pos.slice(pos.indexOf("  superavit: {\n    padrao"), pos.indexOf("\n  },\n", pos.indexOf("  superavit: {\n    padrao")));
ok("WhatsApp do superávit fala de treino, nunca de dieta ou ritmo de comida", (bloco.match(/treino/g) ?? []).length >= 4 && !/dieta|cardápio|acelerar sem engordar|faz sentido para o meu caso/.test(bloco));

const pag = readFileSync("app/ferramentas/calculadora-superavit-calorico/page.tsx", "utf8");
ok("sem 'é só gordura' (parte do ganho sem treino também é massa magra)", !/é só gordura/.test(pag) && /vira principalmente gordura/.test(pag));
ok("lean bulk igual à faixa leve (5% a 10%)", !/5% a 15%/.test(pag));
ok("proteína com fonte e cardápio sem o Montinho montando", /Morton et al\., 2018/.test(pag) && !/Montinho FitChef<\/Link> monta/.test(pag) && /nutricionista/.test(pag));
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
console.log("TUDO OK");
