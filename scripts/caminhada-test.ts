import { readFileSync } from "fs";
import { marked } from "marked";
import { splitAtPrimeiraSecao } from "../lib/cta/placement";
/**
 * O motor da Calculadora de Calorias da Caminhada.
 *   npx tsx scripts/caminhada-test.ts
 *
 * O que se protege: a conta (um 200 e um 3,5 fáceis de trocar de lugar), a
 * coerência entre os modos — ida e volta devolvem o mesmo número —, a
 * inclinação (termo vertical da ACSM, que precisa dar zero no plano), os
 * METs do Compêndio copiados sem ajuste, e as promessas que a página faz
 * por escrito: nenhuma precisão falsa, nenhum quilo prometido, e um link
 * para a página canônica em todo artigo que embute a ferramenta.
 */
import {
  ARTIGOS_COM_CALCULADORA_CAMINHADA,
  ARTIGOS_COM_LINK_CAMINHADA,
  FONTES_CAMINHADA,
  INCLINACAO_MAX,
  MINUTOS_ALERTA,
  PESOS_TABELA,
  RITMOS,
  VELOCIDADE_MAX,
  VELOCIDADE_MIN,
  arredondaKcal,
  arredondaPassos,
  deDistancia,
  deKcal,
  dePassos,
  deTempo,
  formataKm,
  fraseContexto,
  inclinacaoValida,
  kcalLiquida,
  kcalPorMinuto,
  metCaminhada,
  metDaInclinacao,
  metNoPlano,
  parseNumero,
  passosValidos,
  pesoValido,
  ritmo,
  cadenciaPara,
  simulacaoUmQuilo,
  tabelaPorInclinacao,
  tabelaPorPeso,
  tabelaPorRitmo,
  tabelaPorTempo,
  velocidadeMedida,
  velocidadeValida,
  origemDoMet,
  parseInteiro,
} from "../lib/caminhada";
import { formataTempo as formataTempoAud } from "../lib/polichinelo";
import { ARTIGOS_COM_CALCULADORA_TDEE } from "../lib/tdee";
import { ARTIGOS_COM_CALCULADORA_FC, ARTIGOS_COM_LINK_FC } from "../lib/fc";
import { CANONICA } from "../lib/ferramentas/canonica";
import { NOME, ROTA } from "../lib/ferramentas/pos-resultado";
import { blogPosts } from "../lib/blog";

let falhas = 0;
function ok(nome: string, cond: boolean, detalhe = "") {
  if (!cond) {
    falhas++;
    console.log(`  FALHOU  ${nome}${detalhe ? `  ${detalhe}` : ""}`);
  } else console.log(`  ok      ${nome}`);
}
function bloco(t: string) {
  console.log("\n" + "=".repeat(64) + "\n" + t + "\n" + "=".repeat(64));
}
const perto = (a: number, b: number, tol = 0.01) => Math.abs(a - b) <= tol;
const MOD = ritmo("moderado");

// ─── 1 ──────────────────────────────────────────────────────────────────────
bloco("1. OS METs DO COMPÊNDIO, COPIADOS");

ok("quatro ritmos, em ordem de velocidade",
  RITMOS.length === 4 && RITMOS.every((r, i) => i === 0 || r.velocidade > RITMOS[i - 1].velocidade));
ok("o MET cresce com a velocidade", RITMOS.every((r, i) => i === 0 || r.met > RITMOS[i - 1].met));
ok("moderado = 3,8 METs (Compêndio 2024, 2,8–3,4 mph)", MOD.met === 3.8);
ok("rápido = 4,8 METs (3,5–3,9 mph)", ritmo("rapido").met === 4.8);
ok("leve = 3,0 METs (2,5 mph)", ritmo("leve").met === 3.0);
ok("muito rápido = 5,5 METs (4,0–4,4 mph)", ritmo("muito-rapido").met === 5.5);
ok("todo ritmo diz de onde veio o MET", RITMOS.every((r) => /Compêndio/.test(r.origem)));
ok("a cadência moderada é ~100 passos/min (Tudor-Locke)", MOD.cadencia === 100);
ok("a cadência cresce com o ritmo", RITMOS.every((r, i) => i === 0 || r.cadencia > RITMOS[i - 1].cadencia));

