import { readFileSync } from "fs";
/**
 * O motor da Calculadora de Calorias de Bebidas.
 *   npx tsx scripts/bebidas-test.ts
 *
 * Os valores esperados foram refeitos à mão a partir das fontes (TACO e
 * Anvisa, IN 75/2020) e conferidos com a tabela publicada em
 * `calorias-do-espumante`, para a calculadora e o artigo não divergirem.
 */
import {
  ARTIGOS_COM_CALCULADORA_BEBIDAS, BEBIDAS, TACO, volumeAlto, acucarValido, bebida, fmtKcal, formataMinutos, gramasAlcool,
  kcalPersonalizada, kcalPor100ml, minutosCaminhada, mlValido, parseNumero, pctReferencia, soma, teorValido,
} from "../lib/bebidas";
import { CANONICA } from "../lib/ferramentas/canonica";
import { NOME, ROTA } from "../lib/ferramentas/pos-resultado";
import { ARTIGOS_SEM_FERRAMENTA } from "../lib/ferramentas/cobertura";
import { blogPosts } from "../lib/blog";

let falhas = 0;
const ok = (n: string, c: boolean, d = "") => { if (!c) { falhas++; console.log(`  FALHOU  ${n} ${d}`); } else console.log(`  ok      ${n}`); };
const bloco = (t: string) => console.log("\n" + "=".repeat(64) + "\n" + t + "\n" + "=".repeat(64));
const perto = (a: number, b: number, t = 0.1) => Math.abs(a - b) <= t;

bloco("1. AS FONTES (trava: mudar aqui exige conferir a TACO e a Anvisa)");
ok("TACO cerveja pilsen = 40,7 kcal/100 ml", TACO.cervejaPilsen === 40.7);
ok("TACO aguardente = 215,7", TACO.aguardente === 215.7);
ok("TACO água tônica = 30,8", TACO.aguaTonica === 30.8);
ok("TACO açúcar refinado = 386,6 kcal/100 g", TACO.acucar === 386.6);

bloco("2. A CONTA DA ANVISA");
ok("brut 12% com 10 g/L = 70,3 kcal/100 ml (artigo: 70)", perto(kcalPor100ml(12, 10), 70.28), String(kcalPor100ml(12, 10)));
ok("brut 10% com 8 g/L = 58 kcal/100 ml (ponta de baixo do artigo)", Math.round(kcalPor100ml(10, 8)) === 58);
ok("brut 13% com 15 g/L = 78 kcal/100 ml (ponta de cima do artigo)", Math.round(kcalPor100ml(13, 15)) === 78);
ok("destilado 40% = 220,9 kcal/100 ml", perto(kcalPor100ml(40), 220.92));
ok("sem álcool e sem açúcar = 0", kcalPor100ml(0, 0) === 0);
ok("álcool: 350 ml a 5% = 13,8 g", perto(gramasAlcool(350, 5), 13.81));

bloco("3. AS DOSES (esperado à mão)");
const casos: [string, number][] = [
  ["cerveja-lata", 142.45], // 350 × 40,7 ÷ 100
  ["cerveja-long-neck", 144.485],
  ["cerveja-600", 244.2],
  ["chope", 122.1],
  ["espumante-brut", 105.42], // 150 × 70,28 ÷ 100
  ["espumante-demi-sec", 123.42], // 12 × 5,523 + 16 = 82,28 → × 1,5
  ["vinho-taca", 107.70], // 13 × 5,523 × 1,5
  ["vinho-garrafa", 538.49],
  ["destilado", 110.46],
  ["cachaca", 107.85], // 50 × 215,7 ÷ 100
  ["gim-tonica", 172.06], // 110,46 + 61,6
  ["caipirinha", 146.51], // 107,85 + 38,66
];
for (const [id, esperado] of casos) {
  const b = BEBIDAS.find((x) => x.id === id)!;
  ok(`${id}: ${esperado} kcal`, perto(b.kcal, esperado, 0.05), `(saiu ${b.kcal.toFixed(2)})`);
}
ok("toda bebida diz de onde veio o número", BEBIDAS.every((b) => b.origem.length > 20 && /TACO|Anvisa/.test(b.origem)));
ok("lata bate com o artigo (cerca de 142)", Math.round(bebida("cerveja-lata").kcal) === 142);
ok("600 ml bate com o artigo (cerca de 244)", Math.round(bebida("cerveja-600").kcal) === 244);
ok("gim-tônica bate com o artigo (cerca de 172)", Math.round(bebida("gim-tonica").kcal) === 172);
ok("cachaça bate com o artigo (cerca de 108)", Math.round(bebida("cachaca").kcal) === 108);
ok("taça de brut dentro da faixa do artigo (88 a 117)", bebida("espumante-brut").kcal >= 88 && bebida("espumante-brut").kcal <= 117);
ok("taça de vinho dentro da faixa do artigo (99 a 118)", bebida("vinho-taca").kcal >= 99 && bebida("vinho-taca").kcal <= 118);
ok("demi-sec dentro da faixa do artigo (95 a 144)", bebida("espumante-demi-sec").kcal >= 95 && bebida("espumante-demi-sec").kcal <= 144);

