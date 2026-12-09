import { ARTIGOS_COM_LINK_CONCENTRACAO } from "@/lib/concentracao/artigos";
import { CONVERSOR_NO_AR } from "@/lib/concentracao/revisao";
import LinkFerramentaConcentracao from "@/components/concentracao/LinkFerramentaConcentracao";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { CANONICA } from "@/lib/ferramentas/canonica";
import { marked } from "marked";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import PreferredSourceCTA from "@/components/google/PreferredSourceCTA";
import { getBlogPost, getRelatedPosts, getPostCoverImage, blogPosts, SITE_URL } from "@/lib/blog";
import YoutubeShortEmbed from "@/components/ui/YoutubeShortEmbed";
import ArticleReadTracker from "@/components/analytics/ArticleReadTracker";
import ArticleLightbox from "@/components/blog/ArticleLightbox";
import VideoMedido from "@/components/blog/VideoMedido";
import { regraParaArtigo } from "@/lib/sticky/artigo";
import AskEmbed from "@/components/ask/AskEmbed";
import ContextualCTA from "@/components/cta/ContextualCTA";
import Compartilhar from "@/components/share/Compartilhar";
import BlocoCompartilhar from "@/components/share/BlocoCompartilhar";
import { planCTAs } from "@/lib/cta/classify";
import { splitAtNaturalBreak, splitAtPrimeiraSecao } from "@/lib/cta/placement";
import { ARTIGOS_COM_CALCULADORA, NOTA_POR_ARTIGO } from "@/lib/proteina";
import { ARTIGOS_COM_FICHA } from "@/lib/alimentos/artigos";
import FichaNoArtigo from "@/components/alimentos/FichaNoArtigo";
import CalculadoraProteina from "@/components/proteina/CalculadoraProteina";
import { ARTIGOS_COM_CALCULADORA_DEFICIT, ARTIGOS_COM_LINK_DEFICIT } from "@/lib/calorias";
import { ARTIGOS_COM_CALCULADORA_TDEE } from "@/lib/tdee";
import { ARTIGOS_COM_CALCULADORA_CARDAPIO } from "@/lib/cardapio/motor";
import CalculadoraDeficit from "@/components/calorias/CalculadoraDeficit";
import CalculadoraTDEE from "@/components/tdee/CalculadoraTDEE";
import MonteSeuCardapio from "@/components/cardapio/MonteSeuCardapio";
import BlocoCaminho from "@/components/comece/BlocoCaminho";
import Prosa from "@/components/blog/Prosa";
import ConviteMobilidade from "@/components/mobilidade/ConviteMobilidade";
import { ARTIGOS_COM_CALCULADORA_1RM, ARTIGOS_COM_LINK_1RM } from "@/lib/onerm";
import { ARTIGOS_COM_CALCULADORA_MACROS } from "@/lib/macros";
import { ARTIGOS_COM_CALCULADORA_VOLUME, ARTIGOS_COM_LINK_VOLUME } from "@/lib/treino/volume";
import CalculadoraVolume from "@/components/volume/CalculadoraVolume";
import LinkFerramentaVolume from "@/components/volume/LinkFerramentaVolume";
import LinkFerramentaRotina from "@/components/rotina/LinkFerramentaRotina";
import { ARTIGOS_COM_LINK_ROTINA_LOCAL, tipoRotinaLocal } from "@/lib/rotina/local";
import CalculadoraMacros from "@/components/macros/CalculadoraMacros";
import CalculadoraOneRM from "@/components/onerm/CalculadoraOneRM";
import LinkFerramenta1RM from "@/components/onerm/LinkFerramenta1RM";
import LinkFerramentaDeficit from "@/components/calorias/LinkFerramentaDeficit";
import { ARTIGOS_COM_CALCULADORA_FC, ARTIGOS_COM_LINK_FC } from "@/lib/fc";
import { ARTIGOS_COM_CALCULADORA_POLICHINELO, ARTIGOS_COM_LINK_POLICHINELO } from "@/lib/polichinelo";
import { ARTIGOS_COM_CALCULADORA_CAMINHADA, ARTIGOS_COM_LINK_CAMINHADA } from "@/lib/caminhada";
import CalculadoraCaminhada from "@/components/caminhada/CalculadoraCaminhada";
import { ARTIGOS_COM_CALCULADORA_ELIPTICO } from "@/lib/eliptico";
import CalculadoraEliptico from "@/components/eliptico/CalculadoraEliptico";
import { ARTIGOS_COM_CALCULADORA_BEBIDAS } from "@/lib/bebidas";
import CalculadoraBebidas from "@/components/bebidas/CalculadoraBebidas";
import { ARTIGOS_COM_CALCULADORA_BICICLETA } from "@/lib/bicicleta";
import CalculadoraBicicleta from "@/components/bicicleta/CalculadoraBicicleta";
import { ARTIGOS_COM_CALCULADORA_CORRIDA } from "@/lib/corrida";
import CalculadoraCorrida from "@/components/corrida/CalculadoraCorrida";
import { ARTIGOS_COM_CALCULADORA_GLP1 } from "@/lib/glp1";
import CartoesAfiliado from "@/components/afiliados/CartoesAfiliado";
import OfertaNoCorpo from "@/components/promo/OfertaNoCorpo";
import CalculadoraDescanso from "@/components/descanso/CalculadoraDescanso";
import Comparador from "@/components/comparador/Comparador";
import { ARTIGOS_COM_COMPARADOR } from "@/lib/treino/comparador";
import { ARTIGOS_COM_CALCULADORA_DESCANSO } from "@/lib/descanso";
import CartaoFerramentaRelacionada from "@/components/ferramentas/CartaoFerramentaRelacionada";
import CalculadoraGLP1 from "@/components/glp1/CalculadoraGLP1";
import { ARTIGOS_COM_CALCULADORA_META } from "@/lib/meta";
import CalculadoraMeta from "@/components/meta/CalculadoraMeta";
import { ARTIGOS_COM_CALCULADORA_POTENCIAL } from "@/lib/potencial";
import CalculadoraPotencial from "@/components/potencial/CalculadoraPotencial";
import { ARTIGOS_COM_CALCULADORA_COMPOSICAO } from "@/lib/composicao";
import CalculadoraComposicao from "@/components/composicao/CalculadoraComposicao";
import { ARTIGOS_COM_CALCULADORA_FUTEBOL } from "@/lib/futebol";
import CalculadoraFutebol from "@/components/futebol/CalculadoraFutebol";
import { ARTIGOS_COM_CALCULADORA_BOXE } from "@/lib/boxe";
import CalculadoraBoxe from "@/components/boxe/CalculadoraBoxe";
import { ARTIGOS_COM_CALCULADORA_ZUMBA } from "@/lib/zumba";
import CalculadoraZumba from "@/components/zumba/CalculadoraZumba";
import { ARTIGOS_COM_CALCULADORA_SPINNING } from "@/lib/spinning";
import CalculadoraSpinning from "@/components/spinning/CalculadoraSpinning";
import { ARTIGOS_COM_CALCULADORA_DANCA } from "@/lib/danca";
import CalculadoraDanca from "@/components/danca/CalculadoraDanca";
import { ARTIGOS_COM_CALCULADORA_NATACAO } from "@/lib/natacao";
import CalculadoraNatacao from "@/components/natacao/CalculadoraNatacao";
import { ARTIGOS_COM_CALCULADORA_JIU } from "@/lib/jiujitsu";
import CalculadoraJiuJitsu from "@/components/jiujitsu/CalculadoraJiuJitsu";
import { ARTIGOS_COM_CALCULADORA_MUAY } from "@/lib/muaythai";
import CalculadoraMuayThai from "@/components/muaythai/CalculadoraMuayThai";
import { ARTIGOS_COM_CALCULADORA_ARTES_MARCIAIS } from "@/lib/artes-marciais";
import CalculadoraArtesMarciais from "@/components/artes-marciais/CalculadoraArtesMarciais";
import { ARTIGOS_COM_CALCULADORA_CORDA } from "@/lib/corda";
import CalculadoraCorda from "@/components/corda/CalculadoraCorda";
import { ARTIGOS_COM_CALCULADORA_ESCADA } from "@/lib/escada";
import CalculadoraEscada from "@/components/escada/CalculadoraEscada";
import { ARTIGOS_COM_CALCULADORA_CROSSFIT } from "@/lib/crossfit";
import CalculadoraCrossfit from "@/components/crossfit/CalculadoraCrossfit";
import { ARTIGOS_COM_CALCULADORA_HYROX } from "@/lib/hyrox";
import CalculadoraHyrox from "@/components/hyrox/CalculadoraHyrox";
import { ARTIGOS_COM_CALCULADORA_TEMPO_HYROX } from "@/lib/hyrox-tempo";
import { ARTIGOS_COM_COMPARADOR_ATIVIDADES } from "@/lib/atividades";
import ComparadorAtividades from "@/components/atividades/ComparadorAtividades";
import CalculadoraTempoHyrox from "@/components/hyrox/CalculadoraTempoHyrox";
import { ARTIGOS_COM_CALCULADORA_CREATINA, ARTIGOS_COM_LINK_CREATINA } from "@/lib/creatina";
import CalculadoraCreatina from "@/components/creatina/CalculadoraCreatina";
import LinkFerramentaCreatina from "@/components/creatina/LinkFerramentaCreatina";
import { ARTIGOS_COM_CALCULADORA_WHEY, ARTIGOS_COM_LINK_WHEY } from "@/lib/whey";
import CalculadoraWhey from "@/components/whey/CalculadoraWhey";
import LinkFerramentaWhey from "@/components/whey/LinkFerramentaWhey";
import LinkFerramentaCiclo from "@/components/carboidratos/LinkFerramentaCiclo";
import { ARTIGOS_COM_LINK_CICLO } from "@/lib/carboidratos/ciclo";
import VideoRecomecar from "@/components/video/VideoRecomecar";
import VideoFitChef from "@/components/video/VideoFitChef";
import VideoTdee from "@/components/video/VideoTdee";
import VideoApp from "@/components/video/VideoApp";
import { ARTIGOS_COM_VIDEO_APP_FIM } from "@/lib/video/app";
import { ARTIGOS_COM_CONVITE_APP } from "@/lib/app-convite";
import ConviteApp from "@/components/app/ConviteApp";
import { ARTIGOS_LOCAIS_COM_VIDEO_RECOMECAR } from "@/lib/video/recomecar";
import LinkFerramentaSimulador from "@/components/simulador/LinkFerramentaSimulador";
import { ARTIGOS_COM_LINK_SIMULADOR } from "@/lib/simulador/emagrecimento";
import { ARTIGOS_COM_LINK_SIMULADOR_MASSA } from "@/lib/simulador/massa";
import { ARTIGOS_COM_LINK_SHAPE12 } from "@/lib/simulador/shape12";
import { ARTIGOS_COM_LINK_FIM_DE_SEMANA } from "@/lib/simulador/fim-de-semana";
import { ARTIGOS_COM_LINK_PREVISOR_SS, ARTIGOS_COM_PREVISOR_SS } from "@/lib/sao-silvestre";
import PrevisorSaoSilvestre from "@/components/sao-silvestre/PrevisorSaoSilvestre";
import LinkFerramentaCaminhada from "@/components/caminhada/LinkFerramentaCaminhada";
import CalculadoraPolichinelos from "@/components/polichinelo/CalculadoraPolichinelos";
import CalculadoraFC from "@/components/fc/CalculadoraFC";
import LinkFerramentaFC from "@/components/fc/LinkFerramentaFC";
import LinkFerramentaPolichinelo from "@/components/polichinelo/LinkFerramentaPolichinelo";
import NotaMetodo from "@/components/filosofia/NotaMetodo";
import { clusterRecebeNota } from "@/lib/filosofia";
import FAQ from "@/components/ui/FAQ";
import { videoSchemas } from "@/lib/videos";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Artigo não encontrado" };
  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;
  const cover = getPostCoverImage(post);
  /*
   * A sticky bar lê estas duas meta tags para saber o assunto do artigo. A
   * decisão é tomada aqui, no build, pelo mesmo classificador do CTA
   * contextual — o navegador não carrega regra nenhuma. Nome de meta fora
   * do padrão é ignorado por buscador e não vira conteúdo indexável.
   */
  const sticky = regraParaArtigo(post);
  return {
    other: {
      "montinho-sticky": sticky.id,
      ...(sticky.contexto ? { "montinho-sticky-contexto": sticky.contexto } : {}),
    },
    /*
     * `absolute` desliga o template `%s | Montinho Personal Trainer` do layout
     * raiz. Não é preferência de estilo: o sufixo tem 28 caracteres e o Google
     * corta o título por volta de 60, então ele comia quase metade do espaço
     * de TODO artigo. Quando medimos, 815 dos 830 títulos estouravam o limite
     * por causa dele — e em 83 a marca ainda vinha escrita à mão no metaTitle,
     * o que produzia "… | Montinho Personal Trainer | Montinho Personal
     * Trainer" na SERP.
     *
     * Em artigo informacional a marca não ajuda o clique: quem busca
     * "polichinelo emagrece" não conhece o Montinho ainda. Nas páginas locais
     * (fora deste arquivo) o cálculo é outro e o template segue valendo.
     */
    title: { absolute: title },
    description,
    alternates: {
      canonical: `${SITE_URL}/blog/${slug}`,
    },
    // Cobertura de evento: libera a imagem grande no Discover (sem isso o Google usa miniatura).
    ...(post.tipo === "noticia" || post.category === "Fisiculturismo"
      ? { robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" as const } } }
      : {}),
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE_URL}/blog/${slug}`,
      publishedTime: post.date,
      modifiedTime: post.updatedAt || post.date,
      authors: [post.author],
      images: [{ url: cover.url, width: cover.width, height: cover.height, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [cover.url],
    },
  };
}

function normalizarSlug(slug: string): string {
  let s = slug;
  try {
    s = decodeURIComponent(slug);
  } catch {}
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  /*
   * URL certa, caixa errada.
   *
   * O Search Console apontou /blog/deficiencia-energia-atleta-RED-S-recuperacao
   * como 404: o artigo existe, o slug é o mesmo, só as letras estão em caixa
   * alta. A rota dinâmica compara literalmente, então "RED-S" não encontra
   * "red-s".
   *
   * Isso NÃO dá para resolver em next.config: o casamento de `source` ali
   * ignora maiúsculas, então a regra pegaria também a URL minúscula e a
   * mandaria para ela mesma — laço infinito. Aqui a comparação é explícita,
   * e a correção vale para qualquer variação de caixa que apareça depois.
   */
  if (!post) {
    const minusculo = slug.toLowerCase();
    if (minusculo !== slug && getBlogPost(minusculo)) permanentRedirect(`/blog/${minusculo}`);
    /*
     * Mesma ideia para acento: o Search Console de 10/11/2026 listou
     * /blog/dieta-paleo-e-musculação, /blog/varizes-e-musculação e afins como
     * 404. Os slugs reais não têm acento.
     */
    const semAcento = normalizarSlug(slug);
    if (semAcento !== slug && getBlogPost(semAcento)) permanentRedirect(`/blog/${semAcento}`);
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, post.category);
  const contentHtml = marked(post.content) as string;
  const cover = getPostCoverImage(post);

  // Plano de CTA: classificação determinística no build, nunca em runtime.
  //
  // FASE 1 (atual): só o CTA do meio é renderizado. O bloco final continua
  // sendo o antigo, igual em todos os artigos, para não alterar de uma vez os
  // 813 links de WhatsApp e de /consultoria que hoje saem dos artigos — e para
  // que exista base de comparação antes de mexer neles.
  //
  // FASE 2: trocar o bloco final por <ContextualCTA cta={cta.end}
  // position="end_article" ...> e remover o bloco fixo abaixo. O plano de
  // cta.end já está calculado e testado; só não está em uso.
  const cta = planCTAs(post, { renderEnd: false });
  // Calculadora de proteína: nos artigos do registro, ela entra cedo —
  // depois da primeira seção (a resposta direta), antes da explicação longa.
  // O CTA do meio continua existindo, mas passa a operar sobre o restante do
  // texto, para os dois nunca disputarem o mesmo corte.
  // Uma ferramenta por artigo, no máximo. Os dois registros são disjuntos
  // hoje, mas se algum dia se cruzarem, duas calculadoras no mesmo corte
  // brigariam pelo mesmo espaço — a proteína tem precedência por ser a mais
  // antiga e a mais linkada.
  const qualCalc = ARTIGOS_COM_CALCULADORA.includes(post.slug)
    ? "proteina"
    : ARTIGOS_COM_CALCULADORA_CARDAPIO.includes(post.slug)
      ? "cardapio"
    : ARTIGOS_COM_CALCULADORA_TDEE.includes(post.slug)
      ? "tdee"
    : ARTIGOS_COM_CALCULADORA_DEFICIT.includes(post.slug)
      ? "deficit"
      : ARTIGOS_COM_CALCULADORA_1RM.includes(post.slug)
        ? "onerm"
        : ARTIGOS_COM_CALCULADORA_MACROS.includes(post.slug)
          ? "macros"
          : ARTIGOS_COM_CALCULADORA_VOLUME.includes(post.slug)
            ? "volume"
            : ARTIGOS_COM_CALCULADORA_FC.includes(post.slug)
              ? "fc"
              : ARTIGOS_COM_CALCULADORA_POLICHINELO.includes(post.slug)
                ? "polichinelos"
                : ARTIGOS_COM_CALCULADORA_CAMINHADA.includes(post.slug)
                  ? "caminhada"
                  : ARTIGOS_COM_CALCULADORA_ELIPTICO.includes(post.slug)
                    ? "eliptico"
                    : ARTIGOS_COM_CALCULADORA_BEBIDAS.includes(post.slug)
                    ? "bebidas"
                    : ARTIGOS_COM_CALCULADORA_BICICLETA.includes(post.slug)
                      ? "bicicleta"
                      : ARTIGOS_COM_CALCULADORA_CORRIDA.includes(post.slug)
                        ? "corrida"
                        : ARTIGOS_COM_CALCULADORA_GLP1.includes(post.slug)
                          ? "glp1"
                          : ARTIGOS_COM_CALCULADORA_META.includes(post.slug)
                            ? "meta"
                            : ARTIGOS_COM_CALCULADORA_POTENCIAL.includes(post.slug)
                              ? "potencial"
                              : ARTIGOS_COM_CALCULADORA_COMPOSICAO.includes(post.slug)
                                ? "composicao"
                                : ARTIGOS_COM_CALCULADORA_FUTEBOL.includes(post.slug)
                                  ? "futebol"
                                  : ARTIGOS_COM_CALCULADORA_BOXE.includes(post.slug)
                                    ? "boxe"
                                    : ARTIGOS_COM_CALCULADORA_ZUMBA.includes(post.slug)
                                      ? "zumba"
                                      : ARTIGOS_COM_CALCULADORA_SPINNING.includes(post.slug)
                                        ? "spinning"
                                        : ARTIGOS_COM_CALCULADORA_DANCA.includes(post.slug)
                                          ? "danca"
                                          : ARTIGOS_COM_CALCULADORA_NATACAO.includes(post.slug)
                                            ? "natacao"
                                            : ARTIGOS_COM_CALCULADORA_JIU.includes(post.slug)
                                              ? "jiujitsu"
                                              : ARTIGOS_COM_CALCULADORA_MUAY.includes(post.slug)
                                              ? "muaythai"
                                              : ARTIGOS_COM_CALCULADORA_ARTES_MARCIAIS.includes(post.slug)
                                              ? "artesmarciais"
                                              : ARTIGOS_COM_CALCULADORA_CORDA.includes(post.slug)
                                                ? "corda"
                                                : ARTIGOS_COM_CALCULADORA_ESCADA.includes(post.slug)
                                                  ? "escada"
                                                  : ARTIGOS_COM_CALCULADORA_CROSSFIT.includes(post.slug)
                                                    ? "crossfit"
                                                    : ARTIGOS_COM_CALCULADORA_HYROX.includes(post.slug)
                                                      ? "hyrox"
                                                      : ARTIGOS_COM_CALCULADORA_TEMPO_HYROX.includes(post.slug)
                                                      ? "hyroxTempo"
                                                      : ARTIGOS_COM_COMPARADOR_ATIVIDADES.includes(post.slug)
                                                      ? "atividades"
                                                      : ARTIGOS_COM_CALCULADORA_CREATINA.includes(post.slug)
                                                        ? "creatina"
                                                        : ARTIGOS_COM_CALCULADORA_WHEY.includes(post.slug)
                                                          ? "whey"
                                                          : ARTIGOS_COM_PREVISOR_SS.includes(post.slug)
                                                            ? "saoSilvestre"
                                                            : ARTIGOS_COM_CALCULADORA_DESCANSO.includes(post.slug)
                                                              ? "descanso"
                                                              : ARTIGOS_COM_COMPARADOR[post.slug]
                                                                ? "comparador"
                                                                : null;
  /*
   * Link para a Calculadora de Polichinelos logo depois da primeira seção.
   *
   * No Search Console, ~95% de quem busca polichinelo chega com um número na
   * cabeça ("100 polichinelos queima quantas calorias?", "quantos para perder
   * 100 calorias?") — e a primeira seção do artigo dá a conta só para 70 kg.
   * O convite no fim do texto chegava tarde: quem queria a conta já tinha ido
   * embora. Aqui ele entra no ponto exato em que a pessoa leu o número
   * genérico e quer o dela. Link, não a ferramenta embutida: ver
   * LinkFerramentaPolichinelo.
   */
  const linkPolichineloNoTopo = !qualCalc && ARTIGOS_COM_LINK_POLICHINELO.includes(post.slug);
  /**
   * Simulador do Fim de Semana: nos artigos do registro, o convite entra
   * logo depois da primeira seção — quem chega com "faço dieta a semana
   * toda e não emagreço" quer testar o próprio caso, e no fim do texto o
   * convite chegava tarde. O cartão do fim continua.
   */
  const linkFimDeSemanaNoTopo = !qualCalc && !linkPolichineloNoTopo && ARTIGOS_COM_LINK_FIM_DE_SEMANA.includes(post.slug);
  /**
   * Previsor da São Silvestre: nos artigos da prova, o convite entra em
   * destaque logo depois da primeira seção — "qual seria o meu tempo?" é a
   * pergunta que acompanha quem lê sobre inscrição e treino. O cartão do
   * fim continua.
   */
  const linkSaoSilvestreNoTopo = !qualCalc && !linkPolichineloNoTopo && !linkFimDeSemanaNoTopo && ARTIGOS_COM_LINK_PREVISOR_SS.includes(post.slug);
  const calcSplit = qualCalc || linkPolichineloNoTopo || linkFimDeSemanaNoTopo || linkSaoSilvestreNoTopo ? splitAtPrimeiraSecao(contentHtml) : null;
  const corpoRestante = calcSplit ? calcSplit.after : contentHtml;

  // Só divide o HTML se houver um CTA de meio E um ponto de corte editorial
  // seguro. Sem os dois, o artigo fica inteiro e leva só o CTA final.
  const split = cta.mid ? splitAtNaturalBreak(corpoRestante) : null;
  /*
   * Convite ao compartilhamento no meio do artigo: SÓ quando não há CTA
   * contextual ali. Dois blocos disputando a mesma pausa da leitura fazem o
   * leitor ignorar os dois, e o CTA — que leva a conversa comercial — tem
   * prioridade. Em artigo curto (menos de três h2) splitAtNaturalBreak
   * devolve null e nada aparece: interromper uma leitura de dois minutos
   * para pedir compartilhamento é ruído.
   */
  const splitShare = cta.mid ? null : splitAtNaturalBreak(corpoRestante);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": post.tipo === "noticia" ? "NewsArticle" : "Article",
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    image: [cover.url],
    author: {
      "@type": "Person",
      name: "Montinho",
      url: `${SITE_URL}/minha-historia`,
      jobTitle: "Personal Trainer",
      sameAs: ["https://www.instagram.com/montinho_personal/"],
    },
    publisher: {
      "@type": "Organization",
      name: "Montinho Personal Trainer",
      url: SITE_URL,
    },
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    url: `${SITE_URL}/blog/${slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`,
    },
  };

  const faqSchema = post.faq && post.faq.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${slug}` },
    ],
  };

  return (
    <>
      <ArticleReadTracker articleTitle={post.title} slug={post.slug} category={post.category} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {videoSchemas(post.content ?? "", SITE_URL).map((v) => (
        <script
          key={v.embedUrl}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(v) }}
        />
      ))}

      {/* Breadcrumb + Hero */}
      <section className="pt-16 pb-12 bg-black border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Link
              href="/blog"
              className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Blog
            </Link>
            <span className="text-gray-500">/</span>
            <span className="text-gray-400 text-sm">{post.category}</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-titulo), Georgia, serif" }}
          >
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400">
            <span>{post.author}</span>
            <span>·</span>
            <time dateTime={post.date}>
              {new Date(post.date + "T12:00:00").toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <span>·</span>
            <span>{post.readTime} de leitura</span>
            <span className="hidden sm:inline">·</span>
            <Compartilhar
              contexto="article"
              titulo={post.title}
              caminho={`/blog/${post.slug}`}
              local="article_top"
              aparencia="discreto"
              className="basis-full sm:basis-auto"
            />
            {post.updatedAt && post.updatedAt !== post.date && (
              <>
                <span>·</span>
                <time dateTime={post.updatedAt} className="text-[#BA9E50]">
                  Atualizado em{" "}
                  {new Date(post.updatedAt + "T12:00:00").toLocaleDateString("pt-BR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="py-16 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <CartoesAfiliado slug={post.slug} variante="topo" />
          <OfertaNoCorpo canal="artigo" local="artigo-topo" />
          {calcSplit && (
            <>
              <Prosa html={calcSplit.before} slug={post.slug} />
              <div className="my-10">
                {linkPolichineloNoTopo ? (
                  <LinkFerramentaPolichinelo slug={post.slug} posicao="topo" />
                ) : linkFimDeSemanaNoTopo ? (
                  <LinkFerramentaSimulador slug={post.slug} qual="fimDeSemana" posicao="topo" />
                ) : linkSaoSilvestreNoTopo ? (
                  <LinkFerramentaSimulador slug={post.slug} qual="saoSilvestre" posicao="destaque" />
                ) : qualCalc === "proteina" ? (
                  <>
                    {/* Ressalva de contexto ANTES da ferramenta: quem lê o
                        número precisa saber como lê-lo, e aviso depois do
                        resultado chega tarde. */}
                    {NOTA_POR_ARTIGO[post.slug] && (
                      <p className="mb-4 border-l-2 border-[#BA9E50] bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-gray-300">
                        {NOTA_POR_ARTIGO[post.slug]}
                      </p>
                    )}
                    <CalculadoraProteina placement={post.slug === "quanta-proteina-por-dia-para-ganhar-massa-muscular" ? "artigo-proteina-dia" : `artigo-${post.slug}`} />
                  </>
                ) : qualCalc === "cardapio" ? (
                  <MonteSeuCardapio placement={post.slug} />
                ) : qualCalc === "tdee" ? (
                  <CalculadoraTDEE placement={post.slug} />
                ) : qualCalc === "deficit" ? (
                  <CalculadoraDeficit placement={post.slug} />
                ) : qualCalc === "onerm" ? (
                  <CalculadoraOneRM placement={post.slug} />
                ) : qualCalc === "macros" ? (
                  <CalculadoraMacros placement={post.slug} />
                ) : qualCalc === "fc" ? (
                  <CalculadoraFC placement={post.slug} />
                ) : qualCalc === "polichinelos" ? (
                  <CalculadoraPolichinelos placement={post.slug} />
                ) : qualCalc === "caminhada" ? (
                  <CalculadoraCaminhada placement={post.slug} />
                ) : qualCalc === "eliptico" ? (
                  <CalculadoraEliptico placement={post.slug} />
                ) : qualCalc === "bebidas" ? (
                  <CalculadoraBebidas placement={post.slug} />
                ) : qualCalc === "bicicleta" ? (
                  <CalculadoraBicicleta placement={post.slug} />
                ) : qualCalc === "corrida" ? (
                  <CalculadoraCorrida placement={post.slug} />
                ) : qualCalc === "glp1" ? (
                  <CalculadoraGLP1 placement={post.slug} />
                ) : qualCalc === "meta" ? (
                  <CalculadoraMeta placement={post.slug} />
                ) : qualCalc === "potencial" ? (
                  <CalculadoraPotencial placement={post.slug} />
                ) : qualCalc === "composicao" ? (
                  <CalculadoraComposicao placement={post.slug} />
                ) : qualCalc === "futebol" ? (
                  <CalculadoraFutebol placement={post.slug} />
                ) : qualCalc === "boxe" ? (
                  <CalculadoraBoxe placement={post.slug} />
                ) : qualCalc === "zumba" ? (
                  <CalculadoraZumba placement={post.slug} />
                ) : qualCalc === "spinning" ? (
                  <CalculadoraSpinning placement={post.slug} />
                ) : qualCalc === "danca" ? (
                  <CalculadoraDanca placement={post.slug} />
                ) : qualCalc === "natacao" ? (
                  <CalculadoraNatacao placement={post.slug} />
                ) : qualCalc === "jiujitsu" ? (
                  <CalculadoraJiuJitsu placement={post.slug} />
                ) : qualCalc === "muaythai" ? (
                  <CalculadoraMuayThai placement={post.slug} />
                ) : qualCalc === "artesmarciais" ? (
                  <CalculadoraArtesMarciais placement={post.slug} />
                ) : qualCalc === "corda" ? (
                  <CalculadoraCorda placement={post.slug} />
                ) : qualCalc === "escada" ? (
                  <CalculadoraEscada placement={post.slug} />
                ) : qualCalc === "crossfit" ? (
                  <CalculadoraCrossfit placement={post.slug} />
                ) : qualCalc === "descanso" ? (
                  <CalculadoraDescanso placement={post.slug} />
                ) : qualCalc === "comparador" ? (
                  <Comparador inicialA={ARTIGOS_COM_COMPARADOR[post.slug][0]} inicialB={ARTIGOS_COM_COMPARADOR[post.slug][1]} placement={post.slug} />
                ) : qualCalc === "hyrox" ? (
                  <CalculadoraHyrox placement={post.slug} />
                ) : qualCalc === "hyroxTempo" ? (
                  <CalculadoraTempoHyrox placement={post.slug} />
                ) : qualCalc === "atividades" ? (
                  <ComparadorAtividades placement={post.slug} />
                ) : qualCalc === "creatina" ? (
                  <CalculadoraCreatina placement={post.slug} />
                ) : qualCalc === "whey" ? (
                  <CalculadoraWhey placement={post.slug} />
                ) : qualCalc === "saoSilvestre" ? (
                  <PrevisorSaoSilvestre />
                ) : (
                  <CalculadoraVolume placement={post.slug} />
                )}
                {/*
                  O link para a página canônica da ferramenta. Ele existe
                  porque a ausência dele custava posição: o artigo renderizava
                  a calculadora inteira, ficava com todo o sinal, e a página
                  /ferramentas/* não recebia caminho nenhum do blog — o que a
                  deixava fora do pódio até para o próprio nome. A âncora
                  carrega o termo de busca de propósito.
                */}
                {qualCalc && CANONICA[qualCalc] && (
                  <p className="mt-4 text-sm leading-relaxed text-gray-400">
                    Esta é a{" "}
                    <Link
                      href={CANONICA[qualCalc].href}
                      className="underline underline-offset-4 decoration-1 text-white hover:opacity-80 transition-opacity"
                      style={{ textDecorationColor: "#BA9E50" }}
                    >
                      {CANONICA[qualCalc].ancora}
                    </Link>{" "}
                    do site — a versão completa fica em página própria, {CANONICA[qualCalc].motivo}.
                  </p>
                )}
              </div>
            </>
          )}
          {split && cta.mid ? (
            <>
              <Prosa html={split.before} slug={post.slug} />
              <ContextualCTA
                cta={cta.mid}
                position="mid_article"
                articleSlug={post.slug}
                articleCategory={post.category}
                cluster={cta.cluster}
                stage={cta.stage}
              />
              <Prosa html={split.after} slug={post.slug} />
            </>
          ) : splitShare ? (
            <>
              <Prosa html={splitShare.before} slug={post.slug} />
              <div className="my-10">
                <BlocoCompartilhar
                  contexto="article"
                  titulo={post.title}
                  caminho={`/blog/${post.slug}`}
                  local="article_quick_answer"
                />
              </div>
              <Prosa html={splitShare.after} slug={post.slug} />
            </>
          ) : (
            <Prosa html={corpoRestante} slug={post.slug} />
          )}
          <ArticleLightbox />
          <VideoMedido slug={post.slug} />

          {/* Link contextual para a calculadora de 1RM nos artigos de técnica
              dos grandes exercícios — a ferramenta inteira ali atrapalharia a
              leitura, mas quem terminou de ler quer saber a própria carga. */}
          {/*
              A ficha do alimento. Fica no fim, junto dos links de ferramenta,
              e não no corte do meio: ali disputaria espaço com a calculadora
              que vários desses artigos já embutem. E ela pode conviver com a
              calculadora porque responde outra pergunta — a calculadora diz
              quanto a pessoa precisa, a ficha diz quanto tem na comida.
          */}
          {ARTIGOS_COM_FICHA.includes(post.slug) && <FichaNoArtigo slug={post.slug} />}
          {ARTIGOS_COM_LINK_1RM.includes(post.slug) && <LinkFerramenta1RM slug={post.slug} />}
          {ARTIGOS_COM_LINK_DEFICIT.includes(post.slug) && <LinkFerramentaDeficit slug={post.slug} />}
          {ARTIGOS_COM_LINK_VOLUME.includes(post.slug) && <LinkFerramentaVolume slug={post.slug} />}
          {ARTIGOS_COM_LINK_ROTINA_LOCAL.includes(post.slug) && <LinkFerramentaRotina slug={post.slug} tipo={tipoRotinaLocal(post.slug)} />}
          {ARTIGOS_COM_LINK_FC.includes(post.slug) && <LinkFerramentaFC slug={post.slug} />}
          {/* Polichinelo: convite, nunca embed. O artigo responde "vale a
              pena?" e a calculadora no meio dele trocaria a resposta por um
              formulário — justo na página com 7.319 impressões do cluster. */}
          {ARTIGOS_COM_LINK_POLICHINELO.includes(post.slug) && <LinkFerramentaPolichinelo slug={post.slug} posicao="fim" />}
          {ARTIGOS_COM_LINK_CAMINHADA.includes(post.slug) && <LinkFerramentaCaminhada slug={post.slug} />}
          <CartaoFerramentaRelacionada slug={post.slug} />
          {ARTIGOS_COM_LINK_CREATINA.includes(post.slug) && <LinkFerramentaCreatina slug={post.slug} />}
          {ARTIGOS_COM_LINK_WHEY.includes(post.slug) && <LinkFerramentaWhey slug={post.slug} />}
          {ARTIGOS_COM_LINK_CICLO.includes(post.slug) && <LinkFerramentaCiclo slug={post.slug} />}
          {ARTIGOS_COM_LINK_SIMULADOR.includes(post.slug) && <LinkFerramentaSimulador slug={post.slug} />}
          {ARTIGOS_COM_LINK_SIMULADOR_MASSA.includes(post.slug) && <LinkFerramentaSimulador slug={post.slug} qual="massa" />}
          {ARTIGOS_COM_LINK_SHAPE12.includes(post.slug) && <LinkFerramentaSimulador slug={post.slug} qual="shape12" />}
          {ARTIGOS_COM_LINK_FIM_DE_SEMANA.includes(post.slug) && <LinkFerramentaSimulador slug={post.slug} qual="fimDeSemana" />}
          {ARTIGOS_COM_LINK_PREVISOR_SS.includes(post.slug) && <LinkFerramentaSimulador slug={post.slug} qual="saoSilvestre" />}
          {/* Conversor de mg/mL: convite, nunca embed. Uma seringa desenhada
              dentro de um artigo sobre um medicamento daria a impressão de que
              o texto ensina a medir AQUELE medicamento — e a ferramenta é
              agnóstica à substância de propósito. */}
          {CONVERSOR_NO_AR && ARTIGOS_COM_LINK_CONCENTRACAO.includes(post.slug) && <LinkFerramentaConcentracao slug={post.slug} />}

          {/* O teste de mobilidade entra como CONVITE, não embutido: ele tem
              cinco telas e pede a pessoa de pé, o que não combina com quem
              está lendo. Componente de servidor, zero JavaScript. */}
          <ConviteMobilidade slug={post.slug} />

          {/* O caminho, para quem terminou de ler um artigo de começo: a dor
              dele não é uma conta, é não saber a ordem das coisas. Renderiza
              nada fora do registro editorial. */}
          <BlocoCaminho slug={post.slug} />

          {/* O vídeo das páginas de atendimento, também nos artigos locais. */}
          {ARTIGOS_LOCAIS_COM_VIDEO_RECOMECAR.includes(post.slug) && <VideoRecomecar />}

          {/* O tutorial do FitChef nos artigos que embutem o Monte seu Cardápio,
              só quando o artigo não tem vídeo nenhum. Regra do Montinho (22/10/2026):
              artigo com vídeo dele fica como está; vídeo de terceiro é trocado pelo
              do FitChef no próprio texto (lib/blog.ts), e aí este bloco não entra. */}
          {ARTIGOS_COM_CALCULADORA_CARDAPIO.includes(post.slug) && !/youtube(?:-nocookie)?\.com\/embed\//.test(post.content) && <VideoFitChef slug={post.slug} />}
          {ARTIGOS_COM_CALCULADORA_TDEE.includes(post.slug) && !/youtube(?:-nocookie)?\.com\/embed\//.test(post.content) && <VideoTdee slug={post.slug} />}
          {ARTIGOS_COM_VIDEO_APP_FIM.includes(post.slug) && !/youtube(?:-nocookie)?\.com\/embed\//.test(post.content) && <VideoApp variante="presencial" onde={`artigo-${post.slug}`} />}
          {/* Convite do app (30 dias grátis) nos artigos em que ele resolve o problema
              do leitor (lib/app-convite.ts). Componente: não mexe no updatedAt. */}
          {ARTIGOS_COM_CONVITE_APP.includes(post.slug) && <ConviteApp variante="artigo" onde={`artigo-${post.slug}`} />}

          {/* Video */}
          {post.slug === "como-prevenir-lesoes-no-treino" && (
            <div className="mt-16 pt-10 border-t border-white/10">
              <h2
                className="text-2xl font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-titulo), Georgia, serif" }}
              >
                5 Dicas para acabar com dores no lombar
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Além de acompanhar meus alunos presencialmente e online, também compartilho dicas práticas de treino, emagrecimento e hipertrofia. Assista ao vídeo abaixo para conhecer um pouco mais do meu trabalho.
              </p>
              <YoutubeShortEmbed videoId="MrfzaQWFqPs" title="5 Dicas para acabar com dores no lombar — Montinho Personal Trainer" />
            </div>
          )}

          {/* Nota de método: fecha o conteúdo com a filosofia antes de qualquer
              próxima ação. Só em artigos que de fato dão orientação — o
              cluster vem do mesmo classificador que escolhe o CTA. */}
          <CartoesAfiliado slug={post.slug} />

          {clusterRecebeNota(cta.cluster) && <NotaMetodo chave={post.slug} cluster={cta.cluster} />}

          {/* As perguntas do artigo, para quem LÊ.
              Elas sempre existiram: 3.853 delas, em 834 artigos, escritas com
              resposta de verdade — e saíam só no JSON-LD acima, apostando no
              rich result de FAQ que o Google restringiu a sites de governo e
              saúde em 2023. Ou seja: conteúdo escrito, publicado e invisível.

              Vem ANTES do Pergunte de propósito. A ordem responde primeiro o
              que já está respondido, e só então oferece perguntar outra coisa
              — o contrário desperdiça a pergunta de quem teria achado a
              resposta dois parágrafos abaixo. */}
          {post.faq && post.faq.length > 0 && (
            <section className="mt-16 pt-10 border-t border-white/10">
              <h2
                className="text-2xl font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-titulo), Georgia, serif" }}
              >
                Perguntas frequentes
              </h2>
              <FAQ itens={post.faq} placement={`artigo-${post.slug}`} />
            </section>
          )}

          {/* Dedupe: o embed do Pergunte só aparece quando o CTA do meio já
              não leva para lá — senão seriam duas caixas pedindo a mesma ação
              no mesmo artigo. */}
          {cta.mid?.primary.destination !== "ask" && (
            <div className="mt-14">
              <AskEmbed context={{ slug: post.slug, title: post.title, category: post.category }} />
            </div>
          )}

          {/* Fim do artigo: quem leu até aqui achou útil, e é a hora em que
              "isso serve para o fulano" acontece de verdade. Fica antes da
              caixa do autor e do CTA comercial, sem competir com nenhum. */}
          <div className="mt-14">
            <BlocoCompartilhar
              contexto="article"
              titulo={post.title}
              caminho={`/blog/${post.slug}`}
              local="article_end"
              pergunta="Esse conteúdo te ajudou? Mande para quem também precisa."
            />
          </div>

          {/* Author box */}
          <div className="mt-16 pt-8 border-t border-white/10 flex items-start gap-5">
            <div
              className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
              aria-hidden="true"
            >
              M
            </div>
            <div>
              <p className="text-white font-semibold mb-1">{post.author}</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Personal Trainer especialista em emagrecimento e transformação corporal. Atendimento presencial em Alphaville (Barueri e Santana de Parnaíba) e online em todo o Brasil.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 pt-10 border-t border-white/10">
            <div className="bg-white/[0.03] border border-white/10 px-8 py-7">
              <h2
                className="text-lg font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-titulo), Georgia, serif" }}
              >
                Quer transformar seu corpo?
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">
                Se você chegou até aqui, provavelmente está buscando uma forma segura e eficiente de emagrecer ou transformar seu corpo.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">
                Se deseja um acompanhamento individualizado com um{" "}
                <strong className="text-white font-semibold">Personal Trainer em Alphaville</strong>{" "}
                ou uma{" "}
                <strong className="text-white font-semibold">Consultoria Online</strong>,
                estou pronto para ajudar você a conquistar resultados reais, respeitando sua rotina e seus objetivos.
              </p>
              <p className="text-gray-300 text-xs leading-relaxed mb-3">
                Não sabe qual estratégia faz mais sentido para a sua rotina?{" "}
                <Link href="/diagnostico" className="underline underline-offset-2 decoration-1 hover:text-white transition-colors">
                  Faça o Diagnóstico Montinho
                </Link>{" "}
                — gratuito, leva 1–2 minutos.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Para saber mais,{" "}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold italic underline underline-offset-2 decoration-1 transition-opacity duration-200 hover:opacity-70"
                  style={{ color: "#BA9E50" }}
                >
                  clique aqui
                </a>
                .
              </p>
            </div>
          </div>

          {/* Fontes preferidas do Google.
              Vem DEPOIS do CTA comercial de propósito. Retenção e conversão
              têm objetivos diferentes, e quando disputam o mesmo espaço quem
              perde é a conversão. A hierarquia aqui é visual, não só verbal:
              o CTA comercial é uma caixa; este é uma linha. */}
          <div className="mt-10">
            <PreferredSourceCTA placement="article_end" pageType="article" />
          </div>
        </div>
      </article>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 border-t border-white/10" style={{ background: "#0d0d0d" }}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-xl font-bold text-white mb-8"
              style={{ fontFamily: "var(--font-titulo), Georgia, serif" }}
            >
              Artigos relacionados
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="border border-white/10 p-6 hover:border-white/30 transition-colors duration-200 group block"
                >
                  <span className="text-xs text-gray-400 tracking-wide uppercase">{rp.category}</span>
                  <h3
                    className="text-white font-semibold mt-2 mb-2 group-hover:text-gray-200 transition-colors"
                    style={{ fontFamily: "var(--font-titulo), Georgia, serif" }}
                  >
                    {rp.title}
                  </h3>
                  <p className="text-gray-400 text-xs">{rp.readTime} de leitura</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
