import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/blog";
import { aplicativoSchema } from "@/lib/ferramentas/schema";
import { NIVEIS, REFERENCIA_TMB } from "@/lib/tdee";
import CalculadoraTDEE from "@/components/tdee/CalculadoraTDEE";
import Trilha from "@/components/ferramentas/Trilha";
import Compartilhar from "@/components/share/Compartilhar";
import YoutubeShortEmbed from "@/components/ui/YoutubeShortEmbed";
import VideoMedido from "@/components/blog/VideoMedido";
import { VIDEO_TDEE_ID, VIDEO_TDEE_SLUG, VIDEO_TDEE_TITULO } from "@/lib/video/tdee";
import VideoCaminho from "@/components/video/VideoCaminho";

/**
 * Calculadora de TMB e TDEE — página própria.
 *
 * O padrão das ferramentas do site: H1 + parágrafo indexável, a calculadora
 * cedo (quem chegou buscando "quantas calorias gasto por dia" quer calcular,
 * não ler 4 mil palavras), e o conteúdo editorial enxuto embaixo, para quem
 * quer entender. Canonical para si mesma, BreadcrumbList, o FAQPage do FAQ visível e nada de schema
 * inventado. O slug segue o padrão dos irmãos (calculadora-*).
 */
export const metadata: Metadata = {
  title: "Calculadora TMB e TDEE: Gasto Calórico Diário (Grátis)",
  description:
    "Estime sua taxa metabólica basal e seu gasto calórico diário pelo peso, altura, idade e nível de atividade, com a equação de Mifflin-St Jeor. Sem cadastro.",
  alternates: { canonical: `${SITE_URL}/ferramentas/calculadora-tmb-tdee` },
  openGraph: {
    title: "Calculadora de TMB e TDEE — quantas calorias você gasta por dia?",
    description:
      "Estime seu metabolismo em repouso e seu gasto diário total, veja a conta aberta e siga direto para o déficit ou os macros. Gratuita, sem cadastro.",
    url: `${SITE_URL}/ferramentas/calculadora-tmb-tdee`,
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
};

const appSchema = aplicativoSchema({
  nome: "Calculadora de TMB e TDEE",
  descricao:
    "Calcula a taxa metabólica basal e o gasto calórico diário total a partir de peso, altura, idade e nível de atividade.",
  caminho: "/ferramentas/calculadora-tmb-tdee",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Ferramentas", item: `${SITE_URL}/ferramentas` },
    { "@type": "ListItem", position: 3, name: "Calculadora de TMB e TDEE", item: `${SITE_URL}/ferramentas/calculadora-tmb-tdee` },
  ],
};

const PERGUNTAS: { q: string; a: string }[] = [
  {
    q: "Qual a diferença entre TMB e TDEE?",
    a: "TMB é o que o corpo gasta em repouso, só para manter as funções vitais. TDEE é o gasto do dia inteiro: a TMB multiplicada pelo nível de atividade, incluindo trabalho, deslocamento e treino.",
  },
  {
    q: "A calculadora de TMB é diferente para mulher?",
    a: "A equação de Mifflin-St Jeor muda uma constante: +5 para homens e −161 para mulheres. Por isso a calculadora pede o sexo. O resto da conta (peso, altura e idade) é igual.",
  },
  {
    q: "Dá para calcular a TMB com percentual de gordura?",
    a: "Dá, pela equação de Katch-McArdle: TMB = 370 + 21,6 × massa magra em kg. Ela usa a massa magra em vez de peso, altura e sexo, e só vale a pena se o percentual de gordura for medido com confiança. Esta calculadora usa Mifflin-St Jeor, que não exige esse dado.",
  },
  {
    q: "Quem faz musculação deve escolher qual nível de atividade?",
    a: "O nível depende do dia inteiro, não só do treino. Quem treina uma hora e trabalha sentado o resto do dia costuma ficar entre levemente e moderadamente ativo. Na dúvida entre dois níveis, comece pelo menor e ajuste pelo que acontece com o peso nas semanas seguintes.",
  },
  {
    q: "Como usar o TDEE para o déficit calórico?",
    a: "O TDEE é o ponto de partida: comer abaixo dele gera déficit. A Calculadora de Déficit Calórico transforma o gasto numa meta diária com o tamanho de corte que você escolher.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PERGUNTAS.map((p) => ({
    "@type": "Question",
    name: p.q,
    acceptedAnswer: { "@type": "Answer", text: p.a },
  })),
};

