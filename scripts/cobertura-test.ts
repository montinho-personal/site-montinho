/**
 * A regra de cobertura de ferramentas.
 *   npx tsx scripts/cobertura-test.ts
 * Sai com código 1 se algo falhar.
 *
 * Este teste existe por causa de uma falha real: sete artigos publicados em
 * dois dias, nenhum com ferramenta, e não por decisão — por esquecimento. O
 * teste transforma a pergunta "esse artigo pede ferramenta?" em algo que o
 * build faz por conta própria, em vez de depender de alguém lembrar.
 *
 * Ele NÃO obriga ferramenta em todo artigo. Obriga DECISÃO: ou o artigo
 * está num registro, ou está na lista de dispensados com o motivo escrito.
 */

import { blogPosts } from "../lib/blog";
import {
  ARTIGOS_SEM_FERRAMENTA,
  DATA_DA_REGRA,
  SLUGS_SEM_FERRAMENTA,
} from "../lib/ferramentas/cobertura";
import { CAMINHO_POR_ARTIGO } from "../lib/ferramentas/comece-artigos";
import { ARTIGOS_COM_CALCULADORA } from "../lib/proteina";
import { ARTIGOS_COM_CALCULADORA_CARDAPIO } from "../lib/cardapio/motor";
import { ARTIGOS_COM_CALCULADORA_TDEE } from "../lib/tdee";
import { ARTIGOS_COM_CALCULADORA_DEFICIT, ARTIGOS_COM_LINK_DEFICIT } from "../lib/calorias";
import { ARTIGOS_COM_CALCULADORA_1RM, ARTIGOS_COM_LINK_1RM } from "../lib/onerm";
import { ARTIGOS_COM_CALCULADORA_MACROS } from "../lib/macros";
import { ARTIGOS_COM_CALCULADORA_VOLUME, ARTIGOS_COM_LINK_VOLUME } from "../lib/treino/volume";
import { SLUGS_COM_TESTE_MOBILIDADE } from "../lib/mobilidade/artigos";
import { ARTIGOS_COM_CALCULADORA_FC, ARTIGOS_COM_LINK_FC } from "../lib/fc";
import { ARTIGOS_COM_CALCULADORA_POLICHINELO, ARTIGOS_COM_LINK_POLICHINELO } from "../lib/polichinelo";
import { ARTIGOS_COM_CALCULADORA_CAMINHADA, ARTIGOS_COM_LINK_CAMINHADA } from "../lib/caminhada";
import { ARTIGOS_COM_CALCULADORA_ELIPTICO } from "../lib/eliptico";
import { ARTIGOS_COM_CALCULADORA_BEBIDAS } from "../lib/bebidas";
import { ARTIGOS_COM_CALCULADORA_ATIVIDADES, ARTIGOS_COM_COMPARADOR_ATIVIDADES, ARTIGOS_COM_LINK_ATIVIDADES } from "../lib/atividades";
import { ARTIGOS_COM_CALCULADORA_CORRIDA } from "../lib/corrida";
import { ARTIGOS_COM_CALCULADORA_GLP1 } from "../lib/glp1";
import { ARTIGOS_COM_CALCULADORA_META } from "../lib/meta";
import { ARTIGOS_COM_CALCULADORA_POTENCIAL } from "../lib/potencial";
import { ARTIGOS_COM_CALCULADORA_COMPOSICAO } from "../lib/composicao";
import { ARTIGOS_COM_CALCULADORA_FUTEBOL } from "../lib/futebol";
import { ARTIGOS_COM_CALCULADORA_BOXE } from "../lib/boxe";
import { ARTIGOS_COM_CALCULADORA_ZUMBA } from "../lib/zumba";
import { ARTIGOS_COM_CALCULADORA_SPINNING } from "../lib/spinning";
import { ARTIGOS_COM_CALCULADORA_DANCA } from "../lib/danca";
import { ARTIGOS_COM_CALCULADORA_NATACAO } from "../lib/natacao";
import { ARTIGOS_COM_CALCULADORA_JIU } from "../lib/jiujitsu";
import { ARTIGOS_COM_CALCULADORA_MUAY } from "../lib/muaythai";
import { ARTIGOS_COM_CALCULADORA_ARTES_MARCIAIS } from "../lib/artes-marciais";
import { ARTIGOS_COM_CALCULADORA_CORDA } from "../lib/corda";
import { ARTIGOS_COM_CALCULADORA_BICICLETA } from "../lib/bicicleta";
import { ARTIGOS_COM_CALCULADORA_DESCANSO } from "../lib/descanso";
import { ARTIGOS_COM_CALCULADORA_ESCADA } from "../lib/escada";
import { ARTIGOS_COM_CALCULADORA_CROSSFIT } from "../lib/crossfit";
import { ARTIGOS_COM_CALCULADORA_HYROX } from "../lib/hyrox";
import { ARTIGOS_COM_CALCULADORA_TEMPO_HYROX } from "../lib/hyrox-tempo";
import { ARTIGOS_COM_CALCULADORA_CREATINA, ARTIGOS_COM_LINK_CREATINA } from "../lib/creatina";
import { ARTIGOS_COM_CALCULADORA_WHEY, ARTIGOS_COM_LINK_WHEY } from "../lib/whey";
import { ARTIGOS_COM_LINK_CICLO } from "../lib/carboidratos/ciclo";
import { ARTIGOS_COM_LINK_ROTINA_LOCAL } from "../lib/rotina/local";
import { ARTIGOS_COM_LINK_SIMULADOR } from "../lib/simulador/emagrecimento";
import { ARTIGOS_COM_LINK_SIMULADOR_MASSA } from "../lib/simulador/massa";
import { ARTIGOS_COM_LINK_SHAPE12 } from "../lib/simulador/shape12";
import { ARTIGOS_COM_LINK_FIM_DE_SEMANA } from "../lib/simulador/fim-de-semana";
import { ARTIGOS_COM_CALCULADORA_CLASSIC } from "../lib/classic-physique";
import { ARTIGOS_COM_SHAPE } from "../lib/shape";
import { ARTIGOS_COM_COMPARADOR } from "../lib/treino/comparador";
import { ARTIGOS_COM_LINK_PREVISOR_SS, ARTIGOS_COM_PREVISOR_SS } from "../lib/sao-silvestre";

