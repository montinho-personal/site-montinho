/**
 * Calculadora de Calorias da Musculação (auditoria de 05/12/2026). Casos
 * refeitos à mão com MET × 3,5 × kg ÷ 200 (ACSM) e os METs do Compêndio
 * 2024: 02054 = 3,5 (tradicional), 02052 = 5,0 (pesado), 02055 = 5,8 (circuito).
 */
import { readFileSync } from "fs";
import * as M from "../lib/musculacao";

let falhas = 0;
function ok(nome: string, cond: boolean, extra?: unknown) {
  console.log(`  ${cond ? "ok    " : "FALHOU"}  ${nome}${!cond && extra !== undefined ? ` → ${extra}` : ""}`);
  if (!cond) falhas++;
}
const perto = (a: number, b: number, tol = 0.05) => Math.abs(a - b) <= tol;

ok("METs do Compêndio 2024", M.tipo("tradicional").met === 3.5 && M.tipo("pesado").met === 5.0 && M.tipo("circuito").met === 5.8);
const c1 = M.deTempo(60, 70, 3.5);
ok("70 kg, 60 min, tradicional: 257,25 kcal → 255", perto(c1.kcal, 257.25) && M.arredondaKcal(c1.kcal) === 255, c1.kcal);
const c2 = M.deTempo(10, 40, 3.5);
ok("40 kg, 10 min, tradicional: 24,5 kcal", perto(c2.kcal, 24.5), c2.kcal);
const c3 = M.deTempo(120, 150, 5.8);
ok("150 kg, 120 min, circuito: 1.827 → 1.825", perto(c3.kcal, 1827) && M.arredondaKcal(c3.kcal) === 1825, c3.kcal);
const c4 = M.deTempo(45, M.parseNumero("72,5")!, 5.0);
ok("72,5 kg, 45 min, pesado: 285,5 → 285 (vírgula e ponto iguais)", perto(c4.kcal, 285.47) && M.parseNumero("72,5") === M.parseNumero("72.5") && M.arredondaKcal(c4.kcal) === 285, c4.kcal);
const c5 = M.deKcal(500, 85, 5.8);
ok("85 kg, 500 kcal, circuito: 57,95 min", perto(c5.minutos, 500 / (5.8 * 3.5 * 85 / 200), 0.01), c5.minutos);
ok("líquido de 1 h tradicional, 70 kg: 183,75", perto(M.kcalLiquida(c1, 70), 183.75));
ok("1 kg em tradicional, 70 kg: 1.795,9 min", perto(M.simulacaoUmQuilo(70, 3.5).minutos, 7700 / 4.2875, 0.1));

// Textos
ok("frase no singular para 1 h", /1 h de musculação no estilo tradicional representa/.test(M.fraseContexto(70, c1, "Tradicional")));
ok("frase no plural para 2 h", /representam/.test(M.fraseContexto(70, M.deTempo(120, 70, 3.5), "Tradicional")));
const pag = readFileSync("app/ferramentas/calculadora-calorias-musculacao/page.tsx", "utf8");
ok("não diz que o cardio contínuo sempre ganha (caminhada perde para o pesado)", !/o cardio contínuo ganha/.test(pag));
ok("'o maior é o circuito' só entre os três tipos da calculadora", /entre os três tipos desta calculadora, o maior/.test(pag));
ok("'os dois' tem referência (líquido do circuito)", /No circuito \(\{fmt\(CIRC\.met\)\} METs\), o líquido/.test(pag));
ok("sem 'o Compêndio mediu a sessão inteira' (sem fonte)", !/O Compêndio\s+mediu a sessão inteira/.test(pag));

const compM = readFileSync("components/musculacao/CalculadoraMusculacao.tsx", "utf8");
ok("kcal com ponto de milhar na tela e na frase", /const kcalBR = \(n: number\) => arredondaKcal\(n\)\.toLocaleString\("pt-BR"\)/.test(compM) && /7\.6\d5 kcal/.test(M.fraseContexto(250, M.deTempo(300, 250, 5.8), "Circuito")));
ok("sem parênteses duplos no 'Como calculamos'", !/\(\{fmt\(esf\.met\)\} METs, \{esf\.origem\}\)/.test(compM));

console.log(falhas ? `\n${falhas} FALHA(S)\n` : "\nTUDO OK\n");
process.exit(falhas ? 1 : 0);
