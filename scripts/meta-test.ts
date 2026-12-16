import { readFileSync } from "fs";
import { marked } from "marked";
import { splitAtPrimeiraSecao } from "../lib/cta/placement";
/**
 * O motor da Calculadora de Meta de Peso por Data.
 *   npx tsx scripts/meta-test.ts
 */
import {
  ARTIGOS_COM_CALCULADORA_META, PERDA_MAX_FRACAO, SEMANAS_MAX, SEMANAS_MIN, TAXA_MAX, TAXA_MIN,
  abaixoDaRegraFixa, avalia, calcula, fimDoAno, formataFaixaKg, formataKg, formataSemanas, paraISO, parseData,
  pesoValido, semanasAte, semanasPara, semanasValidas, tabelaPorPeso, tabelaPorPrazo,
} from "../lib/meta";
import { ARTIGOS_COM_CALCULADORA_DEFICIT } from "../lib/calorias";
import { ARTIGOS_COM_CALCULADORA_TDEE } from "../lib/tdee";
import { CANONICA } from "../lib/ferramentas/canonica";
import { NOME, ROTA } from "../lib/ferramentas/pos-resultado";
import { blogPosts } from "../lib/blog";

let falhas = 0;
const ok = (n: string, c: boolean, d = "") => { if (!c) { falhas++; console.log(`  FALHOU  ${n} ${d}`); } else console.log(`  ok      ${n}`); };
const bloco = (t: string) => console.log("\n" + "=".repeat(64) + "\n" + t + "\n" + "=".repeat(64));
const perto = (a: number, b: number, t = 0.01) => Math.abs(a - b) <= t;

bloco("1. A FAIXA E A CONTA");
ok("a faixa é de 0,5% a 1% do peso por semana", TAXA_MIN === 0.005 && TAXA_MAX === 0.01);
const r = calcula(90, 12);
ok("12 semanas, 90 kg: 5,2 a 10,2 kg", perto(r.perda.min, 5.2, 0.1) && perto(r.perda.max, 10.2, 0.1), formataFaixaKg(r.perda));
/*
 * Aplicar semana a semana, e não multiplicar pelo peso inicial: como o peso
 * cai, a soma linear superestima. Esta linha é a que pega a regressão.
 */
ok("a taxa é composta, não linear", r.perda.max < 90 * TAXA_MAX * 12, `${r.perda.max} vs ${90 * TAXA_MAX * 12}`);
ok("perda maior deixa peso menor", r.pesoFinal.min < r.pesoFinal.max && perto(r.pesoFinal.min, 90 - r.perda.max));
ok("o percentual bate com os quilos", perto(r.perdaPct.max, (r.perda.max / 90) * 100, 0.001));
ok("por semana é a perda dividida pelo prazo", perto(r.porSemana.max, r.perda.max / 12, 0.0001));
ok("o déficit cresce com a perda", r.deficitDiario.max > r.deficitDiario.min && r.deficitDiario.min > 0);
ok("mais tempo, mais perda", calcula(90, 24).perda.max > calcula(90, 12).perda.max);
ok("mais peso, mais perda possível", calcula(120, 12).perda.max > calcula(60, 12).perda.max);
ok("ninguém perde mais que o próprio peso", calcula(90, SEMANAS_MAX).perda.max < 90);
ok("a tela avisa quando a projeção foi cortada", /noTeto/.test(readFileSync("components/meta/CalculadoraMeta.tsx", "utf8")));

bloco("2. CONCORDÂNCIA COM O ARTIGO");
/*
 * O artigo publica "0,5 a 1 kg por semana", "déficit de 350 a 750 kcal
 * diários" e "5 a 8 kg em 10 a 12 semanas". A calculadora tem de caber
 * nisso, senão o site se contradiz na mesma página.
 */
{
  const a = calcula(70, 11);
  ok("70 kg em 11 semanas cabe nos '5 a 8 kg' do artigo", a.perda.min <= 8 && a.perda.max >= 5, formataFaixaKg(a.perda));
  ok("o déficit de 70 kg cabe nos '350 a 750 kcal' do artigo",
    a.deficitDiario.min >= 300 && a.deficitDiario.max <= 800,
    `${Math.round(a.deficitDiario.min)}-${Math.round(a.deficitDiario.max)}`);
  const b = calcula(90, 11);
  ok("90 kg em 11 semanas também cabe", b.perda.min <= 8 && b.perda.max >= 5, formataFaixaKg(b.perda));
  ok("a ponta alta de 70 a 100 kg fica entre 0,5 e 1 kg por semana",
    [70, 80, 90, 100].every((p) => { const x = calcula(p, 12).porSemana.max; return x >= 0.45 && x <= 1.05; }));
}