let falhas = 0;
function check(nome: string, cond: boolean, detalhe = "") {
  if (!cond) { falhas++; console.log(`  FALHOU  ${nome} ${detalhe}`); }
  else console.log(`  ok      ${nome}`);
}
function bloco(t: string) {
  console.log("\n" + "=".repeat(64) + "\n" + t + "\n" + "=".repeat(64));
}

/** Onde cada artigo está coberto, e por qual registro. */
const REGISTROS: [string, string[]][] = [
  ["proteína", ARTIGOS_COM_CALCULADORA],
  ["comparador de exercícios", Object.keys(ARTIGOS_COM_COMPARADOR)],
  ["cardápio", ARTIGOS_COM_CALCULADORA_CARDAPIO],
  ["TMB/TDEE", ARTIGOS_COM_CALCULADORA_TDEE],
  ["déficit", ARTIGOS_COM_CALCULADORA_DEFICIT],
  ["déficit (link)", ARTIGOS_COM_LINK_DEFICIT],
  ["1RM", ARTIGOS_COM_CALCULADORA_1RM],
  ["1RM (link)", ARTIGOS_COM_LINK_1RM],
  ["macros", ARTIGOS_COM_CALCULADORA_MACROS],
  ["volume", ARTIGOS_COM_CALCULADORA_VOLUME],
  ["volume (link)", ARTIGOS_COM_LINK_VOLUME],
  ["mobilidade", SLUGS_COM_TESTE_MOBILIDADE],
  ["FC", ARTIGOS_COM_CALCULADORA_FC],
  ["FC (link)", ARTIGOS_COM_LINK_FC],
  ["polichinelo (link)", ARTIGOS_COM_LINK_POLICHINELO],
  ["polichinelo", ARTIGOS_COM_CALCULADORA_POLICHINELO],
  ["caminhada", ARTIGOS_COM_CALCULADORA_CAMINHADA],
  ["caminhada (link)", ARTIGOS_COM_LINK_CAMINHADA],
  ["elíptico", ARTIGOS_COM_CALCULADORA_ELIPTICO],
  ["bebidas", ARTIGOS_COM_CALCULADORA_BEBIDAS],
  ["atividades", ARTIGOS_COM_CALCULADORA_ATIVIDADES],
  ["atividades (link)", ARTIGOS_COM_LINK_ATIVIDADES],
  ["comparador de atividades", ARTIGOS_COM_COMPARADOR_ATIVIDADES],
  ["corrida", ARTIGOS_COM_CALCULADORA_CORRIDA],
  ["GLP-1", ARTIGOS_COM_CALCULADORA_GLP1],
  ["meta de peso", ARTIGOS_COM_CALCULADORA_META],
  ["potencial natural", ARTIGOS_COM_CALCULADORA_POTENCIAL],
  ["composição corporal", ARTIGOS_COM_CALCULADORA_COMPOSICAO],
  ["futebol", ARTIGOS_COM_CALCULADORA_FUTEBOL],
  ["boxe", ARTIGOS_COM_CALCULADORA_BOXE],
  ["zumba", ARTIGOS_COM_CALCULADORA_ZUMBA],
  ["spinning", ARTIGOS_COM_CALCULADORA_SPINNING],
  ["dança", ARTIGOS_COM_CALCULADORA_DANCA],
  ["natação", ARTIGOS_COM_CALCULADORA_NATACAO],
  ["jiu-jitsu", ARTIGOS_COM_CALCULADORA_JIU],
  ["muay thai", ARTIGOS_COM_CALCULADORA_MUAY],
  ["artes marciais", ARTIGOS_COM_CALCULADORA_ARTES_MARCIAIS],
  ["corda", ARTIGOS_COM_CALCULADORA_CORDA],
  ["bicicleta", ARTIGOS_COM_CALCULADORA_BICICLETA],
  ["descanso", ARTIGOS_COM_CALCULADORA_DESCANSO],
  ["escada", ARTIGOS_COM_CALCULADORA_ESCADA],
  ["crossfit", ARTIGOS_COM_CALCULADORA_CROSSFIT],
  ["hyrox", ARTIGOS_COM_CALCULADORA_HYROX],
  ["tempo do hyrox", ARTIGOS_COM_CALCULADORA_TEMPO_HYROX],
  ["creatina", ARTIGOS_COM_CALCULADORA_CREATINA],
  ["creatina (link)", ARTIGOS_COM_LINK_CREATINA],
  ["whey", ARTIGOS_COM_CALCULADORA_WHEY],
  ["whey (link)", ARTIGOS_COM_LINK_WHEY],
  ["ciclo de carboidratos (link)", ARTIGOS_COM_LINK_CICLO],
  ["rotina/academia ideal (SEO local)", ARTIGOS_COM_LINK_ROTINA_LOCAL],
  ["simulador (link)", ARTIGOS_COM_LINK_SIMULADOR],
  ["simulador massa (link)", ARTIGOS_COM_LINK_SIMULADOR_MASSA],
  ["shape 12 semanas (link)", ARTIGOS_COM_LINK_SHAPE12],
  ["simulador fim de semana (link)", ARTIGOS_COM_LINK_FIM_DE_SEMANA],
  ["classic physique (embutida)", ARTIGOS_COM_CALCULADORA_CLASSIC],
  ["quanto tempo para ter shape (embutida)", ARTIGOS_COM_SHAPE],
  ["previsor são silvestre (link)", ARTIGOS_COM_LINK_PREVISOR_SS],
  ["previsor são silvestre (embutido)", ARTIGOS_COM_PREVISOR_SS],
];

