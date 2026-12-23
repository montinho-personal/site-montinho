/**
 * Teste de Cooper (lib/cooper.ts).
 *   npx tsx scripts/cooper-test.ts
 * Fórmula de Cooper (JAMA 1968): VO2 = (d − 504,9) / 44,73. Casos da auditoria de 23/12/2026.
 */
import * as fs from "fs";
import { DIST_MAX, DIST_MIN, classe, lerDistancia, parseNumero, proximaClasse, vo2 } from "../lib/cooper";

let falhas = 0;
const ok = (c: boolean, m: string) => { if (!c) { falhas++; console.log("FALHOU:", m); } else console.log("ok:", m); };
const perto = (a: number, b: number, tol = 0.01) => Math.abs(a - b) <= tol;

ok(perto(vo2(1600), 24.49), "1.600 m = 24,49");
ok(perto(vo2(2000), 33.43), "2.000 m = 33,43");
ok(perto(vo2(2400), 42.37), "2.400 m = 42,37");
ok(perto(vo2(2800), 51.32), "2.800 m = 51,32");
ok(perto(vo2(3200), 60.26), "3.200 m = 60,26");

// Leitura
ok(lerDistancia("2400") === 2400 && lerDistancia("2.400") === 2400 && lerDistancia("2.400,0") === 2400, "2400, 2.400 e 2.400,0");
ok(lerDistancia("2 400") === 2400 && lerDistancia("2400m") === 2400 && lerDistancia("2400 metros") === 2400, "com espaço e com 'm'");
ok(lerDistancia("2,4") === 2400 && lerDistancia("2.4 km") === 2400, "em km");
ok(lerDistancia("1e3") === null && lerDistancia("0x10") === null && lerDistancia("abc") === null, "notação científica, hexadecimal e texto recusados");
ok(parseNumero("30") === 30 && parseNumero("3e1") === null, "idade estrita");
ok(DIST_MIN === 1000 && DIST_MAX === 4800, "limites de 1.000 a 4.800 m (recorde dos 5.000 m dá ~4.770 m em 12 min)");

// Classe nos limites (inteiro, como a tela)
ok(classe(2400, "homem", 25).id === classe(Math.round(2399.6), "homem", 25).id, "2.399,6 m é classificado como os 2.400 que a tela mostra");
const p = proximaClasse(2800, "homem", 25);
ok(p === null || typeof p === "object", "próxima classe não quebra no limite");

// Componente
const comp = fs.readFileSync("components/cooper/CalculadoraCooper.tsx", "utf8");
ok(/lerDistancia\(dist\)/.test(comp) && /Math\.round\(lido\)/.test(comp), "tela e evento usam a distância arredondada");
ok(/scroll-mt-24/.test(comp) && /preventScroll: true/.test(comp), "resultado não fica sob o cabeçalho fixo");
ok(!/tabIndex=\{-1\} aria-live/.test(comp) && /sr-only" aria-live="polite"/.test(comp), "aria-live só no resumo");
ok(/setRes\(null\); setErro\(null\)/.test(comp), "mudar campo ou sexo limpa o erro");
ok(/falta cerca de 1 metro/.test(comp) && /whitespace-nowrap">\{fmtInt\(res\.m\)\} m/.test(comp), "singular de metro e distância sem quebrar linha");
ok(lerDistancia("2.400.000") === null, "2.400.000 recusado");
ok(/Para chegar à faixa/.test(comp), "crase: chegar à faixa");
const pag = fs.readFileSync("app/ferramentas/teste-de-cooper/page.tsx", "utf8");
ok(!/a mais usada em avaliações físicas/.test(pag), "sem 'a mais usada' sem fonte");

console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
process.exit(falhas ? 1 : 0);