bloco("3. O VEREDITO DA META");
ok("meta dentro da faixa cabe", avalia(r, 5) === "cabe");
ok("a ponta exata da faixa cabe", avalia(r, r.perda.max) === "cabe");
ok("um pouco acima fica apertado", avalia(r, r.perda.max * 1.2) === "apertado");
ok("muito acima não cabe", avalia(r, r.perda.max * 2) === "nao-cabe");
ok("o limite do apertado é uma vez e meia", avalia(r, r.perda.max * 1.5) === "apertado" && avalia(r, r.perda.max * 1.51) === "nao-cabe");
ok("semanasPara devolve prazo maior para meta maior", semanasPara(90, 15)! > semanasPara(90, 5)!);
ok("semanasPara é coerente com a faixa", calcula(90, semanasPara(90, 10)!).perda.max >= 10);
/* Meta grande demais não recebe um prazo de três anos com cara de resposta. */
ok("meta impossível devolve null em vez de prazo absurdo", semanasPara(90, 80) === null);

bloco("3b. O TETO QUE A AUDITORIA EXIGIU");
/*
 * O caso que a conta sozinha não recusava: 35 kg em prazo longo projetava
 * perder 22,7 kg e terminar com 12,3. Taxa percentual composta come
 * qualquer peso se o prazo for grande o bastante.
 */
ok("o horizonte máximo é de um ano", SEMANAS_MAX === 52);
ok("a projeção nunca passa de 25% do peso", PERDA_MAX_FRACAO === 0.25
  && [35, 60, 90, 300].every((p) => calcula(p, SEMANAS_MAX).perda.max <= p * PERDA_MAX_FRACAO + 0.001));
ok("35 kg num ano não projeta corpo impossível", calcula(35, SEMANAS_MAX).pesoFinal.min >= 35 * 0.75);
ok("300 kg num ano também respeita o teto", calcula(300, SEMANAS_MAX).pesoFinal.min >= 225);
ok("quando corta, a tela é avisada", calcula(35, SEMANAS_MAX).noTeto === true);
ok("prazo curto não bate no teto", calcula(90, 12).noTeto === false);
/* O teto corta a ponta alta primeiro; a baixa só encosta nele em prazo ainda maior. */
{
  const x = calcula(35, SEMANAS_MAX);
  ok("no teto, a ponta alta para exatamente em 25% do peso", perto(x.perda.max, 35 * PERDA_MAX_FRACAO, 0.001), formataKg(x.perda.max));
  ok("a ponta baixa continua abaixo do teto", x.perda.min <= x.perda.max);
}

bloco("3c. A REGRA FIXA QUE CIRCULA POR AÍ");
/* "0,5 a 1 kg por semana" é média para quem pesa mais; em peso baixo a
   faixa percentual fica abaixo, e a tela precisa explicar. */
ok("50 kg fica abaixo da regra fixa e é sinalizado", abaixoDaRegraFixa(calcula(50, 12)));
ok("90 kg não é sinalizado", !abaixoDaRegraFixa(calcula(90, 12)));
ok("a faixa de 60 a 150 kg se sobrepõe à regra fixa",
  [60, 70, 80, 90, 100, 120, 150].every((p) => {
    const x = calcula(p, 12).porSemana;
    return x.max >= 0.5 && x.min <= 1.0;
  }));

