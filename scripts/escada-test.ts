import { readFileSync } from "fs";
/**
 * O motor da Calculadora de Calorias Subindo Escada.
 *   npx tsx scripts/escada-test.ts
 */
import { marked } from "marked";
import { splitAtPrimeiraSecao } from "../lib/cta/placement";
import {
  ARTIGOS_COM_CALCULADORA_ESCADA, MET_DESCIDA, RITMOS, SITUACOES, andaresValidos, calcula, kcalPorAndar, kcalPorMes,
  kcalPorMinuto, kgPorMes, pesoValido, ritmo, subidasValidas, tabelaSituacoes,
  PCT_TREINO_POR_ANDAR, parseInteiroEscada, MINUTOS_ALERTA_ESCADA, FONTES_ESCADA, SEGUNDOS_DESCIDA_POR_ANDAR,
} from "../lib/escada";
import { ARTIGOS_COM_CALCULADORA_ATIVIDADES, ARTIGOS_COM_LINK_ATIVIDADES, ATIVIDADES } from "../lib/atividades";
import { CANONICA } from "../lib/ferramentas/canonica";
import { NOME, ROTA } from "../lib/ferramentas/pos-resultado";
import { blogPosts } from "../lib/blog";

let falhas = 0;
const ok = (n: string, c: boolean, d = "") => { if (!c) { falhas++; console.log(`  FALHOU  ${n} ${d}`); } else console.log(`  ok      ${n}`); };
const bloco = (t: string) => console.log("\n" + "=".repeat(64) + "\n" + t + "\n" + "=".repeat(64));
const perto = (a: number, b: number, t = 0.01) => Math.abs(a - b) <= t;

bloco("1. OS METs (Compêndio de 2024), TRAVADOS");
ok("subir no passo do dia a dia = 4,5 (17133, Compêndio 2024)", ritmo("dia").met === 4.5);
ok("subir rápido = 9,3 (17134, Compêndio 2024)", ritmo("treino").met === 9.3);
ok("descer = 3,5 (17070)", MET_DESCIDA === 3.5);
ok("o ritmo de treino gasta mais por minuto", ritmo("treino").met > ritmo("dia").met);
ok("e sobe um andar mais rápido", ritmo("treino").segundosPorAndar < ritmo("dia").segundosPorAndar);

bloco("2. A CONTA DOS ANDARES");
const r = calcula(70, "dia", 2, 4, true);
ok("4 × 2 andares = 8 andares, 24 metros", r.andaresTotais === 8 && r.metros === 24);
ok("8 andares a 18 s = 2,4 min subindo; a 12 s = 1,6 min descendo", perto(r.minutosSubindo, 2.4) && perto(r.minutosDescendo, 1.6));
ok("a soma das partes é o total", perto(r.kcalSubida + r.kcalDescida, r.kcal));
ok("descer de elevador zera a descida", calcula(70, "dia", 2, 4, false).kcalDescida === 0 && calcula(70, "dia", 2, 4, false).minutosDescendo === 0);
ok("líquido desconta 1 MET do tempo todo", perto(r.kcalLiquida, r.kcal - kcalPorMinuto(1, 70) * r.minutosTotais));
ok("proporcional ao peso", perto(calcula(140, "dia", 2, 4, true).kcal, r.kcal * 2));
ok("mês = líquido × dias × 52/12", perto(kcalPorMes(r, 5), r.kcalLiquida * 5 * 52 / 12) && perto(kgPorMes(r, 5), kcalPorMes(r, 5) / 7700));
{
  /* O achado da página: a pressa gasta mais por minuto, quase o mesmo por andar. */
  const d = kcalPorAndar(70, "dia"), t = kcalPorAndar(70, "treino");
  ok(`por andar, 70 kg: ${d.toFixed(2)} no dia a dia e ${t.toFixed(2)} no treino — diferença menor que 30%`, t > d && t / d < 1.3);
  ok("e a nota da calculadora diz a diferença (PCT_TREINO_POR_ANDAR), não 'quase o mesmo'", /PCT_TREINO_POR_ANDAR/.test(readFileSync("components/escada/CalculadoraEscada.tsx", "utf8")) && !/quase o mesmo por andar/.test(readFileSync("components/escada/CalculadoraEscada.tsx", "utf8")));
}

bloco("3. LIMITES");
ok("peso", !pesoValido(20) && pesoValido(70) && !pesoValido(300));
ok("andares inteiros de 1 a 60", andaresValidos(1) && andaresValidos(60) && !andaresValidos(0) && !andaresValidos(2.5) && !andaresValidos(61));
ok("subidas inteiras de 1 a 30", subidasValidas(1) && subidasValidas(30) && !subidasValidas(0) && !subidasValidas(31));

