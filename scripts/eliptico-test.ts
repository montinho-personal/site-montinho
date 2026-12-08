import { readFileSync } from "fs";
/**
 * O motor da Calculadora de Calorias do Elíptico.
 *   npx tsx scripts/eliptico-test.ts
 */
import {
  ARTIGOS_COM_CALCULADORA_ELIPTICO, ESFORCOS, VISOR_TOLERANCIA_PCT, comparaComEsteira, comparaVisor, deKcal, deTempo,
  esforco, fmtKcal, fraseContexto, kcalLiquida, leituraVisor, minutosValidos, tabelaPorPeso, tabelaPorTempo,
} from "../lib/eliptico";
import { arredondaKcal } from "../lib/eliptico";
import { ARTIGOS_COM_CALCULADORA_FC, ARTIGOS_COM_LINK_FC } from "../lib/fc";
import { CANONICA } from "../lib/ferramentas/canonica";
import { NOME, ROTA } from "../lib/ferramentas/pos-resultado";
import { blogPosts } from "../lib/blog";

let falhas = 0;
const ok = (n: string, c: boolean, d = "") => { if (!c) { falhas++; console.log(`  FALHOU  ${n} ${d}`); } else console.log(`  ok      ${n}`); };
const bloco = (t: string) => console.log("\n" + "=".repeat(64) + "\n" + t + "\n" + "=".repeat(64));
const perto = (a: number, b: number, t = 0.01) => Math.abs(a - b) <= t;

bloco("1. OS ESFORÇOS DO COMPÊNDIO");
/* Trava dos METs: mudar em lib/eliptico.ts exige mudar aqui, conferindo a fonte. */
ok("dois esforços, sem 'leve' inventado", ESFORCOS.length === 2 && !ESFORCOS.some((e) => /leve/i.test(e.nome)));
ok("moderado = 5,0 METs (02048; o 6,0 era da linha 02050, corrigido em 28/11/2026)", esforco("moderado").met === 5.0);
ok("vigoroso = 9,0 METs", esforco("vigoroso").met === 9.0);
ok("vigoroso > moderado", esforco("vigoroso").met > esforco("moderado").met);
ok("todo esforço diz de onde veio", ESFORCOS.every((e) => /Compêndio/.test(e.origem)));

bloco("2. A CONTA E OS MODOS");
const r20 = deTempo(20, 70, 6);
ok("20 min, 70 kg, 6 METs = 147 kcal", perto(r20.kcal, 147));
ok("ida e volta concordam", perto(deKcal(r20.kcal, 70, 6).minutos, 20));
ok("proporcional ao peso", perto(deTempo(20, 140, 6).kcal, r20.kcal * 2));
ok("30 min moderado, 70 kg ≈ 184 kcal; o artigo diz cerca de 185", Math.abs(deTempo(30, 70, esforco("moderado").met).kcal - 183.75) < 0.01 && /cerca de 185 kcal/.test(readFileSync("lib/blog.ts", "utf8")));
ok("líquido desconta 1 MET e é positivo", perto(kcalLiquida(r20, 70), r20.kcal - 1.225 * 20) && kcalLiquida(r20, 70) > 0);
ok("a frase mantém o decimal do peso e não promete quilo",
  /82,5 kg/.test(fraseContexto(82.5, r20, "Moderado")) && !/perde|emagrec/i.test(fraseContexto(70, r20, "Moderado")));

bloco("3. O VISOR");
ok("visor 20% acima é 'acima'", leituraVisor(comparaVisor(120, 100)) === "acima");
ok("visor 20% abaixo é 'abaixo'", leituraVisor(comparaVisor(80, 100)) === "abaixo");
ok(`dentro de ${VISOR_TOLERANCIA_PCT}% é 'parecido'`, leituraVisor(comparaVisor(110, 100)) === "parecido");
ok("diferença percentual correta", perto(comparaVisor(150, 100), 50));

bloco("3b. O QUE A PÁGINA E O COMPONENTE PROMETEM POR ESCRITO");
{
  const comp = readFileSync("components/eliptico/CalculadoraEliptico.tsx", "utf8");
  /* A tabela do artigo tem uma faixa "leve"; o Compêndio não. Sem esta frase,
     quem vem do artigo procura um botão que não existe. */
  ok("o componente explica por que não há esforço leve", /dois únicos esforços medidos/.test(comp));
  ok("o campo do visor avisa quando o número é inválido", /visor-ajuda/.test(comp) && /!visorValido\(visor\)/.test(comp));
  const tool = readFileSync("app/ferramentas/calculadora-calorias-eliptico/page.tsx", "utf8");
  /* A comparação com a esteira sai do motor, não de adjetivo escrito à mão. */
  ok("o FAQ da comparação usa os números do motor", /CMP\.find/.test(tool) && !/alcança ou passa/.test(tool));
}