const onde = new Map<string, string>();
for (const [nome, lista] of REGISTROS) for (const s of lista) onde.set(s, nome);
for (const s of Object.keys(CAMINHO_POR_ARTIGO)) {
  // O caminho não é ferramenta, mas é uma decisão editorial deliberada sobre
  // o que oferecer no fim do artigo — e cumpre a regra pelo mesmo motivo.
  if (!onde.has(s)) onde.set(s, "caminho");
}

// ─── 1 ──────────────────────────────────────────────────────────────────────
bloco("1. TODO ARTIGO NOVO PASSOU POR UMA DECISÃO");

const novos = blogPosts.filter((p) => p.date >= DATA_DA_REGRA);
check(`existem artigos sob a regra (a partir de ${DATA_DA_REGRA})`, novos.length > 0,
  `${novos.length}`);

const semDecisao = novos.filter(
  (p) => !onde.has(p.slug) && !SLUGS_SEM_FERRAMENTA.includes(p.slug),
);
check(
  "nenhum artigo novo ficou sem decisão de ferramenta",
  semDecisao.length === 0,
  semDecisao.length
    ? `\n\n     ${semDecisao.length} artigo(s) sem decisão:\n` +
      semDecisao.map((p) => `       • ${p.slug}`).join("\n") +
      "\n\n     Registre cada um numa ferramenta OU em ARTIGOS_SEM_FERRAMENTA\n" +
      "     (lib/ferramentas/cobertura.ts) com o motivo escrito.\n"
    : "",
);

