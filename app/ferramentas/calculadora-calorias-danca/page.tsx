import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/blog";
import { aplicativoSchema } from "@/lib/ferramentas/schema";
import FAQ, { type ItemFAQ } from "@/components/ui/FAQ";
import Compartilhar from "@/components/share/Compartilhar";
import CalculadoraDanca from "@/components/danca/CalculadoraDanca";
import { ritmo } from "@/lib/caminhada";
import { MET_BAIXO as ZUMBA_BAIXO, MET_ALTO as ZUMBA_ALTO } from "@/lib/zumba";
import {
  ESTILOS,
  FONTES_DANCA,
  FONTE_COMPENDIO_DANCA,
  NOTA_SEM_PERDA_LOCALIZADA,
  PESO_PADRAO,
  arredondaKcal,
  calcula,
  estilo,
  kgPorMes,
  tabelaEstilos,
} from "@/lib/danca";

/**
 * A página da Calculadora de Calorias na Dança.
 *
 * O `danca-emagrece` pergunta "qualquer ritmo vale?" e responde por
 * estilo. Esta página faz a conta com o peso de quem pergunta e compara
 * todos os ritmos no mesmo tempo — e diz, estilo por estilo, o que é
 * medida do Compêndio e o que é encaixe.
 *
 * Os números fixos existem porque o robô não digita peso.
 */

const CAMINHO = "/ferramentas/calculadora-calorias-danca";