bloco("4. DATAS E LIMITES");
{
  const hoje = new Date(2026, 8, 22);
  ok("fim do ano é 31 de dezembro", paraISO(fimDoAno(hoje)) === "2026-12-31");
  ok("22/09 a 31/12 dá 14 semanas", semanasAte(hoje, fimDoAno(hoje)) === 14);
  ok("data no passado dá semanas negativas", semanasAte(hoje, new Date(2026, 0, 1)) < 0);
  ok("parseData não desloca por fuso", paraISO(parseData("2026-12-31")!) === "2026-12-31");
  ok("parseData recusa lixo", parseData("31/12/2026") === null && parseData("") === null);
}
ok("prazo curto demais é recusado", !semanasValidas(SEMANAS_MIN - 1) && semanasValidas(SEMANAS_MIN));
ok("prazo longo demais é recusado", !semanasValidas(SEMANAS_MAX + 1) && semanasValidas(SEMANAS_MAX));
ok("dois anos deixou de ser aceito", !semanasValidas(104));
ok("peso fora da faixa é recusado", !pesoValido(20) && !pesoValido(400) && pesoValido(90));

bloco("5. FORMATAÇÃO E TABELAS");
ok("faixa com uma casa dos dois lados", formataFaixaKg({ min: 6, max: 7.5 }) === "6,0 a 7,5 kg");
ok("kg com uma casa", formataKg(5.24) === "5,2 kg");
ok("semana no singular", formataSemanas(1) === "1 semana" && formataSemanas(12) === "12 semanas");
ok("tabela por prazo cresce", tabelaPorPrazo(90).every((l, i, a) => i === 0 || l.perda.max > a[i - 1].perda.max));
ok("tabela por peso cresce", tabelaPorPeso(12).every((l, i, a) => i === 0 || l.perda.max > a[i - 1].perda.max));