bloco("4. COMPARAÇÃO E TABELAS");
const cmp = comparaComEsteira(30, 70);
ok("compara com caminhada e esteira inclinada", cmp.some((l) => /Caminhada/.test(l.nome)) && cmp.some((l) => /inclinação/.test(l.nome)));
ok("ordenada do maior para o menor", cmp.every((l, i) => i === 0 || l.kcal <= cmp[i - 1].kcal));
/* O que o FAQ afirma: a esteira a 10% passa o moderado e fica abaixo do vigoroso. */
{
  const incl = cmp.find((l) => /inclinação/.test(l.nome))!.kcal;
  const mod = cmp.find((l) => l.id === "eliptico-moderado")!.kcal;
  const vig = cmp.find((l) => l.id === "eliptico-vigoroso")!.kcal;
  ok("a esteira a 10% passa o elíptico moderado e fica abaixo do vigoroso", incl > mod && incl < vig);
}
ok("tabela por peso cresce", tabelaPorPeso(20).every((l, i, a) => i === 0 || l.moderado > a[i - 1].moderado));
ok("vigoroso > moderado em toda linha", tabelaPorTempo(70).every((l) => l.vigoroso > l.moderado));

bloco("5. REGISTROS E PÁGINA");
const slugs = new Set(blogPosts.map((p) => p.slug));
ok("artigo do registro existe", ARTIGOS_COM_CALCULADORA_ELIPTICO.every((s) => slugs.has(s)));
ok("eliptico-emagrece saiu da FC (uma ferramenta por artigo)",
  !ARTIGOS_COM_LINK_FC.includes("eliptico-emagrece") && !ARTIGOS_COM_CALCULADORA_FC.includes("eliptico-emagrece"));
ok("canônica e pós-resultado", CANONICA.eliptico?.href === ROTA.eliptico && NOME.eliptico === "Calculadora de Calorias do Elíptico");
const blog = readFileSync("app/blog/[slug]/page.tsx", "utf8");
ok("o blog embute pelo registro", /ARTIGOS_COM_CALCULADORA_ELIPTICO\.includes\(post\.slug\)/.test(blog) && /<CalculadoraEliptico placement=\{post\.slug\} \/>/.test(blog));
ok("hub e sitemap", /calculadora-calorias-eliptico/.test(readFileSync("lib/ferramentas/catalogo.ts", "utf8")) && /calculadora-calorias-eliptico/.test(readFileSync("app/sitemap.ts", "utf8")));
const comp = readFileSync("components/eliptico/CalculadoraEliptico.tsx", "utf8");
ok("sem chamada de rede", !/fetch\(|sendBeacon/.test(comp));
ok("CTA centralizado", /<PosResultado[\s\S]*ferramenta="eliptico"/.test(comp));
ok("aria-live", /aria-live="polite"/.test(comp));
const tool = readFileSync("app/ferramentas/calculadora-calorias-eliptico/page.tsx", "utf8");
ok("um H1", (tool.match(/<h1[\s>]/g) ?? []).length === 1);
ok("três tabelas em HTML", (tool.match(/<table/g) ?? []).length >= 3);
ok("simulação de 1 kg com aviso", /NÃO significa/.test(tool));

bloco("4. AUDITORIA DE 08/12/2026");
ok("minutos decimais são recusados (30,5 mostrava '31 minutos' com a conta de 30,5)", !minutosValidos(30.5) && !minutosValidos(1.5) && minutosValidos(30) && minutosValidos(300) && !minutosValidos(301));
ok("kcal acima de mil com ponto de milhar", fmtKcal(deTempo(60, 120, 9).kcal) === "1.135" && fmtKcal(deTempo(300, 250, 9).kcal) === "11.815");
ok("a frase usa o milhar", /11\.815 kcal/.test(fraseContexto(250, deTempo(300, 250, 9), "Vigoroso")));
{
  /* Visor 141 com estimativa 122,5 (mostrada 125): 12,8% sobre o que está na tela, dentro da tolerância. Antes dava 15,1% "acima". */
  const est = deTempo(20, 70, 5).kcal;
  ok("visor comparado com a estimativa que a tela mostra", arredondaKcal(est) === 125 && leituraVisor(comparaVisor(141, arredondaKcal(est))) === "parecido");
}
ok("o visor aparece como a pessoa digitou, não arredondado", !/O visor \(\$\{arredondaKcal\(visor/.test(comp) && /O visor \(\$\{fmt\(visor!, 0\)\} kcal\)/.test(comp));
ok("aviso de tempo longo aparece uma vez só (o pós-resultado já diz)", !/NOTA_VOLUME_ALTO/.test(comp));
ok("comparação não diz que elíptico e esteira 'ficam perto'", !/ficam perto/.test(comp) && !/ficam próximos/.test(tool));
ok("FAQ de 90 kg: 472,5 kcal não 'passa de 475'", !/moderado passa de/.test(tool) && perto(deTempo(60, 90, 5).kcal, 472.5));
ok("FAQ da bicicleta não chama 35% de 'diferença pequena'", !/A diferença é pequena/.test(tool));
ok("intervalado: os 2 minutos são moderados, como a conta", /2 minutos moderados/.test(tool) && !/2 minutos leves/.test(tool));
ok("7.700 kcal é por quilo perdido, não 'de gordura'", !/quilo de gordura guarda/.test(tool));
ok("FAQ dos aparelhos diz a origem de cada MET", /equação de corrida da ACSM/.test(tool) && /edição 2011/.test(tool));

ok("visor muito longe (≥ 100%) pede para conferir o número, não diz 'é comum'", /Math\.abs\(diffVisor\) >= 100/.test(comp) && /não kJ/.test(comp));
ok("kcal da comparação não quebra linha no celular", /whitespace-nowrap">≈ \{fmtKcal\(l\.kcal\)\}/.test(comp));

console.log(`\n${falhas === 0 ? "TUDO OK" : `${falhas} FALHA(S)`}\n`);
process.exit(falhas === 0 ? 0 : 1);