// ─── 2 ──────────────────────────────────────────────────────────────────────
bloco("2. MET NO PLANO: O DA FAIXA DO COMPÊNDIO 2024, SEM INTERPOLAR (27/11/2026)");

for (const r of RITMOS) ok(`a ${r.velocidade} km/h devolve exatamente ${r.met}`, metNoPlano(r.velocidade) === r.met);
// Faixas em km/h a partir do Compêndio em mph (17151, 17152, 17170, 17190, 17200, 17220).
const casosFaixa: [number, number][] = [
  [3, 2.3], [3.1, 2.3], [3.2, 2.8], [3.8, 2.8], [3.9, 2.8], [4, 3.0], [4.4, 3.0],
  [4.5, 3.8], [4.8, 3.8], [5.5, 3.8], [5.6, 4.8], [6.3, 4.8], [6.4, 5.5], [7, 5.5],
];
for (const [v, met] of casosFaixa) ok(`${v} km/h usa ${met} METs`, metNoPlano(v) === met, `deu ${metNoPlano(v)}`);
ok("4,8 km/h (12-3-30) é 3,8, como o botão Moderado (a interpolação dava 3,6)", metNoPlano(4.8) === MOD.met);
ok("acima de 7 km/h segura no 5,5 (corrida é outra equação)", metNoPlano(7.5) === 5.5);
ok("velocidade com mais casas cai na faixa do valor arredondado (5,55 → 5,6)", metNoPlano(5.55) === 4.8);
ok("os pontos dos botões são reconhecidos", velocidadeMedida(5) && !velocidadeMedida(5.5));

// ─── 3 ──────────────────────────────────────────────────────────────────────
bloco("3. A INCLINAÇÃO É O TERMO VERTICAL DA ACSM");

ok("inclinação zero soma zero", metDaInclinacao(5, 0) === 0);
/*
 * 12-3-30: 4,8 km/h = 80 m/min; 1,8 × 80 × 0,12 = 17,28 mL/kg/min = 4,937 METs.
 */
ok("4,8 km/h com 12% soma ≈ 4,94 METs", perto(metDaInclinacao(4.8, 12), 4.937, 0.01), String(metDaInclinacao(4.8, 12)));
ok("o acréscimo é proporcional à inclinação", perto(metDaInclinacao(5, 10), metDaInclinacao(5, 5) * 2, 0.0001));
ok("o acréscimo é proporcional à velocidade", perto(metDaInclinacao(6, 5), metDaInclinacao(3, 5) * 2, 0.0001));
ok("12-3-30 mais que dobra o plano", metCaminhada(4.8, 12) > 2 * metCaminhada(4.8, 0));
ok("12-3-30 fica perto dos 8 METs da subida de 6–15% do Compêndio",
  metCaminhada(4.8, 12) > 7.5 && metCaminhada(4.8, 12) < 9.5, String(metCaminhada(4.8, 12)));

// ─── 4 ──────────────────────────────────────────────────────────────────────
bloco("4. A EQUAÇÃO DE METs E OS MODOS");