bloco("6. REGISTROS E PÁGINA");
const slugs = new Set(blogPosts.map((p) => p.slug));
ok("todo artigo do registro existe", ARTIGOS_COM_CALCULADORA_META.every((s) => slugs.has(s)), ARTIGOS_COM_CALCULADORA_META.filter((s) => !slugs.has(s)).join(", "));
ok("o teto de oito é respeitado", ARTIGOS_COM_CALCULADORA_META.length <= 8);
const outros = new Set([...ARTIGOS_COM_CALCULADORA_DEFICIT, ...ARTIGOS_COM_CALCULADORA_TDEE]);
ok("nenhum artigo daqui pertence ao déficit ou ao TDEE", ARTIGOS_COM_CALCULADORA_META.every((s) => !outros.has(s)), ARTIGOS_COM_CALCULADORA_META.filter((s) => outros.has(s)).join(", "));
ok("o artigo que é dono da pergunta está no registro", ARTIGOS_COM_CALCULADORA_META.includes("quantos-quilos-perder-ate-fim-do-ano"));
for (const s of ARTIGOS_COM_CALCULADORA_META) {
  const p = blogPosts.find((x) => x.slug === s)!;
  ok(`${s}: o corte editorial existe`, splitAtPrimeiraSecao(marked(p.content) as string) !== null);
}
ok("canônica e pós-resultado", CANONICA.meta?.href === ROTA.meta && NOME.meta === "Calculadora de Meta de Peso");
const blog = readFileSync("app/blog/[slug]/page.tsx", "utf8");
ok("o blog embute pelo registro", /ARTIGOS_COM_CALCULADORA_META\.includes\(post\.slug\)/.test(blog) && /<CalculadoraMeta placement=\{post\.slug\} \/>/.test(blog));
ok("hub e sitemap", /meta-de-peso/.test(readFileSync("lib/ferramentas/catalogo.ts", "utf8")) && /meta-de-peso/.test(readFileSync("app/sitemap.ts", "utf8")));
const comp = readFileSync("components/meta/CalculadoraMeta.tsx", "utf8");
ok("sem chamada de rede", !/fetch\(|sendBeacon/.test(comp));
ok("CTA centralizado", /<PosResultado[\s\S]*ferramenta="meta"/.test(comp));
ok("o CTA muda com o veredito", /categoria=\{veredito \?\? "padrao"\}/.test(comp));
ok("aria-live", /aria-live="polite"/.test(comp));
ok("o evento leva o veredito, nunca o peso", /verdict: veredito \?\? "sem_meta"/.test(comp) && !/trackEvent\([^)]*peso/.test(comp));
/* A data vem do cliente: no HTML estático, "hoje" seria a data do build. */
ok("a data de hoje é calculada no cliente", /useEffect\([\s\S]{0,400}new Date\(\)/.test(comp));
ok("a data padrão já vem preenchida (fim do ano, ou 12 semanas quando o ano acaba em menos de 2)", /paraISO\(dataPadrao\(d\)\)/.test(comp));
const tool = readFileSync("app/ferramentas/meta-de-peso/page.tsx", "utf8");
ok("um H1", (tool.match(/<h1[\s>]/g) ?? []).length === 1);
ok("duas tabelas em HTML", (tool.match(/<table/g) ?? []).length >= 2);
ok("manda para o déficit, que é o passo seguinte", /calculadora-deficit-calorico/.test(tool) && /calculadora-deficit-calorico/.test(comp));
ok("diz que a projeção não é promessa", /projeção, não uma promessa/i.test(readFileSync("lib/meta.ts", "utf8")) && /NOTA_ESTIMATIVA/.test(tool + comp));

console.log("\nAuditoria de 16/12/2026");
{
  const M = require("../lib/meta") as typeof import("../lib/meta");
  ok("meta acima de 25% não ganha prazo ('caberia em 51 semanas')", M.semanasPara(100, 40) === null && M.semanasPara(100, 59) === null);
  let consistente = true;
  for (const p of [35, 60, 80, 100, 150, 300]) for (let m = 0.5; m <= p * 0.25; m += 0.5) { const s = M.semanasPara(p, m); if (s !== null && (s > M.SEMANAS_MAX || M.calcula(p, s).noTeto && M.calcula(p, s).perda.max < m)) consistente = false; }
  ok("prazo sugerido sempre dentro de 52 semanas e da conta", consistente);
  ok("meta válida: de 0,5 kg a 25% do peso", !M.metaValida(0.04, 80) && M.metaValida(0.5, 80) && M.metaValida(20, 80) && !M.metaValida(21, 80));
  const h = new Date(2026, 11, 20);
  ok("20/12: data padrão 12 semanas à frente (o fim do ano está a 11 dias)", M.semanasAte(h, M.dataPadrao(h)) === 12);
  ok("10/12: data padrão no fim do ano", M.dataPadrao(new Date(2026, 11, 10)).getMonth() === 11 && M.dataPadrao(new Date(2026, 11, 10)).getDate() === 31);
  ok("14 dias = 2 semanas (sem perder dia no horário de verão)", M.semanasAte(new Date(2026, 2, 1), new Date(2026, 2, 15)) === 2);
  ok("texto do limite é 'mais de um ano' (52 semanas)", /Mais de um ano/.test(comp) && !/Mais de dois anos/.test(comp));
  ok("no teto, some o cartão 'por semana' (média do número cortado)", /\{!resultado\.noTeto && <div className="border border-white\/15 p-5">/.test(comp));
  ok("peso final baixo ganha aviso de IMC 18,5 (40 kg com meta de 20 não passa em silêncio)", /PESO_FINAL_ALERTA = 55/.test(comp) && /data-testid="aviso-peso-baixo"/.test(comp));
  ok("sem 'Os 1,0 kg cabem' e sem 'sem pagar em músculo'", !/Os \{formataKg\(meta\)\}/.test(comp) && !/sem\s+pagar em músculo/.test(comp));
  ok("data passada tem mensagem própria", /Essa data já passou/.test(comp));
  const pag = readFileSync("app/ferramentas/meta-de-peso/page.tsx", "utf8");
  ok("texto sem 'dezembro/outubro/setembro' que envelhece e sem conta falsa de 2% abandonado", !/descobrir em dezembro|em setembro|outubro e o réveillon|entrega mais que um de/.test(pag));
  ok("1,8 kg com teto de 1,79 na tela ('vai até 1,8') cabe", M.avalia(M.calcula(90, 2), 1.8) === "cabe");
  ok("nota da regra fixa não aparece quando o número foi cortado no teto", /abaixoDaRegraFixa\(resultado\) && !resultado\.noTeto/.test(comp));
  ok("pós-resultado sem 'descobrir em dezembro'", !/descobrir em dezembro/.test(readFileSync("lib/ferramentas/pos-resultado.ts", "utf8")));
  ok("aria-live só no resumo", /data-testid="resumo-meta"/.test(comp) && !/<div aria-live="polite">/.test(comp));
}

console.log(`\n${falhas === 0 ? "TUDO OK" : `${falhas} FALHA(S)`}\n`);
process.exit(falhas === 0 ? 0 : 1);