console.log("\n  Situação dos artigos sob a regra:");
for (const p of novos) {
  const destino = onde.get(p.slug) ?? (SLUGS_SEM_FERRAMENTA.includes(p.slug) ? "dispensado" : "SEM DECISÃO");
  console.log(`    ${destino.padEnd(15)} ${p.slug}`);
}

// ─── 2 ──────────────────────────────────────────────────────────────────────
bloco("2. A LISTA DE DISPENSADOS É HONESTA");

check("todo artigo dispensado existe de verdade",
  SLUGS_SEM_FERRAMENTA.every((s) => blogPosts.some((p) => p.slug === s)),
  SLUGS_SEM_FERRAMENTA.filter((s) => !blogPosts.some((p) => p.slug === s)).join(", "));

/**
 * O motivo precisa ser um motivo, não um "não coube". Vinte caracteres
 * bastariam para escrever "não precisa" — daí o piso alto.
 */
const motivosCurtos = Object.entries(ARTIGOS_SEM_FERRAMENTA).filter(([, m]) => m.length < 80);
check("todo dispensado explica o porquê com uma frase de verdade",
  motivosCurtos.length === 0,
  motivosCurtos.map(([s]) => s).join(", "));

const dispensadoEmRegistro = SLUGS_SEM_FERRAMENTA.filter((s) => onde.has(s));
check("nenhum artigo está dispensado E num registro ao mesmo tempo",
  dispensadoEmRegistro.length === 0, dispensadoEmRegistro.join(", "));

// ─── 3 ──────────────────────────────────────────────────────────────────────
bloco("3. A REGRA DE UMA FERRAMENTA POR ARTIGO CONTINUA VALENDO");

const contagem = new Map<string, string[]>();
for (const [nome, lista] of REGISTROS)
  for (const s of lista) contagem.set(s, [...(contagem.get(s) ?? []), nome]);
const duplicados = [...contagem].filter(([, regs]) => regs.length > 1);
check("nenhum artigo aparece em dois registros de ferramenta",
  duplicados.length === 0,
  duplicados.map(([s, r]) => `${s} (${r.join(" + ")})`).join(", "));

const todosSlugs = new Set(blogPosts.map((p) => p.slug));
const fantasmas = REGISTROS.flatMap(([nome, lista]) =>
  lista.filter((s) => !todosSlugs.has(s)).map((s) => `${nome}: ${s}`));
check("nenhum registro aponta para artigo inexistente", fantasmas.length === 0, fantasmas.join(", "));

// ─── 4 ──────────────────────────────────────────────────────────────────────
bloco("4. COBERTURA GERAL DO ACERVO");

const cobertos = blogPosts.filter((p) => onde.has(p.slug)).length;
console.log(`  ${cobertos} de ${blogPosts.length} artigos com ferramenta ou caminho ` +
  `(${((cobertos / blogPosts.length) * 100).toFixed(1)}%)`);
console.log("\n  Por registro:");
for (const [nome, lista] of REGISTROS) console.log(`    ${String(lista.length).padStart(3)}  ${nome}`);
console.log(`    ${String(Object.keys(CAMINHO_POR_ARTIGO).length).padStart(3)}  caminho`);
console.log(`    ${String(SLUGS_SEM_FERRAMENTA.length).padStart(3)}  dispensados por decisão`);

console.log("\n" + "=".repeat(64));
if (falhas > 0) {
  console.log(`${falhas} TESTE(S) FALHARAM`);
  process.exit(1);
}
console.log("TODOS OS TESTES PASSARAM");