ok("3,8 MET × 70 kg = 4,655 kcal/min", perto(kcalPorMinuto(3.8, 70), 4.655, 0.0001));
const t30 = deTempo(30, 70, 5, 0, 100);
ok("30 min moderados, 70 kg ≈ 140 kcal", perto(t30.kcal, 139.65, 0.01), String(t30.kcal));
ok("30 min a 5 km/h são 2,5 km", perto(t30.km, 2.5));
ok("30 min a 100 passos/min são 3.000 passos", t30.passos === 3000);
const d = deDistancia(2.5, 70, 5, 0, 100);
ok("distância ↔ tempo concordam", perto(d.minutos, 30) && perto(d.kcal, t30.kcal));
const p = dePassos(3000, 70, 5, 0, 100);
ok("passos ↔ tempo concordam", perto(p.minutos, 30) && perto(p.kcal, t30.kcal) && p.passos === 3000);
const k = deKcal(t30.kcal, 70, 5, 0, 100);
ok("meta ↔ tempo concordam (ida e volta)", perto(k.minutos, 30) && perto(k.kcal, t30.kcal));
ok("o gasto é proporcional ao peso", perto(deTempo(30, 140, 5, 0, 100).kcal, t30.kcal * 2));
ok("o gasto é proporcional ao tempo", perto(deTempo(60, 70, 5, 0, 100).kcal, t30.kcal * 2));
ok("mais inclinação, mais gasto", deTempo(30, 70, 5, 5, 100).kcal > t30.kcal);
ok("o líquido desconta 1 MET", perto(kcalLiquida(t30, 70), t30.kcal - kcalPorMinuto(1, 70) * 30, 0.0001));
ok("o líquido é menor que o bruto e positivo", kcalLiquida(t30, 70) > 0 && kcalLiquida(t30, 70) < t30.kcal);

// ─── 5 ──────────────────────────────────────────────────────────────────────
bloco("5. LIMITES E PARSING");

ok("aceita vírgula decimal", parseNumero("72,5") === 72.5);
ok("peso fora da faixa é inválido", !pesoValido(20) && !pesoValido(300) && pesoValido(70));
ok("velocidade: 3 a 7 km/h", velocidadeValida(VELOCIDADE_MIN) && velocidadeValida(VELOCIDADE_MAX) && !velocidadeValida(8) && !velocidadeValida(2.9));
ok("inclinação: 0 a 15%", inclinacaoValida(0) && inclinacaoValida(INCLINACAO_MAX) && !inclinacaoValida(16) && !inclinacaoValida(-1));
ok("passos precisam ser inteiros", !passosValidos(1000.5) && passosValidos(10000));
ok("o alerta de volume fica em 2 horas", MINUTOS_ALERTA === 120);

// ─── 6 ──────────────────────────────────────────────────────────────────────
bloco("6. NENHUMA PRECISÃO FALSA");

ok("kcal ≥ 100 arredonda de 5 em 5", arredondaKcal(139.65) === 140 && arredondaKcal(142) === 140);
ok("passos ≥ 10.000 arredondam de 500 em 500", arredondaPassos(10240) === 10000 && arredondaPassos(10300) === 10500);
ok("passos entre 1.000 e 10.000 arredondam de 100 em 100", arredondaPassos(3049) === 3000);
ok("km < 1 vira metros", formataKm(0.5) === "500 m");
ok("km ≥ 1 tem uma casa", formataKm(2.5) === "2,5 km");
const frase = fraseContexto(80, deTempo(30, 80, 5, 0, 100));
ok("a frase cita o peso e o tempo", /80 kg/.test(frase) && /30 minutos/.test(frase));
ok("a frase mantém o decimal do peso", /82,5 kg/.test(fraseContexto(82.5, deTempo(30, 82.5, 5, 0, 100))));
ok("a frase concorda no singular (1 h)", /caminhada de 1 h a 5 km\/h[^.]*representa um/.test(fraseContexto(70, deTempo(60, 70, 5, 0, 100))));
ok("cadência nos pontos medidos é a do ritmo", RITMOS.every((r) => cadenciaPara(r.velocidade) === r.cadencia));
ok("cadência interpola entre ritmos", cadenciaPara(5.5) > 100 && cadenciaPara(5.5) < 115);
ok("a frase diz que é estimativa", /aproximadamente|estimad/i.test(frase));
ok("a frase não promete quilo nenhum", !/perde|perder|emagrec/i.test(frase), frase);
ok("a frase cita a inclinação quando existe", /12% de inclinação/.test(fraseContexto(70, deTempo(30, 70, 4.8, 12, 100))));