const h = { fontFamily: "var(--font-titulo), Georgia, serif" } as const;
const ln = "underline underline-offset-4 decoration-1 decoration-white/30 hover:text-white transition-colors";

export default function CalculadoraTmbTdeePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="py-14 bg-black border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-5" style={{ color: "#BA9E50" }}>
            Gratuita · sem cadastro
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5" style={h}>
            Calculadora de TMB e TDEE
          </h1>
          <Compartilhar
            contexto="tool"
            titulo="Calculadora de TMB e TDEE"
            caminho="/ferramentas/calculadora-tmb-tdee"
            local="tool_top"
            ferramenta="calculadora_tdee"
            aparencia="discreto"
            className="mb-5"
          />
          <p className="text-gray-300 text-lg leading-relaxed">
            Informe peso, altura, idade e nível de atividade para estimar sua
            taxa metabólica basal e seu gasto energético diário — quantas
            calorias seu corpo utiliza em repouso e ao longo do dia.
          </p>
          {VIDEO_TDEE_ID && (
            <a href="#como-usar" className="inline-flex items-center gap-2 mt-4 min-h-[44px] text-sm text-[#BA9E50] underline underline-offset-4 hover:text-white">
              <span aria-hidden="true">▶</span> Ver como usar (vídeo de 1 min)
            </a>
          )}
        </div>
      </section>

      <Trilha atual="/ferramentas/calculadora-tmb-tdee" />

      <section className="py-10 bg-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalculadoraTDEE placement="pagina-ferramenta" />
        </div>
      </section>

      <section className="py-16 border-t border-white/10" style={{ background: "#0d0d0d" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>
              O que é TMB (taxa metabólica basal)?
            </h2>
            <p className="text-gray-300 leading-relaxed">
              É uma estimativa da energia que seu organismo utilizaria em
              repouso completo, só para manter as funções vitais — coração
              batendo, pulmões respirando, temperatura estável, cérebro
              funcionando. Mesmo sem sair da cama, esse trabalho consome a
              maior parte das calorias do dia da maioria das pessoas.
              Tecnicamente existe uma pequena diferença entre taxa metabólica
              basal e taxa de repouso, mas as calculadoras usam TMB como o
              termo mais conhecido para essa estimativa.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>
              O que é TDEE (gasto energético diário total)?
            </h2>
            <p className="text-gray-300 leading-relaxed">
              É a estimativa do que você gasta no dia <em>inteiro</em>: o
              repouso da TMB somado a tudo que sua rotina acrescenta — andar,
              trabalhar, treinar, digerir. É normalmente o número que a pessoa
              está procurando quando pergunta &ldquo;quantas calorias eu gasto
              por dia?&rdquo;, e é a referência de partida para manter, perder
              ou ganhar peso. TMB e TDEE são números diferentes: o primeiro é
              o motor parado, o segundo é o carro rodando.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>
              Como calcular o gasto calórico diário?
            </h2>
            <p className="text-gray-300 leading-relaxed mb-3">
              A calculadora usa a equação de{" "}
              <strong className="text-white">Mifflin-St Jeor</strong> —{" "}
              {REFERENCIA_TMB.detalhe} A conta é aberta: TMB = (10 × peso) +
              (6,25 × altura em cm) − (5 × idade), com +5 para homens e −161
              para mulheres. O gasto diário multiplica essa TMB por um fator
              de atividade entre ×{String(NIVEIS[0].fator).replace(".", ",")} e ×
              {String(NIVEIS[NIVEIS.length - 1].fator).replace(".", ",")}, conforme a rotina.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Nenhuma equação online consegue medir exatamente quanto você
              gasta no mundo real — relógios e esteiras também estimam, e
              podem divergir bastante. O cálculo funciona melhor como ponto de
              partida, ajustado depois observando peso, medidas e desempenho
              ao longo das semanas.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>
              O nível de atividade muda o resultado?
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Muda — e muito: para a mesma pessoa, a diferença entre
              &ldquo;pouco ativo&rdquo; e &ldquo;muito ativo&rdquo; é de mais da
              metade da TMB: para quem tem TMB de 1.600 kcal, uns 840 kcal por dia. O erro mais comum é escolher o nível pelo
              treino e esquecer as outras 23 horas: quem treina uma hora e
              trabalha sentado o dia todo raramente é &ldquo;muito
              ativo&rdquo;. Na dúvida entre dois níveis, comece pelo menor e
              observe sua evolução real — superestimar aqui é o que faz um
              déficit planejado virar manutenção na prática.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>
              E depois de saber meu gasto?
            </h2>
            <p className="text-gray-300 leading-relaxed">
              O gasto responde &ldquo;quanto eu gasto?&rdquo; — não
              &ldquo;quanto devo comer?&rdquo;. Para emagrecer, a{" "}
              <Link href="/ferramentas/calculadora-deficit-calorico" className={ln}>
                Calculadora de Déficit Calórico
              </Link>{" "}
              transforma o gasto numa meta com o corte escolhido por você.
              Para distribuir uma meta em proteína, carboidrato e gordura, a{" "}
              <Link href="/ferramentas/calculadora-macros" className={ln}>
                Calculadora de Macros
              </Link>{" "}
              faz a divisão — e o{" "}
              <Link href="/ferramentas/monte-seu-cardapio" className={ln}>
                Montinho FitChef
              </Link>{" "}
              transforma tudo em comida de verdade. A conta em detalhe está no
              artigo{" "}
              <Link href="/blog/como-calcular-tmb-tdee-calorias" className={ln}>
                como calcular TMB e TDEE
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>
              TMB com percentual de gordura (Katch-McArdle)
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Quem sabe o próprio percentual de gordura pode estimar a TMB pela
              massa magra, com a equação de Katch-McArdle: TMB = 370 + 21,6 ×
              massa magra em kg. Ela ignora altura e sexo e tende a ajudar em
              quem tem muita massa muscular. O problema é o dado de entrada:
              percentual de gordura medido por balança de bioimpedância pode
              errar vários pontos, e o erro passa direto para a TMB. Para
              estimar a composição, use a{" "}
              <Link href="/ferramentas/composicao-corporal" className={ln}>
                calculadora de composição corporal
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-6" style={h}>
              Perguntas frequentes sobre TMB e TDEE
            </h2>
            <div className="space-y-6">
              {PERGUNTAS.map((p) => (
                <div key={p.q}>
                  <h3 className="text-lg font-semibold text-white mb-2">{p.q}</h3>
                  <p className="text-gray-300 leading-relaxed">{p.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tutorial do próprio Montinho: no fim da página; o atalho no topo leva até aqui. */}
      {VIDEO_TDEE_ID && (
        <section id="como-usar" className="py-14 border-t border-white/10 bg-black scroll-mt-24 print:hidden">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white mb-2" style={h}>Como usar, em vídeo</h2>
            <p className="text-gray-300 mb-6">Seus dados, o seu nível de atividade e o que fazer com o resultado: o vídeo mostra a TMB, o gasto do dia e o próximo passo. <Link href={`/videos/${VIDEO_TDEE_SLUG}`} className={ln}>Ver a página do vídeo</Link>.</p>
            <div data-video-medido>
              <YoutubeShortEmbed videoId={VIDEO_TDEE_ID} title={VIDEO_TDEE_TITULO} />
            </div>
            <VideoMedido slug="calculadora-tmb-tdee" seletor="[data-video-medido]" />
          </div>
        </section>
      )}
      <VideoCaminho trilha="dieta" pagina="calculadora-tmb-tdee" passo={1} />
    </>
  );
}