bloco("4. A SOMA");
const vazia = soma({});
ok("nada marcado = 0 doses, 0 kcal", vazia.doses === 0 && vazia.kcal === 0 && vazia.linhas.length === 0);
const noite = soma({ "cerveja-lata": 3, "espumante-brut": 2 });
ok("3 latas + 2 taças de brut = 638,2 kcal", perto(noite.kcal, 638.19, 0.05), String(noite.kcal));
ok("… e 5 doses", noite.doses === 5);
ok("… total arredondado de 5 em 5 = 640", fmtKcal(noite.kcal) === "640");
ok("… álcool = 3 × 13,8 + 2 × 14,2 = 69,8 g", perto(noite.alcoolG, 3 * gramasAlcool(350, 5) + 2 * gramasAlcool(150, 12), 0.01));
const neg = soma({ "cerveja-lata": -2, chope: 2.7 });
ok("quantidade negativa vira 0 e fração vira inteiro de baixo", neg.doses === 2 && perto(neg.kcal, 244.2));
const muito = soma({ destilado: 999 });
ok("quantidade acima do teto (30) é travada", muito.doses === 30);
const milhar = soma({ "vinho-garrafa": 2 });
ok("milhar com ponto (2 garrafas = 1.075)", fmtKcal(milhar.kcal) === "1.075", fmtKcal(milhar.kcal));

bloco("5. OUTRA BEBIDA (pelo rótulo)");
const ipa = kcalPersonalizada({ ml: 473, teorPct: 6.5, acucarGL: 0 });
ok("IPA 473 ml a 6,5% = 169,8 kcal só do álcool", perto(ipa.kcal, 473 * 6.5 * 0.789 * 7 / 100, 0.01));
const zero = kcalPersonalizada({ ml: 350, teorPct: 0, acucarGL: 0 });
ok("cerveja sem álcool e sem açúcar informado = 0 (o rótulo manda)", zero.kcal === 0);
const somaExtra = soma({}, { p: { ml: 473, teorPct: 6.5, acucarGL: 0 }, qtd: 2 });
ok("soma da outra bebida entra no total", perto(somaExtra.kcal, ipa.kcal * 2) && somaExtra.doses === 2);
ok("qtd 0 na outra bebida não soma", soma({}, { p: { ml: 473, teorPct: 6.5, acucarGL: 0 }, qtd: 0 }).doses === 0);
ok("vírgula decimal: '6,5' = 6,5", parseNumero("6,5") === 6.5);
ok("ponto decimal: '6.5' = 6,5", parseNumero("6.5") === 6.5);
ok("volume 5 ml é inválido, 10 é válido", !mlValido(5) && mlValido(10));
ok("volume 2.500 ml é inválido", !mlValido(parseNumero("2.500")));
ok("teor 61% é inválido, 0% é válido", !teorValido(61) && teorValido(0));
ok("açúcar vazio vira 0 no componente; negativo é inválido", acucarValido(0) && !acucarValido(-1));
ok("campo vazio é inválido", !mlValido(parseNumero("")) && !teorValido(parseNumero("abc")));

bloco("6. A ESCALA DO NÚMERO");
ok("2.000 kcal de referência: 638 kcal = 32%", pctReferencia(638.19) === 32);
// 3,8 × 3,5 × 70 ÷ 200 = 4,655 kcal/min
ok("caminhada moderada, 70 kg: 4,655 kcal/min", perto(minutosCaminhada(4.655), 1, 0.001));
ok("638 kcal ≈ 137 min ≈ '2 horas e 15 minutos'", formataMinutos(minutosCaminhada(638.19)) === "2 horas e 15 minutos");
ok("lata (142 kcal) ≈ '30 minutos'", formataMinutos(minutosCaminhada(142.45)) === "30 minutos");
ok("número pequeno vira 'menos de 5 minutos'; zero é zero", formataMinutos(1) === "menos de 5 minutos" && formataMinutos(0) === "0 minutos" && formataMinutos(3) === "5 minutos");
ok("a faixa alta usa o número da tela (798 → ≈ 800)", volumeAlto(798) && !volumeAlto(797));
ok("carboidrato da cerveja no rótulo aproxima da TACO (350 ml, 5%, 33 g/L → 142,9)", perto(kcalPersonalizada({ ml: 350, teorPct: 5, acucarGL: 33 }).kcal, 142.9, 0.1));
ok("1 hora redonda", formataMinutos(60) === "1 hora");

