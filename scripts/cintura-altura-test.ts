import { readFileSync } from "fs";
/**
 * Relação cintura-altura (auditoria de 10/12/2026).
 *   npx tsx scripts/cintura-altura-test.ts
 *
 * Cortes da NICE: abaixo de 0,40 fora da tabela; 0,40 a 0,49 saudável;
 * 0,50 a 0,59 aumentada; 0,60 ou mais alta. A razão é truncada em duas
 * casas para número e faixa nunca discordarem.
 */
import { ALTURA_MAX, ALTURA_MIN, CINTURA_MAX, CINTURA_MIN, FAIXAS, cinturaMetade, faixa, fmt2, fmtCm, parseNumero, rca, tabela } from "../lib/cintura-altura";

let falhas = 0;
const ok = (n: string, c: boolean, d = "") => { if (!c) { falhas++; console.log(`  FALHOU  ${n} ${d}`); } else console.log(`  ok      ${n}`); };

const caso = (c: number, a: number) => { const r = rca(c, a); return `${fmt2(r)} ${faixa(r).id}`; };

console.log("\n1. CASOS REFEITOS À MÃO");
ok("80 / 170 = 0,47 saudável (exemplo do FAQ)", caso(80, 170) === "0,47 saudavel", caso(80, 170));
ok("84,9 / 170 = 0,49 saudável", caso(84.9, 170) === "0,49 saudavel");
ok("85 / 170 = 0,50 aumentada", caso(85, 170) === "0,50 aumentada");
ok("87,4 / 175 = 0,49 saudável (0,4994 não vira 0,50)", caso(87.4, 175) === "0,49 saudavel");
ok("101,9 / 170 = 0,59 aumentada", caso(101.9, 170) === "0,59 aumentada");
ok("102 / 170 = 0,60 alta", caso(102, 170) === "0,60 alta");
ok("105 / 175 = 0,60 alta", caso(105, 175) === "0,60 alta");
ok("64 / 160 = 0,40 saudável", caso(64, 160) === "0,40 saudavel");
ok("60 / 160 = 0,37 abaixo da tabela", caso(60, 160) === "0,37 abaixo");

console.log("\n2. VARREDURA: NÚMERO E FAIXA SEMPRE CONCORDAM");
let discord = 0;
for (let w = 400; w <= 2000; w += 7) for (let h = 1200; h <= 2300; h += 11) {
  const r = rca(w / 10, h / 10);
  const exato = Math.floor((w * 100) / h) / 100;
  if (Math.abs(r - exato) > 1e-9) discord++;
  const f = faixa(r).id;
  const esperado = exato < 0.4 ? "abaixo" : exato < 0.5 ? "saudavel" : exato < 0.6 ? "aumentada" : "alta";
  if (f !== esperado) discord++;
}
ok("nenhuma discordância entre conta inteira, número e faixa", discord === 0, String(discord));

console.log("\n3. TABELA POR ALTURA");
ok("cada linha da tabela bate com o motor", tabela().every((l) =>
  faixa(rca(l.saudavelAte, l.altura)).id === "saudavel" && faixa(rca(l.saudavelAte + 1, l.altura)).id === "aumentada" &&
  faixa(rca(l.aumentadaAte, l.altura)).id === "aumentada" && faixa(rca(l.alta, l.altura)).id === "alta"));
ok("170 cm: 68–84 / 85–101 / 102+", JSON.stringify(tabela().find((l) => l.altura === 170)) === JSON.stringify({ altura: 170, saudavelDe: 68, saudavelAte: 84, aumentadaAte: 101, alta: 102 }));
ok("intervalos escritos nas faixas batem com os cortes", FAIXAS.map((f) => f.intervalo).join("|") === "menos de 0,40|0,40 a 0,49|0,50 a 0,59|0,60 ou mais");

console.log("\n4. LEITURA DOS CAMPOS");
ok("'1,75' e '1.75' = 1,75", parseNumero("1,75") === 1.75 && parseNumero("1.75") === 1.75);
ok("'0x50' e '1e2' recusados (eram 80 e 100)", parseNumero("0x50") === null && parseNumero("1e2") === null);
ok("vazio, texto, 'Infinity', '1,7cm' recusados", [" ", "", "abc", "Infinity", "1,7cm", "80,5,3"].every((t) => parseNumero(t) === null));
ok("'1.000' fica fora dos limites (vira 1)", parseNumero("1.000") === 1 && (parseNumero("1.000") as number) < CINTURA_MIN);
ok("limites 120–230 cm e 40–200 cm", ALTURA_MIN === 120 && ALTURA_MAX === 230 && CINTURA_MIN === 40 && CINTURA_MAX === 200);

console.log("\n5. A METADE DA ALTURA");
ok("metade de 175,3 aparece como 87,65 (87,7 já seria aumentada)", fmtCm(cinturaMetade(175.3)) === "87,65");
const comp = readFileSync("components/cintura/CalculadoraCintura.tsx", "utf8");
ok("altura em metros arredondada a 0,01 cm ('2,18' não vira 218,00000000000003)", /Math\.round\(bruto \* 10000\) \/ 100/.test(comp));
ok("diferença em centésimos: 0 vira 'exatamente nela', nunca '0 cm'", /const dif = res \? Math\.round\(\(res\.c - meta\) \* 100\) \/ 100/.test(comp) && /dif === 0 \?/.test(comp));
ok("erro some ao corrigir o campo", (comp.match(/setErro\(null\); \}\}/g) ?? []).length === 2);
ok("cintura é conferida antes da altura (primeiro campo)", comp.indexOf("if (c === null") < comp.indexOf("if (a === null"));
ok("anúncio para leitor de tela só com número e faixa", /role="status"/.test(comp) && !/aria-live="polite" className="mt-6/.test(comp));
ok("fechamento fala de 'número', não de 'previsão'", /em cima desse número/.test(comp));
ok("resultado não some atrás do cabeçalho fixo", /scroll-mt-28/.test(comp));
const pg = readFileSync("app/ferramentas/relacao-cintura-altura/page.tsx", "utf8");
ok("FAQ: '0,5 ou mais' (0,50 já é aumentada)", /Resultado de 0,5 ou mais/.test(pg) && !/Resultado acima de 0,5/.test(pg));

console.log(`\n${falhas === 0 ? "TUDO OK" : `${falhas} FALHA(S)`}\n`);
process.exit(falhas === 0 ? 0 : 1);
