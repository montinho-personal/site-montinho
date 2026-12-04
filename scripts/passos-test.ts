/**
 * Calculadora de Passos (auditoria de 04/12/2026). Casos refeitos à mão
 * com MET × 3,5 × kg ÷ 200 (ACSM), METs do Compêndio 2024 (17170 = 3,0;
 * 17190 = 3,8; 17200 = 4,8) e as cadências do site (85, 100 e 115 por min).
 */
import { readFileSync } from "fs";
import * as P from "../lib/passos";

let falhas = 0;
function ok(nome: string, cond: boolean, extra?: unknown) {
  console.log(`  ${cond ? "ok    " : "FALHOU"}  ${nome}${!cond && extra !== undefined ? ` → ${extra}` : ""}`);
  if (!cond) falhas++;
}
const perto = (a: number, b: number, tol = 0.6) => Math.abs(a - b) <= tol;

// Casos à mão
const g1 = P.gasto(10000, 70, "moderado");
ok("10.000 passos, 70 kg, moderado: 100 min, 465,5 kcal, 7 km (passada padrão de 70 cm)", perto(g1.minutos, 100, 0.01) && perto(g1.kcal, 465.5) && perto(g1.km, 7, 0.01) && g1.passadaPadrao, JSON.stringify(g1));
ok("10.000 passos, 70 kg: líquido 343 kcal (2,8 MET acima do repouso)", perto(g1.kcalLiquida, 2.8 * 3.5 * 70 / 200 * 100, 0.01), String(g1.kcalLiquida));
const g2 = P.gasto(6000, 70, "moderado");
ok("6.000 passos, 70 kg, moderado: 60 min, 279,3 kcal, 4,2 km", perto(g2.minutos, 60, 0.01) && perto(g2.kcal, 279.3) && perto(g2.km, 4.2, 0.01), JSON.stringify(g2));
const g3 = P.gasto(8000, 72.5, "leve", 72.5);
ok("8.000 passos, 72,5 kg, leve, passada 72,5 cm: 94,1 min, 5,8 km", perto(g3.minutos, 8000 / 85, 0.01) && perto(g3.km, 5.8, 0.01) && perto(g3.kcal, 3.0 * 3.5 * 72.5 / 200 * (8000 / 85), 0.6), JSON.stringify(g3));
const g4 = P.gasto(60000, 250, "rapido", 120);
ok("60.000 passos, 250 kg, rápido: 72 km e 10.955 kcal na tela", perto(g4.km, 72, 0.01) && P.arredondaKcal(g4.kcal) === 10955, JSON.stringify(g4));
ok("dias para 1 kg com 343 kcal líquidas: 22,4", perto(P.diasParaUmQuilo(g1.kcalLiquida), 7700 / 343, 0.01));

// Meta, nível e o que falta
ok("meta até 59 anos: 8.000 a 10.000", P.meta(30).min === 8000 && P.meta(30).max === 10000);
ok("meta a partir de 60 anos: 6.000 a 8.000", P.meta(60).min === 6000 && P.meta(60).max === 8000);
ok("faltam 30 passos não vira '0 passos'", P.arredondaPassos(30) === 100 && P.arredondaPassos(2000) === 2000 && P.arredondaPassos(0) === 0);
ok("leitura: '10.000' é dez mil e '6.5' não é seis mil e quinhentos", P.parseNumero("10.000") === 10000 && P.parseNumero("6.5") === 6.5);

// Tela
const comp = readFileSync("components/passos/CalculadoraPassos.tsx", "utf8");
const pag = readFileSync("app/ferramentas/calculadora-passos/page.tsx", "utf8");
ok("kcal com ponto de milhar no cartão e na tabela", /arredondaKcal\(g\.kcal\)\.toLocaleString\("pt-BR"\)/.test(comp) && /k\.toLocaleString\("pt-BR"\)/.test(pag));
ok("'cerca de 1 dia' no singular", /cerca de 1 dia/.test(comp));
ok("km menor que 0,05 aparece como '< 0,1'", /g\.km < 0\.05 \? "< 0,1"/.test(comp));
ok("o erro some quando a pessoa corrige o campo", /setRes\(null\); setErro\(null\);/.test(comp));
ok("passos só inteiros ('7500,5' é recusado)", /!Number\.isInteger\(p\)/.test(comp));
ok("Ding 2025: demência e quedas com evidência mais fraca", /evidência mais fraca, menos demência e quedas/.test(pag));
ok("a tela usa o líquido no 1 kg e explica a passada padrão", /diasParaUmQuilo\(g\.kcalLiquida\)/.test(comp) && !/diasParaUmQuilo\(g\.kcal\)/.test(comp) && /PASSADA_PADRAO_CM\} cm, típica de adulto/.test(comp));
ok("o FAQ de 1 kg usa o líquido", /7700 \/ g1\.kcalLiquida/.test(pag));
ok("o limite mínimo vem da constante (100)", P.PASSOS_MIN === 100 && /p < PASSOS_MIN/.test(comp));

console.log(falhas ? `\n${falhas} FALHA(S)\n` : "\nTUDO OK\n");
process.exit(falhas ? 1 : 0);
