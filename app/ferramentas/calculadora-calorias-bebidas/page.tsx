import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/blog";
import { aplicativoSchema } from "@/lib/ferramentas/schema";
import FAQ, { type ItemFAQ } from "@/components/ui/FAQ";
import Compartilhar from "@/components/share/Compartilhar";
import CalculadoraBebidas from "@/components/bebidas/CalculadoraBebidas";
import {
  BEBIDAS,
  DOSE_PADRAO_G,
  FONTES_BEBIDAS,
  FONTE_MS_ALCOOL,
  PESO_REFERENCIA,
  TACO,
  bebida,
  fmtKcal,
  formataMinutos,
  kcalPor100ml,
  minutosCaminhada,
} from "@/lib/bebidas";

/**
 * A página da Calculadora de Calorias de Bebidas.
 *
 * Pesquisa de 09/12/2026 (SerpApi, celular, São Paulo): o autocompletar de
 * "calorias bebidas alcoólicas" pede tabela, ranking e comparativo; o "As
 * pessoas também perguntam" traz a cerveja de 350 ml, o cálculo e quais
 * têm menos calorias. As primeiras posições são páginas estrangeiras, de
 * vinícola ou de quantidade de bebida para festa — por isso a página abre
 * com a soma e logo depois mostra a tabela.
 *
 * Os números saem de lib/bebidas.ts: a tabela, o FAQ e a calculadora usam
 * a mesma fonte, e não há como um contradizer o outro.
 */

const CAMINHO = "/ferramentas/calculadora-calorias-bebidas";