// ─── 7 ──────────────────────────────────────────────────────────────────────
bloco("7. AS TABELAS QUE O ROBÔ LÊ");

const tp = tabelaPorPeso(30, 5, 0);
ok("uma linha por peso", tp.length === PESOS_TABELA.length);
ok("o gasto cresce com o peso", tp.every((l, i) => i === 0 || l.kcal > tp[i - 1].kcal));
ok("o líquido é menor que o bruto em toda linha", tp.every((l) => l.kcalLiquida < l.kcal));
const tt = tabelaPorTempo(70, 5, 0);
ok("o gasto cresce com o tempo", tt.every((l, i) => i === 0 || l.kcal > tt[i - 1].kcal));
const tr = tabelaPorRitmo(70, 30);
ok("o gasto cresce com o ritmo", tr.every((l, i) => i === 0 || l.kcal > tr[i - 1].kcal));
const ti = tabelaPorInclinacao(70, 30, 4.8);
ok("o gasto cresce com a inclinação", ti.every((l, i) => i === 0 || l.kcal > ti[i - 1].kcal));
ok("a linha de 0% é o plano (3,8 a 4,8 km/h)", ti[0].inclinacao === 0 && perto(ti[0].met, 3.8, 0.0001));
const umQuilo = simulacaoUmQuilo(70, 5, 0, 100);
ok("1 kg de gordura em caminhada moderada leva mais de 24 h (para ninguém tentar)", umQuilo.minutos > 24 * 60);

// ─── 8 ──────────────────────────────────────────────────────────────────────
bloco("8. FONTES E REGISTROS");