bloco("7. ONDE APARECE");
ok("registro com até 8 artigos", ARTIGOS_COM_CALCULADORA_BEBIDAS.length > 0 && ARTIGOS_COM_CALCULADORA_BEBIDAS.length <= 8);
const slugs = new Set(blogPosts.map((p) => p.slug));
ok("todo artigo do registro existe", ARTIGOS_COM_CALCULADORA_BEBIDAS.every((s) => slugs.has(s)), ARTIGOS_COM_CALCULADORA_BEBIDAS.filter((s) => !slugs.has(s)).join(","));
ok("calorias-do-espumante saiu dos dispensados", !("calorias-do-espumante" in ARTIGOS_SEM_FERRAMENTA));
ok("canônica, nome e rota cadastrados", CANONICA.bebidas?.href === "/ferramentas/calculadora-calorias-bebidas" && NOME.bebidas.length > 0 && ROTA.bebidas === CANONICA.bebidas.href);

bloco("8. PÁGINA E COMPONENTE");
const tool = readFileSync("app/ferramentas/calculadora-calorias-bebidas/page.tsx", "utf8");
const comp = readFileSync("components/bebidas/CalculadoraBebidas.tsx", "utf8");
const titulo = /title: "([^"]+)"/.exec(tool)?.[1] ?? "";
ok("título com até 60 caracteres", titulo.length > 0 && titulo.length <= 60, `${titulo.length}`);
ok("um h1 só na página", (tool.match(/<h1/g) ?? []).length === 1 && !/<h1/.test(comp));
ok("sem prescrição de dieta nem quanto beber", !/(plano alimentar|card[aá]pio|sua dieta|beba no máximo|pode beber)/i.test(tool + comp));
ok("sem CREF/CONFEF/Educação Física", !/(CREF|CONFEF|Educação Física)/.test(tool + comp));
ok("resultado vem antes do pós-resultado", comp.indexOf("fmtKcal(r.kcal)") < comp.indexOf("<PosResultado"));
ok("pós-resultado com a palavra do Montinho (fechamento)", /<PosResultado[^>]*fechamento/.test(comp));
ok("campos numéricos com teclado decimal", (comp.match(/inputMode="decimal"/g) ?? []).length === 3);
ok("resultado anunciado para leitor de tela", /aria-live="polite" data-testid="resultado-bebidas"/.test(comp));
ok("FAQ cobre as perguntas da pesquisa (350 ml, cálculo, menos calorias)",
  /350 ml\?/.test(tool) && /Qual o cálculo/.test(tool) && /têm menos calorias\?/.test(tool));

ok("diz que não há nível seguro e avisa no consumo pesado", /não\s+existe nível seguro/.test(comp) && /DOSES_PESADO/.test(comp));
ok("nada chama 5 doses de noite comum", !/noite comum|fecha a garrafa/.test(tool + comp));
ok("a outra bebida fechada continua no total, e fora dele tem aviso", !/outraOk = mostrarOutra/.test(comp) && /ainda não entrou no total/.test(comp));
ok("singular certo", /bebida soma/.test(comp) && !/"bebidas"\} somam/.test(comp));
{
  const a = blogPosts.find((p) => p.slug === "alcool-e-emagrecimento")!;
  ok("o artigo de álcool não manda cortar comida para compensar", !/reduza 200|Reduzir 150|compensação/i.test(a.content));
  ok("a tabela do artigo bate com a ferramenta", /350ml\) \| 142 kcal/.test(a.content) && /\| 147 kcal/.test(a.content) && /\| 172 kcal/.test(a.content) && Math.round(bebida("caipirinha").kcal) === 147);
}

console.log(`\n${falhas === 0 ? "TUDO OK" : `${falhas} FALHA(S)`}\n`);
process.exit(falhas === 0 ? 0 : 1);