export const metadata: Metadata = {
  title: "Dança Queima Quantas Calorias? Calculadora por Ritmo",
  description:
    "Quantas calorias o seu ritmo gasta — forró, salão, ballet, funk ou samba no pé — com o seu peso, comparado com todos os outros ritmos no mesmo tempo.",
  alternates: { canonical: `${SITE_URL}${CAMINHO}` },
  openGraph: {
    title: "Calculadora de Calorias na Dança | Montinho Personal Trainer",
    description:
      "Qualquer ritmo emagrece igual? Calcule o seu — forró, salão, ballet, funk, samba no pé — e compare com os outros no mesmo tempo.",
    url: `${SITE_URL}${CAMINHO}`,
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
};

const appSchema = aplicativoSchema({
  nome: "Calculadora de Calorias na Dança",
  descricao:
    "Estima o gasto calórico da dança por estilo — salão, forró, ballet, dança de academia e samba no pé — a partir do peso e do tempo, compara todos os ritmos no mesmo tempo e converte a frequência semanal em quilos por mês.",
  caminho: CAMINHO,
  categoria: "HealthApplication",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Ferramentas", item: `${SITE_URL}/ferramentas` },
    { "@type": "ListItem", position: 3, name: "Calculadora de Calorias na Dança", item: `${SITE_URL}${CAMINHO}` },
  ],
};

const TAB = tabelaEstilos(60);
const L = (id: string) => TAB.find((l) => l.estilo.id === id)!;
const FORRO = calcula(PESO_PADRAO, 60, estilo("forro").met);
const FORRO_3X = kgPorMes(FORRO, 3);
const ACAD = estilo("academia");
const ACAD_MIN = [20, 30, 60, 120].map((m) => ({ m, kcal: calcula(PESO_PADRAO, m, ACAD.met).kcal }));
const FORRO_7X = kgPorMes(FORRO, 7);
const ACAD_EXTRA = [10, 15, 40, 180].map((m) => ({ m, kcal: calcula(PESO_PADRAO, m, ACAD.met).kcal }));
const CAM_MOD = ritmo("moderado");
const CAM_RAP = ritmo("rapido");
/** Minutos para um alvo de kcal num estilo, para o peso padrão. */
const minPara = (alvo: number, met: number) => Math.round(alvo / (calcula(PESO_PADRAO, 1, met).kcal));
const ACAD_30 = calcula(PESO_PADRAO, 30, ACAD.met);
const BALLET = estilo("ballet");
const mil = (n: number) => n.toLocaleString("pt-BR");
const metF = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const kg = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const kc = (n: number) => arredondaKcal(n).toLocaleString("pt-BR");

const faq: ItemFAQ[] = [
  {
    question: "Qual dança queima mais calorias?",
    answer: `As mais intensas e contínuas: funk, hip hop e samba no pé, cerca de ${mil(L("academia").kcal70)} kcal por hora para ${PESO_PADRAO} kg. Forró fica perto de ${mil(L("forro").kcal70)} kcal, e a dança de salão lenta, como valsa e bolero, perto de ${mil(L("salao").kcal70)} kcal. Mas o ritmo que emagrece mais é o que você repete toda semana.`,
  },
  {
    question: "20, 30 minutos, 1 ou 2 horas de dança queimam quantas calorias?",
    answer: `Numa aula de dança de academia (ritmos, FitDance), para ${PESO_PADRAO} kg: ${ACAD_MIN.map((x) => `${x.m} min ≈ ${kc(x.kcal)} kcal`).join("; ")}. Em ritmos mais leves, como dança de salão, o gasto é menor; a tabela por estilo mostra a diferença.`,
  },
  {
    question: "10, 15, 40 minutos e 3 horas de dança queimam quantas calorias?",
    answer: `Em dança de academia (funk, hip hop, fitdance), para ${PESO_PADRAO} kg: ${ACAD_EXTRA.map((x) => `${x.m >= 60 ? `${x.m / 60} horas` : `${x.m} min`} ≈ ${kc(x.kcal)} kcal`).join("; ")}. Estilos mais leves gastam menos no mesmo tempo; a calculadora faz a conta para o seu peso e o seu estilo.`,
  },
  {
    question: "Uma aula de dança queima quantas calorias?",
    answer: `Depende do estilo. Uma aula de 1 hora de ballet ou jazz, com explicação no meio, gasta cerca de ${kc(calcula(PESO_PADRAO, 60, BALLET.met).kcal)} kcal para ${PESO_PADRAO} kg; uma aula de dança de academia, sem parar, cerca de ${kc(calcula(PESO_PADRAO, 60, ACAD.met).kcal)} kcal. Aula com muita pausa para aprender o passo fica abaixo disso.`,
  },
  {
    question: "O que emagrece mais, dançar ou caminhar?",
    answer: `Por minuto, dança de academia (${metF(ACAD.met)} METs) gasta mais que caminhada moderada a ${CAM_MOD.velocidade} km/h (${metF(CAM_MOD.met)} METs) e mais que caminhada rápida a ${CAM_RAP.velocidade} km/h (${metF(CAM_RAP.met)} METs). Dança de salão lenta (${metF(estilo("salao").met)} METs) gasta menos que as duas. No fim, emagrece mais a que você consegue fazer mais vezes por semana.`,
  },
  {
    question: "Quanto tempo de dança é preciso para queimar 400 calorias?",
    answer: `Para ${PESO_PADRAO} kg, cerca de ${minPara(400, ACAD.met)} minutos de dança de academia, ${minPara(400, estilo("forro").met)} minutos de forró ou sertanejo e ${minPara(400, estilo("salao").met)} minutos de dança de salão lenta. Quem pesa mais chega lá antes.`,
  },
  {
    question: "Dá para queimar 500 calorias em 30 minutos dançando?",
    answer: `Para a maioria das pessoas, não. Meia hora de dança de academia, o estilo mais intenso da calculadora, dá cerca de ${kc(ACAD_30.kcal)} kcal para ${PESO_PADRAO} kg. Os números de 500 ou 800 kcal por aula que circulam costumam vir de sessões longas ou de pessoas bem mais pesadas.`,
  },
  {
    question: "A zumba ajuda a emagrecer?",
    answer: `Ajuda como qualquer atividade que você repete: a calculadora de zumba do site usa de ${metF(ZUMBA_BAIXO)} a ${metF(ZUMBA_ALTO)} METs, as entradas de aeróbica de baixo e de alto impacto do Compêndio 2011, dependendo de quantas músicas têm salto. A calculadora de calorias da zumba, aqui no site, faz a conta pela sua aula.`,
  },
  {
    question: "Dançar 1 hora por dia ajuda a emagrecer? Quantos quilos?",
    answer: `Ajuda: uma hora de forró todo dia soma até cerca de ${kg(FORRO_7X)} kg de gordura por mês para ${PESO_PADRAO} kg, pela conta linear, se a alimentação não subir junto. Na prática o ritmo é menor, porque o corpo compensa em parte. Dança emagrece mais que academia? Não necessariamente: o que decide é o déficit, e a musculação ajuda a manter músculo.`,
  },
  {
    question: "Dança do ventre, K-pop e dança em casa gastam quantas calorias?",
    answer: "Dependem da intensidade, não do nome do estilo. Coreografias animadas de K-pop, TikTok ou dança em casa se aproximam de uma aula de ritmos; dança do ventre em ritmo moderado fica entre o salão lento e o forró (o Compêndio 2011 dá 4,5 METs para dança étnica, que inclui a do ventre). Escolha na calculadora o estilo de intensidade parecida.",
  },
  {
    question: "Quem tem hérnia de disco pode fazer dança do ventre?",
    answer: "Muita gente com hérnia de disco dança bem, mas os movimentos de quadril e coluna precisam ser liberados pelo médico ou fisioterapeuta que acompanha você. Pare se a dor irradiar para a perna.",
  },
  {
    question: "Forró emagrece?",
    answer: `Ajuda. Uma hora de forró gasta cerca de ${kc(FORRO.kcal)} kcal para ${PESO_PADRAO} kg. Três noites por semana somam, só da dança, no máximo ${kg(FORRO_3X)} kg de gordura por mês — o resto vem da alimentação. O Compêndio não mede forró; ele entra como dança de salão rápida.`,
  },
  {
    question: "Samba no pé queima quantas calorias?",
    answer: `Cerca de ${mil(L("samba").kcal70)} kcal por hora para ${PESO_PADRAO} kg, pela entrada de dança geral. É o valor mais próximo, não uma medida própria: o samba que o Compêndio mede é o de salão, junto com valsa e tango, a ${metF(estilo("salao").met)} METs.`,
  },
  {
    question: "Dança de salão emagrece?",
    answer: `Emagrece pouco. Valsa, bolero e tango ficam perto de ${mil(L("salao").kcal70)} kcal por hora para ${PESO_PADRAO} kg — menos que uma caminhada rápida. O ganho da dança de salão é outro: equilíbrio, coordenação e um compromisso semanal que muita gente não abandona.`,
  },
  {
    question: "Ballet fitness emagrece?",
    answer: `Gasta cerca de ${mil(L("ballet-fitness").kcal70)} kcal por hora para ${PESO_PADRAO} kg, e ainda trabalha força de perna e de core com a barra. Uma aula de ballet de técnica, com explicação e pausas, fica perto de ${mil(L("ballet").kcal70)} kcal.`,
  },
  {
    question: "Dançar afina a barriga?",
    answer: NOTA_SEM_PERDA_LOCALIZADA,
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

export default function CalculadoraDancaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="py-14 bg-black border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-5" style={{ color: "#BA9E50" }}>Gratuita · sem cadastro</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5" style={h}>
            Calculadora de Calorias na Dança
          </h1>
          <Compartilhar contexto="tool" titulo="Calculadora de Calorias na Dança" caminho={CAMINHO} local="tool_top" ferramenta="danca" aparencia="discreto" className="mb-5" />
          <p className="text-gray-300 text-lg leading-relaxed">
            Quanto o seu ritmo gasta com o seu peso — e como ele se compara aos outros no mesmo tempo.
          </p>
        </div>
      </section>

      <section className="py-10 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalculadoraDanca placement="calculadora-calorias-danca" />
        </div>
      </section>

      <section className="py-16 border-t border-white/10" style={{ background: "#0d0d0d" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Quantas calorias cada ritmo queima?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">Uma hora dançando de verdade, para 70 e 90 kg:</p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border-collapse">
                <caption className="sr-only">Gasto estimado em uma hora de dança por estilo, para 70 e 90 kg</caption>
                <thead>
                  <tr className="border-b border-white/20">
                    <th scope="col" className={th}>Ritmo</th>
                    <th scope="col" className={th}>METs</th>
                    <th scope="col" className={th}>70 kg</th>
                    <th scope="col" className="text-left text-gray-400 font-medium py-2.5">90 kg</th>
                  </tr>
                </thead>
                <tbody>
                  {[...TAB].sort((a, b) => b.kcal70 - a.kcal70).map((l) => (
                    <tr key={l.estilo.id} className="border-b border-white/10">
                      <td className="text-gray-300 py-2.5 pr-4">{l.estilo.nome}{l.estilo.encaixe ? " *" : ""}</td>
                      <td className="text-gray-400 py-2.5 pr-4 tabular-nums">{metF(l.estilo.met)}</td>
                      <td className="text-white py-2.5 pr-4 font-medium tabular-nums">≈ {mil(l.kcal70)} kcal</td>
                      <td className="text-gray-300 py-2.5 tabular-nums">≈ {mil(l.kcal90)} kcal</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-400 text-sm">
              * Sem medida própria no Compêndio, encaixado na entrada mais próxima. Zumba tem{" "}
              <Link href="/ferramentas/calculadora-calorias-zumba" className={ln}>calculadora própria</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>O que é medida e o que é encaixe</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              O Compêndio de Atividades Físicas mede dança de salão lenta e rápida, ballet e dança geral (discoteca, folclórica). Não mede forró,
              funk nem samba no pé. Em vez de inventar um número para cada um, a calculadora usa a entrada mais próxima e diz
              isso ao lado do estilo:
            </p>
            <ul className="space-y-2 text-gray-300 leading-relaxed list-disc pl-5">
              {ESTILOS.filter((e) => e.encaixe).map((e) => (
                <li key={e.id}><strong className="text-white">{e.nome}:</strong> {e.encaixe}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Dança emagrece quantos quilos?</h2>
            <p className="text-gray-300 leading-relaxed">
              Só da dança, pouco. Três horas de forró por semana somam no máximo {kg(FORRO_3X)} kg de gordura por mês para{" "}
              {PESO_PADRAO} kg. O{" "}
              <Link href="/blog/danca-emagrece" className={ln}>artigo sobre dança e emagrecimento</Link> explica por que isso
              não diminui a dança: o maior trunfo dela não é a caloria, é a adesão — e é a alimentação, junto, que faz o resto.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Como calculamos</h2>
            <div className="border border-white/15 p-4 font-mono text-sm text-gray-300 mb-4 overflow-x-auto">
              <p>kcal/min = MET × 3,5 × peso (kg) ÷ 200</p>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Os METs vêm do {FONTE_COMPENDIO_DANCA.rotuloCurto}, que {FONTE_COMPENDIO_DANCA.resumo} Os quilos saem do gasto
              líquido da semana, a 7.700 kcal por quilo de gordura, e são teto: o corpo compensa parte do gasto.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Revisado em 23 de setembro de 2026 por <Link href="/minha-historia" className={ln}>Montinho</Link>, personal
              trainer em Alphaville. Estimativas de gasto energético, não orientação médica.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-5" style={h}>Perguntas frequentes</h2>
            <FAQ itens={faq} placement="ferramenta-danca" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-3" style={h}>Referências</h3>
            <ul className="space-y-2 text-sm text-gray-400 leading-relaxed">
              {FONTES_DANCA.map((f) => (
                <li key={f.rotulo}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className={ln}>{f.rotulo}</a> — {f.resumo}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-3" style={h}>Leia também</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/blog/danca-emagrece" className={ln}>Dança emagrece? Qualquer ritmo vale? Calorias por estilo</Link></li>
              <li><Link href="/ferramentas/calculadora-calorias-zumba" className={ln}>Calculadora de Calorias na Zumba — com as músicas com e sem salto</Link></li>
              <li><Link href="/ferramentas/calculadora-calorias-atividades" className={ln}>Calculadora de Calorias por Atividade — escada e bicicleta</Link></li>
              <li><Link href="/ferramentas/calculadora-tmb-tdee" className={ln}>Calculadora de TMB e TDEE — o gasto do seu dia inteiro</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