export const metadata: Metadata = {
  title: "Calorias de Bebidas Alcoólicas: Calculadora e Tabela",
  description:
    "Some cerveja, vinho, espumante, destilados e drinks e veja as calorias da noite. Tabela por dose, quantas calorias tem a lata de 350 ml e qual bebida tem menos.",
  alternates: { canonical: `${SITE_URL}${CAMINHO}` },
  openGraph: {
    title: "Calculadora de Calorias de Bebidas | Montinho Personal Trainer",
    description: "Some latas, taças, doses e drinks e veja o total de calorias, com a conta de cada bebida.",
    url: `${SITE_URL}${CAMINHO}`,
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
};

const appSchema = aplicativoSchema({
  nome: "Calculadora de Calorias de Bebidas",
  descricao:
    "Soma as calorias e o álcool de cerveja, chope, vinho, espumante, destilados e drinks, por dose, com os valores da TACO e a conta da Anvisa (7 kcal por grama de álcool, 4 por grama de açúcar).",
  caminho: CAMINHO,
  categoria: "HealthApplication",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Ferramentas", item: `${SITE_URL}/ferramentas` },
    { "@type": "ListItem", position: 3, name: "Calculadora de Calorias de Bebidas", item: `${SITE_URL}${CAMINHO}` },
  ],
};

const k = (n: number) => Math.round(n).toLocaleString("pt-BR");
const fmt = (n: number, d = 1) => n.toLocaleString("pt-BR", { maximumFractionDigits: d });

const LATA = bebida("cerveja-lata");
const LONG = bebida("cerveja-long-neck");
const B600 = bebida("cerveja-600");
const CHOPE = bebida("chope");
const BRUT = bebida("espumante-brut");
const DEMI = bebida("espumante-demi-sec");
const VINHO = bebida("vinho-taca");
const VINHO_GARRAFA = bebida("vinho-garrafa");
const DESTILADO = bebida("destilado");
const CACHACA = bebida("cachaca");
const GT = bebida("gim-tonica");
const CAIPI = bebida("caipirinha");

const RANKING = [...BEBIDAS].sort((a, b) => a.kcal - b.kcal);
const EX_BRUT_100 = kcalPor100ml(12, 10);

const faq: ItemFAQ[] = [
  {
    question: "Quantas calorias tem 1 cerveja de 350 ml?",
    answer: `Cerca de ${k(LATA.kcal)} kcal na lata de 350 ml de cerveja pilsen, pela Tabela Brasileira de Composição de Alimentos (TACO), que dá ${fmt(TACO.cervejaPilsen)} kcal por 100 g, contados aqui como 100 ml. A long neck de 355 ml tem cerca de ${k(LONG.kcal)} kcal e a garrafa de 600 ml, cerca de ${k(B600.kcal)}.`,
  },
  {
    question: "Qual o cálculo para saber as calorias de uma bebida alcoólica?",
    answer: `Multiplique o teor alcoólico (%) por 0,789 e por 7, e some o carboidrato (açúcar incluído) em gramas por litro dividido por 10 e multiplicado por 4: dá as calorias em 100 ml. O álcool tem 7 kcal por grama e o açúcar 4, pela Anvisa, e cada ml de álcool pesa 0,789 g. Um espumante brut de 12% com 10 g de açúcar por litro tem ${k(EX_BRUT_100)} kcal em 100 ml.`,
  },
  {
    question: "Quais bebidas alcoólicas têm menos calorias?",
    answer: `Por dose, a taça de 150 ml de espumante brut (cerca de ${k(BRUT.kcal)} kcal), a dose de 50 ml de cachaça (${k(CACHACA.kcal)}), a taça de vinho seco (${k(VINHO.kcal)}) e a dose de 50 ml de destilado puro (${k(DESTILADO.kcal)}) ficam perto umas das outras. O chope de 300 ml tem cerca de ${k(CHOPE.kcal)}. O que mais sobe a conta é o número de doses e o que vai junto: refrigerante, tônica e açúcar.`,
  },
  {
    question: "Quantas calorias tem uma taça de vinho?",
    answer: `Cerca de ${k(VINHO.kcal)} kcal numa taça de 150 ml de vinho seco de 13%, e cerca de ${k(VINHO_GARRAFA.kcal)} na garrafa de 750 ml. Quase tudo vem do álcool, então um vinho de 14% tem mais que um de 12%.`,
  },
  {
    question: "Quantas calorias tem uma caipirinha?",
    answer: `Cerca de ${k(CAIPI.kcal)} kcal numa caipirinha com 50 ml de cachaça e 10 g de açúcar (duas colheres de chá): ${k(CACHACA.kcal)} da cachaça e ${k((10 * TACO.acucar) / 100)} do açúcar, pela TACO. Cada colher de chá a mais soma cerca de ${k((5 * TACO.acucar) / 100)} kcal.`,
  },
  {
    question: "Quantas calorias tem um gim-tônica?",
    answer: `Cerca de ${k(GT.kcal)} kcal com 50 ml de gim de 40% e 200 ml de água tônica: ${k(DESTILADO.kcal)} do gim e ${k((200 * TACO.aguaTonica) / 100)} da tônica. Com tônica zero, sobra praticamente só o gim.`,
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

const h = { fontFamily: "var(--font-titulo), Georgia, serif" } as const;
const ln = "underline underline-offset-4 decoration-1 decoration-white/30 hover:text-white transition-colors";
const th = "text-left text-gray-400 font-medium py-2.5 pr-4";

export default function CalculadoraBebidasPage() {
  const noite = LATA.kcal * 3 + BRUT.kcal * 2;
  const noiteAlcool = LATA.alcoolG * 3 + BRUT.alcoolG * 2;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="py-14 bg-black border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-5" style={{ color: "#BA9E50" }}>Gratuita · sem cadastro</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5" style={h}>
            Calculadora de Calorias de Bebidas
          </h1>
          <Compartilhar contexto="tool" titulo="Calculadora de Calorias de Bebidas" caminho={CAMINHO} local="tool_top" ferramenta="bebidas" aparencia="discreto" className="mb-5" />
          <p className="text-gray-300 text-lg leading-relaxed">
            Some as latas, taças, doses e drinks da noite e veja o total de calorias — com a conta de cada bebida.
          </p>
        </div>
      </section>

      <section className="py-10 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalculadoraBebidas placement="calculadora-calorias-bebidas" />
        </div>
      </section>

      <section className="py-16 border-t border-white/10" style={{ background: "#0d0d0d" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Tabela de calorias das bebidas alcoólicas</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Da dose com menos calorias para a com mais. Cerveja, chope e cachaça vêm da Tabela Brasileira de Composição de
              Alimentos (TACO); vinho, espumante e destilados, da conta da Anvisa com o teor alcoólico indicado.
            </p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border-collapse">
                <caption className="sr-only">Calorias por dose de bebidas alcoólicas, em ordem crescente</caption>
                <thead>
                  <tr className="border-b border-white/20">
                    <th scope="col" className={th}>Bebida</th>
                    <th scope="col" className={th}>Dose</th>
                    <th scope="col" className="text-left text-gray-400 font-medium py-2.5">Calorias</th>
                  </tr>
                </thead>
                <tbody>
                  {RANKING.map((b) => (
                    <tr key={b.id} className="border-b border-white/10">
                      <td className="text-gray-300 py-2.5 pr-4">{b.nome}</td>
                      <td className="text-gray-300 py-2.5 pr-4">{b.dose}</td>
                      <td className="text-white py-2.5 font-medium tabular-nums whitespace-nowrap">≈ {k(b.kcal)} kcal</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Espumante brut de 12% com 10 g de açúcar por litro; demi-sec de 12% com 40 g; vinho seco de 13%; destilado de 40%.
              Cerveja e chope com 5%; cachaça com 40% na conta das gramas de álcool. A caipirinha é uma receita leve, com 10 g de açúcar: some
              cerca de {k((5 * TACO.acucar) / 100)} kcal por colher de chá a mais. Rótulo diferente, número diferente: para isso existe a linha
              &quot;outra bebida&quot; da calculadora.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Quantas calorias tem uma cerveja de 350 ml?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Cerca de <strong className="text-white">{k(LATA.kcal)} kcal</strong> na lata de cerveja pilsen. A TACO dá{" "}
              {fmt(TACO.cervejaPilsen)} kcal por 100 g, que contamos como 100 ml, e o resto é multiplicação: long neck de 355 ml, cerca de {k(LONG.kcal)} kcal;
              garrafa de 600 ml, cerca de {k(B600.kcal)}; chope de 300 ml, cerca de {k(CHOPE.kcal)}.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Três latas e duas taças de espumante brut somam cerca de{" "}
              <strong className="text-white">{fmtKcal(noite)} kcal</strong>, o gasto de cerca de {formataMinutos(minutosCaminhada(noite))} de
              caminhada moderada para uma pessoa de {PESO_REFERENCIA} kg. São também cerca de {k(noiteAlcool)} g de álcool,{" "}
              {k(noiteAlcool / DOSE_PADRAO_G)} doses-padrão, o que o{" "}
              <a href={FONTE_MS_ALCOOL.url} target="_blank" rel="noopener noreferrer" className={ln}>Ministério da Saúde</a> já
              classifica como consumo pesado numa ocasião. Para saber mais, veja{" "}
              <Link href="/blog/cerveja-engorda" className={ln}>cerveja engorda?</Link>
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Quais bebidas alcoólicas têm menos calorias?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Por dose, as mais leves ficam perto das 100 kcal: taça de espumante brut (cerca de {k(BRUT.kcal)}), dose de cachaça
              ({k(CACHACA.kcal)}), taça de vinho seco ({k(VINHO.kcal)}) e dose de gim, vodca ou uísque puro ({k(DESTILADO.kcal)}).
              O chope de 300 ml ({k(CHOPE.kcal)}) também entra nessa faixa.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Duas coisas sobem a conta mais do que a escolha da bebida: o número de doses e o que vai junto. A tônica leva o gim
              de {k(DESTILADO.kcal)} para {k(GT.kcal)} kcal; o açúcar leva a cachaça de {k(CACHACA.kcal)} para {k(CAIPI.kcal)}; o
              demi-sec tem cerca de {k(DEMI.kcal - BRUT.kcal)} kcal a mais por taça que o brut.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Qual o cálculo para saber as calorias de uma bebida?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Cada grama de álcool tem <strong className="text-white">7 kcal</strong> e cada grama de açúcar, <strong className="text-white">4 kcal</strong>{" "}
              (fatores da Anvisa para rótulos). Um mililitro de álcool pesa 0,789 g. Então, em 100 ml:
            </p>
            <div className="border border-white/15 p-4 mb-4 text-gray-300 text-sm">
              <p className="text-white">kcal = teor alcoólico (%) × 0,789 × 7 + carboidrato (g por litro) ÷ 10 × 4</p>
              <p className="mt-2">Espumante brut de 12% com 10 g/L: 12 × 0,789 × 7 + 1 × 4 = <span className="text-white">≈ {k(EX_BRUT_100)} kcal em 100 ml</span></p>
            </div>
            <p className="text-gray-300 leading-relaxed">
              O teor alcoólico está no rótulo, como &quot;% vol&quot;. É por isso que o álcool, e não o açúcar, decide quase todo o
              número: no brut do exemplo, {k(12 * 0.789 * 7)} das {k(EX_BRUT_100)} kcal vêm do álcool. Os detalhes do espumante por
              tipo estão em <Link href="/blog/calorias-do-espumante" className={ln}>calorias do espumante</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Bebida alcoólica engorda?</h2>
            <p className="text-gray-300 leading-relaxed">
              As calorias da bebida entram na conta do dia como as de qualquer outra coisa, e uma noite de festa não desfaz meses
              de treino. O que costuma pesar é a soma com os petiscos, o sono pior e o treino que não acontece no dia seguinte. O
              efeito do álcool no emagrecimento está em{" "}
              <Link href="/blog/alcool-e-emagrecimento" className={ln}>álcool e emagrecimento</Link>, o do vinho em{" "}
              <Link href="/blog/vinho-engorda" className={ln}>vinho engorda?</Link>, e o dia seguinte em{" "}
              <Link href="/blog/treinar-de-ressaca" className={ln}>treinar de ressaca</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Não se compare</h2>
            <p className="text-gray-300 leading-relaxed">
              Tem quem brinda com uma taça e quem brinda com água, e ninguém precisa beber igual ao outro. Cada um tem a
              própria genética, rotina e história, com altos e baixos. O que conta é encontrar um jeito de treinar que dê para
              seguir pelo resto da vida, com a festa sendo exceção e a rotina voltando no dia seguinte.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mt-4">
              Revisado em 30 de dezembro de 2026 por <Link href="/minha-historia" className={ln}>Montinho</Link>, personal
              trainer em Alphaville. Estimativas de valor energético, não orientação médica nem nutricional.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-5" style={h}>Perguntas frequentes</h2>
            <FAQ itens={faq} placement="ferramenta-bebidas" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-3" style={h}>Referências</h3>
            <ul className="space-y-2 text-sm text-gray-400 leading-relaxed">
              {FONTES_BEBIDAS.map((f) => (
                <li key={f.rotulo}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className={ln}>{f.rotulo}</a> — {f.resumo}
                </li>
              ))}
              <li>
                Instrução Normativa MAPA nº 14/2018 — classes de açúcar do espumante (nature, extra-brut, brut, sec, demi-sec e doce).
              </li>
              <li>
                <a href="https://pacompendium.com/walking/" target="_blank" rel="noopener noreferrer" className={ln}>Compêndio de Atividades Físicas (2024)</a> — caminhada moderada de 4,5 a 5,5 km/h, 3,8 METs, usada na equivalência.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-3" style={h}>Leia também</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/blog/calorias-do-espumante" className={ln}>Calorias do espumante e das bebidas de fim de ano</Link></li>
              <li><Link href="/blog/como-manter-dieta-festas-fim-de-ano" className={ln}>Como passar pelas festas de fim de ano sem largar tudo</Link></li>
              <li><Link href="/ferramentas/calculadora-deficit-calorico" className={ln}>Calculadora de Déficit Calórico</Link></li>
              <li><Link href="/alimentos" className={ln}>Tabela de alimentos: calorias e macros</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