bloco("4. O ARTIGO DIZ O QUE A CALCULADORA DIZ");
const art = blogPosts.find((p) => p.slug === "subir-escada-emagrece")!;
const texto = art.content + JSON.stringify(art.faq);
ok("a situação 'trocar o elevador' é a do artigo (três ou quatro subidas de dois andares)",
  /Três ou quatro subidas de dois andares/.test(art.content) && SITUACOES[0].andares === 2 && SITUACOES[0].subidas === 4);
{
  const tab = tabelaSituacoes();
  ok(`o artigo publica ${tab[0].kcal70} e ${tab[0].kcal90} kcal para trocar o elevador`,
    art.content.includes(`<strong>${tab[0].kcal70} kcal por dia</strong> para quem pesa 70 kg e ${tab[0].kcal90} para 90 kg`));
  const m80 = Math.round(kcalPorMinuto(ritmo("treino").met, 80));
  ok(`80 kg em ritmo de treino: cerca de ${m80} kcal/min, como o artigo diz`, m80 === 13 && (texto.match(/cerca de 13 calorias por minuto/g) ?? []).length >= 2);
  ok("por andar, 80 kg em treino: cerca de 2 kcal", Math.round(kcalPorAndar(80, "treino")) === 2 && /Por andar, são cerca de 2 calorias/.test(texto));
  const cinco = [kcalPorMinuto(ritmo("treino").met, 70) * 5, kcalPorMinuto(ritmo("treino").met, 80) * 5];
  ok(`cinco minutos de escada: 55 a 65 kcal cabem (${Math.round(cinco[0])}–${Math.round(cinco[1])})`, cinco[0] >= 55 && cinco[1] <= 66 && /55 a 65 calorias/.test(texto));
  ok("em torno de 9 METs (9,3), como o artigo diz", /em torno de 9 METs \(9,3/.test(texto) && ritmo("treino").met === 9.3);
}
ok("o artigo não publica mais a faixa antiga", !/10 a 12 calorias/.test(texto));
ok("o artigo liga para a calculadora", art.content.includes('href="/ferramentas/calculadora-calorias-escada"'));

bloco("5. UMA FERRAMENTA POR ARTIGO");
ok("o artigo embute a calculadora da escada", ARTIGOS_COM_CALCULADORA_ESCADA.includes("subir-escada-emagrece"));
ok("e saiu da calculadora de atividades", !ARTIGOS_COM_CALCULADORA_ATIVIDADES.includes("subir-escada-emagrece") && !ARTIGOS_COM_LINK_ATIVIDADES.includes("subir-escada-emagrece"));
ok("a escada saiu do seletor de atividades", !ATIVIDADES.some((a) => a.id === "escada"));
ok("o corte editorial existe no HTML renderizado", splitAtPrimeiraSecao(marked(art.content) as string) !== null);
ok("canônica e pós-resultado", CANONICA.escada?.href === ROTA.escada && NOME.escada === "Calculadora de Calorias Subindo Escada");

bloco("6. REGISTROS E PÁGINA");
const comp = readFileSync("components/escada/CalculadoraEscada.tsx", "utf8");
const pag = readFileSync("app/ferramentas/calculadora-calorias-escada/page.tsx", "utf8");
const blog = readFileSync("app/blog/[slug]/page.tsx", "utf8");
ok("o blog embute pelo registro", /ARTIGOS_COM_CALCULADORA_ESCADA\.includes\(post\.slug\)/.test(blog) && /<CalculadoraEscada placement=\{post\.slug\} \/>/.test(blog));
ok("hub e sitemap", /calculadora-calorias-escada/.test(readFileSync("lib/ferramentas/catalogo.ts", "utf8")) && /calculadora-calorias-escada/.test(readFileSync("app/sitemap.ts", "utf8")));
ok("sem chamada de rede", !/fetch\(|sendBeacon|localStorage/.test(comp));
ok("os eventos nunca levam o peso", !/trackEvent\([^)]*peso/.test(comp));
ok("a pergunta da frequência vem antes da área de resultado", comp.indexOf('id={idc("sem")}') > 0 && comp.indexOf('id={idc("sem")}') < comp.indexOf('aria-live="polite"'));
ok("kcal com ponto de milhar", /toLocaleString\("pt-BR"\)/.test(comp) && !/\{arredondaKcal\(/.test(comp));
ok("um H1", (pag.match(/<h1[\s>]/g) ?? []).length === 1);
const titulo = pag.match(/title: "([^"]+)"/)![1];
const desc = pag.match(/description:\s*\n?\s*"([^"]+)"/)![1];
ok(`título entre 45 e 58 (${titulo.length})`, titulo.length >= 45 && titulo.length <= 58);
ok(`descrição entre 130 e 155 (${desc.length})`, desc.length >= 130 && desc.length <= 155);
ok("os ritmos estão em ordem de gasto", RITMOS.every((x, i) => i === 0 || x.met > RITMOS[i - 1].met));

console.log("\nCORREÇÕES DA AUDITORIA DE 28/11/2026 (travadas)");
{
  const comp = readFileSync("components/escada/CalculadoraEscada.tsx", "utf8");
  const pag = readFileSync("app/ferramentas/calculadora-calorias-escada/page.tsx", "utf8");
  ok("ritmo de treino gasta ~15% a mais por andar (Compêndio 2024)", PCT_TREINO_POR_ANDAR === 15);
  ok("andares '1.000' é milhar (1000, cai no limite), não 1 andar", parseInteiroEscada("1.000") === 1000 && !andaresValidos(parseInteiroEscada("1.000")));
  ok("andares só inteiros: '2.5', 'abc' e '' recusados; '12' aceito", parseInteiroEscada("2.5") === null && parseInteiroEscada("abc") === null && parseInteiroEscada("") === null && parseInteiroEscada("12") === 12);
  ok("cartão do mês diz que é líquido", /líquidas, descontando o repouso/.test(comp) && /kcal líquidas por mês/.test(comp));
  ok("alerta acima de 1 h de escada por dia", MINUTOS_ALERTA_ESCADA === 60 && /resultado\.minutosTotais > MINUTOS_ALERTA_ESCADA/.test(comp));
  ok("fontes incluem Wishnofsky (7.700 kcal/kg)", FONTES_ESCADA.some((f) => /Wishnofsky/i.test(f.rotulo)));
  const r24 = calcula(70, "dia", 2, 4, true);
  ok("descida líquida: 70 kg, 2×4 descendo a pé → ~5 kcal (não 7, bruta)", Math.abs(r24.kcalDescidaLiquida - 5) < 0.6 && r24.kcalDescidaLiquida < r24.kcalDescida);
  ok("só com o peso, a ajuda diz o que falta", /Falta preencher os andares/.test(comp));
  ok("não mostra '0 delas na descida'", /kcalDescidaLiquida >= 0\.5/.test(comp));
  ok("frase da descida usa a parte líquida", /kc\(resultado\.kcalDescidaLiquida\)/.test(comp));
  ok("'1 andar' no singular e 'menos de 10 g' no lugar de 'até 0 g'", /"andar" : "andares"/.test(comp) && /menos de 10 g/.test(comp));
  ok("100 degraus: ~6 andares com 17 degraus", /100 \/ 17/.test(pag));
  ok("descida na página vem da constante", /\{SEGUNDOS_DESCIDA_POR_ANDAR\} descendo/.test(pag) && SEGUNDOS_DESCIDA_POR_ANDAR === 12);
}

bloco("8. AUDITORIA DE 02/01/2027 (2ª volta)");
{
  const pag = readFileSync("app/ferramentas/calculadora-calorias-escada/page.tsx", "utf8");
  const comp = readFileSync("components/escada/CalculadoraEscada.tsx", "utf8");
  ok("'treino e 12 descendo': o JSX não cola o 'e' no número", !/treino e\n\s*\{/.test(pag) && /treino e\{" "\}/.test(pag));
  ok("simulador = ritmo de treino (9,3 METs): o FAQ não diz 'um pouco mais' nem 'gastam menos'", !/um pouco mais por minuto/.test(pag) && !/simulador de escada da academia ou um prédio/.test(pag) && /o mesmo por minuto/.test(pag));
  ok("descer (3,5) não é 'pouco menos' que subir devagar (4,5)", !/pouco menos que subir/.test(pag));
  ok("referências com chave única (duas entradas do mesmo Compêndio)", new Set(FONTES_ESCADA.map((f) => f.url)).size === FONTES_ESCADA.length && /key=\{f\.url\}/.test(pag));
  ok("0,995 kg já sai em kg, não '1.000 g'", /kg < 0\.995/.test(comp));
  ok("sem peso e com andares preenchidos, a ajuda diz que falta o peso", /Falta informar o peso/.test(comp));
  ok("andares com ponto de milhar também no texto de compartilhar", /nAnd = \(n: number\) => `\$\{int\(n\)\}/.test(comp));
  /* Casos refeitos à mão pelo fisiologista (MET × 3,5 × kg ÷ 200 por minuto). */
  ok("70 kg, 2×4, dia, desce a pé → 20,09 kcal em 4 min", perto(calcula(70, "dia", 2, 4, true).kcal, 20.09, 0.02));
  ok("90 kg, 10×1, dia, elevador → 21,26 kcal", perto(calcula(90, "dia", 10, 1, false).kcal, 21.26, 0.02));
  ok("70 kg, 5×10, treino, desce a pé → 137,8 kcal", perto(calcula(70, "treino", 5, 10, true).kcal, 137.81, 0.05));
  ok("90 kg, 5×10, treino, desce a pé → 177,2 kcal", perto(calcula(90, "treino", 5, 10, true).kcal, 177.19, 0.05));
  ok("150 kg, 50×1, treino, desce a pé → 295,3 kcal", perto(calcula(150, "treino", 50, 1, true).kcal, 295.31, 0.05));
  ok("40 kg, 1×1, dia, elevador → 0,945 kcal", perto(calcula(40, "dia", 1, 1, false).kcal, 0.945, 0.005));
}

console.log(`\n${falhas === 0 ? "TUDO OK" : `${falhas} FALHA(S)`}\n`);
process.exit(falhas === 0 ? 0 : 1);