ok("sete fontes, todas com URL", FONTES_CAMINHADA.length === 7 && FONTES_CAMINHADA.every((f) => /^https?:\/\//.test(f.url)));
ok("o Compêndio é a fonte dos METs", FONTES_CAMINHADA.some((f) => /Compendium/.test(f.rotulo) && /walking/.test(f.url)));
ok("Tudor-Locke é a fonte da cadência", FONTES_CAMINHADA.some((f) => /Tudor-Locke/.test(f.rotulo)));
ok("Hall (2011) corrige as 7.700 kcal", FONTES_CAMINHADA.some((f) => /Hall KD/.test(f.rotulo)));

const slugs = new Set(blogPosts.map((p) => p.slug));
ok("todo artigo dos registros existe",
  [...ARTIGOS_COM_CALCULADORA_CAMINHADA, ...ARTIGOS_COM_LINK_CAMINHADA].every((s) => slugs.has(s)));
ok("o registro de embed respeita o teto de oito", ARTIGOS_COM_CALCULADORA_CAMINHADA.length <= 8);
ok("os dois artigos de maior tráfego do cluster embutem a calculadora",
  ARTIGOS_COM_CALCULADORA_CAMINHADA.includes("quanto-tempo-de-esteira-para-emagrecer")
    && ARTIGOS_COM_CALCULADORA_CAMINHADA.includes("quanto-tempo-de-caminhada-por-dia"));
ok("embed e link são disjuntos", ARTIGOS_COM_CALCULADORA_CAMINHADA.every((s) => !ARTIGOS_COM_LINK_CAMINHADA.includes(s)));
const outros = new Set([...ARTIGOS_COM_CALCULADORA_TDEE, ...ARTIGOS_COM_CALCULADORA_FC, ...ARTIGOS_COM_LINK_FC]);
ok("nenhum artigo daqui está no TDEE ou na FC (uma ferramenta por artigo)",
  [...ARTIGOS_COM_CALCULADORA_CAMINHADA, ...ARTIGOS_COM_LINK_CAMINHADA].every((s) => !outros.has(s)));
/* Os artigos que embutem dão a conta genérica na primeira seção — é ali que a calculadora entra. */
for (const s of ARTIGOS_COM_CALCULADORA_CAMINHADA) {
  const post = blogPosts.find((p) => p.slug === s)!;
  ok(`${s}: o corte editorial existe (a calculadora tem onde entrar)`,
    splitAtPrimeiraSecao(marked(post.content) as string) !== null);
}

// ─── 9 ──────────────────────────────────────────────────────────────────────
bloco("9. A FERRAMENTA ESTÁ REGISTRADA ONDE O SITE PRECISA");

ok("canônica cadastrada com a âncora de busca",
  CANONICA.caminhada?.href === "/ferramentas/calculadora-calorias-caminhada" && /Calculadora de Calorias da Caminhada/.test(CANONICA.caminhada.ancora));
ok("pós-resultado conhece a ferramenta", NOME.caminhada === "Calculadora de Calorias da Caminhada" && ROTA.caminhada === CANONICA.caminhada.href);

const pagina = readFileSync("app/blog/[slug]/page.tsx", "utf8");
ok("o blog embute a calculadora pelo registro", /ARTIGOS_COM_CALCULADORA_CAMINHADA\.includes\(post\.slug\)/.test(pagina) && /<CalculadoraCaminhada placement=\{post\.slug\} \/>/.test(pagina));
ok("o blog põe o convite pelo registro de link", /ARTIGOS_COM_LINK_CAMINHADA\.includes\(post\.slug\) && <LinkFerramentaCaminhada/.test(pagina));

const hub = readFileSync("lib/ferramentas/catalogo.ts", "utf8");
ok("o hub lista a ferramenta", /\/ferramentas\/calculadora-calorias-caminhada/.test(hub));
const sitemap = readFileSync("app/sitemap.ts", "utf8");
ok("o sitemap lista a ferramenta", /calculadora-calorias-caminhada/.test(sitemap));

const comp = readFileSync("components/caminhada/CalculadoraCaminhada.tsx", "utf8");
ok("o componente não faz chamada de rede (o peso não sai do navegador)", !/fetch\(|XMLHttpRequest|navigator\.sendBeacon/.test(comp));
ok("os eventos não levam o peso", !/trackEvent\([^)]*peso/.test(comp));
ok("o resultado tem aria-live", /aria-live="polite"/.test(comp));
ok("o CTA é o bloco centralizado", /<PosResultado[\s\S]*ferramenta="caminhada"/.test(comp));
ok("o embed linka para a página completa", /Ver a calculadora completa/.test(comp));

const tool = readFileSync("app/ferramentas/calculadora-calorias-caminhada/page.tsx", "utf8");
ok("um H1 só", (tool.match(/<h1[\s>]/g) ?? []).length === 1);
ok("tabelas em HTML de verdade", (tool.match(/<table/g) ?? []).length >= 4);
ok("a simulação de 1 kg vem com o aviso", /NÃO significa/.test(tool));
ok("a página diz que os números são brutos", /brutos/.test(tool));
ok("a página linka os artigos do cluster",
  /quanto-tempo-de-esteira-para-emagrecer/.test(tool) && /quanto-tempo-de-caminhada-por-dia/.test(tool) && /10-mil-passos-por-dia-emagrece/.test(tool));

console.log("\nCORREÇÕES DA AUDITORIA DE 27/11/2026 (travadas)");
const compCam = readFileSync("components/caminhada/CalculadoraCaminhada.tsx", "utf8");
ok("tempo na virada da hora: 119,6 min é '2 h', não '1 h 60 min'", formataTempoAud(119.6) === "2 h" && formataTempoAud(59.6) === "1 h" && formataTempoAud(125.2) === "2 h 5 min");
ok("tempo abaixo de 1 min que arredonda para 60 s vira '1 minuto'", formataTempoAud(0.999) === "1 minuto" && formataTempoAud(0.5) === "30 s");
ok("metodologia: 6 km/h cita a faixa de 6 km/h, não a do botão marcado", origemDoMet(6).includes("5,6 a 6,3 km/h"));
ok("metodologia: 3 km/h cita a faixa de menos de 3,2 km/h", origemDoMet(3).includes("menos de 3,2 km/h") && !/interpol/.test(origemDoMet(3)));
ok("metodologia: 4,8 km/h cita 4,5 a 5,5 km/h", origemDoMet(4.8).includes("4,5 a 5,5 km/h"));
ok("12-3-30 para 70 kg: 320 kcal (plano 140)", arredondaKcal(deTempo(30, 70, 4.8, 12, 100).kcal) === 320 && arredondaKcal(deTempo(30, 70, 4.8, 0, 100).kcal) === 140);
ok("kcal com separador de milhar no card e no compartilhar (kcalTela) e no líquido", /kcalTela\b/.test(compCam) && fraseContexto(250, deTempo(600, 250, 5, 0, 100)).includes("9.975 kcal") && /kcalLiquida\(resultado, peso\)\)\.toLocaleString\("pt-BR"\)/.test(compCam));
ok("modo passos mostra a cadência, não uma distância que a página diz não calcular", /Cadência usada/.test(compCam));

ok("passos com ponto ou espaço de milhar: '10.000' e '10 000' viram 10000", parseInteiro("10.000") === 10000 && parseInteiro("10 000") === 10000 && parseInteiro("1.500") === 1500);
ok("campo inteiro continua aceitando o resto", parseInteiro("7500") === 7500 && parseInteiro("1.5") === 1.5 && parseInteiro("abc") === null && parseInteiro("") === null);
ok("passos e meta usam parseInteiro", /parseInteiro\(passosTexto\)/.test(compCam) && /parseInteiro\(kcalTexto\)/.test(compCam));

ok("velocidade digitada inválida esconde o resultado (não mostra o do ritmo)", /if \(!pesoOk \|\| velocidadeInvalida\) return null/.test(compCam));

// ─── Auditoria de 01/01/2027 ───────────────────────────────────────────────
bloco("AUDITORIA 01/01/2027");
{
  const vs = Array.from({ length: 41 }, (_, i) => Number((3 + i / 10).toFixed(1)));
  ok("cadência inteira em toda velocidade de 3,0 a 7,0", vs.every((v) => Number.isInteger(cadenciaPara(v))), vs.filter((v) => !Number.isInteger(cadenciaPara(v))).join());
  ok("14.160 passos a 6,1 km/h dão 2 h exatas, sem aviso de volume", Math.round(dePassos(14160, 72.5, 6.1, 0, cadenciaPara(6.1)).minutos) === 120);
  const p = fraseContexto(70, dePassos(12345, 70, 5, 0, 100), "passos");
  ok("modo passos: devolve o número digitado e não inventa km", p.includes("12.345 passos") && !/ km e /.test(p), p);
  const m = fraseContexto(70, deKcal(503, 70, 5, 0, 100), "kcal");
  ok("modo meta: devolve as kcal digitadas", m.includes("503 kcal"), m);
  ok("1 kg usa o gasto líquido: 7700 ÷ (2,8 × 3,5 × 70 ÷ 200) = 2245 min", perto(umQuilo.minutos, 7700 / ((2.8 * 3.5 * 70) / 200), 0.01), String(umQuilo.minutos));
  ok("1 kg e kg por mês na mesma base: 75 dias de 30 min", Math.round(umQuilo.minutos / 30) === 75);
  ok("0,9996 km é 1 km, não 1000 m", formataKm(0.9996) === "1 km", formataKm(0.9996));
  const c = readFileSync("components/caminhada/CalculadoraCaminhada.tsx", "utf8");
  ok("km e velocidade não leem ponto como milhar", c.includes("parseNumero(kmTexto, false)") && c.includes("parseNumero(velocidadeTexto, false)"));
  ok("os 6 campos anunciam erro", (c.match(/aria-invalid=/g) ?? []).length === 6);
  ok("evento de uso espera a pessoa parar de digitar", /setTimeout\(\(\) => \{\s*jaUsou/.test(c));
}

console.log(`\n${falhas === 0 ? "TUDO OK" : `${falhas} FALHA(S)`}\n`);
process.exit(falhas === 0 ? 0 : 1);
