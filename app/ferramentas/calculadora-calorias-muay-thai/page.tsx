import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/blog";
import { aplicativoSchema } from "@/lib/ferramentas/schema";
import { FECHAMENTO_COMPARACAO } from "@/lib/filosofia";
import FAQ, { type ItemFAQ } from "@/components/ui/FAQ";
import Compartilhar from "@/components/share/Compartilhar";
import CalculadoraMuayThai from "@/components/muaythai/CalculadoraMuayThai";
import { aula as aulaBoxe, FONTE_COMPENDIO_BOXE } from "@/lib/boxe";
import { metDoRitmo } from "@/lib/corrida";
import {
  DESCANSO_PADRAO,
  FONTES_MUAY,
  FONTE_COMPENDIO_MUAY,
  MET_DESCANSO,
  MET_ROUND,
  MET_TECNICA,
  NOTA_SEM_PERDA_LOCALIZADA,
  PESO_PADRAO,
  ROUNDS_PADRAO,
  ROUND_PADRAO,
  arredondaKcal,
  calcula,
  horaSemParar,
  kcalPorMinuto,
  kcalPorRoundExtra,
  kgPorMes,
  tabelaCenarios,
  tabelaHora,
  kgTeto,
} from "@/lib/muaythai";

/**
 * A página da Calculadora de Calorias no Muay Thai.
 *
 * As buscas ("muay thai calorias por hora", "1 hora de muay thai queima
 * quantas calorias", "muay thai emagrece quantos quilos por semana", "qual
 * arte marcial queima mais") pedem número por hora e por aula. A visão por
 * IA do Google repete 500 a 1.000 kcal por hora; a conta pelo Compêndio
 * mostra por que esse teto só existe numa hora inteira no ritmo dos rounds fortes.
 */

const CAMINHO = "/ferramentas/calculadora-calorias-muay-thai";

export const metadata: Metadata = {
  title: "Muay Thai Queima Quantas Calorias? Por Hora e Por Aula",
  description:
    "Quantas calorias o muay thai queima por hora e por aula, com o seu peso: técnica, rounds de manopla e sparring. Quanto emagrece por semana e qual luta gasta mais.",
  alternates: { canonical: `${SITE_URL}${CAMINHO}` },
  openGraph: {
    title: "Calculadora de Calorias no Muay Thai | Montinho Personal Trainer",
    description:
      "Duração da aula e número de rounds fortes: veja quanto o treino de muay thai gastou com o seu peso.",
    url: `${SITE_URL}${CAMINHO}`,
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
};

const appSchema = aplicativoSchema({
  nome: "Calculadora de Calorias no Muay Thai",
  descricao:
    "Estima o gasto calórico de uma aula de muay thai a partir do peso, da duração da aula e do número e duração dos rounds fortes, separando técnica, rounds e descanso, e converte a frequência semanal em quilos por mês.",
  caminho: CAMINHO,
  categoria: "HealthApplication",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Ferramentas", item: `${SITE_URL}/ferramentas` },
    { "@type": "ListItem", position: 3, name: "Calculadora de Calorias no Muay Thai", item: `${SITE_URL}${CAMINHO}` },
  ],
};

const TAB = tabelaCenarios();
const HORA = tabelaHora();
const H70 = HORA.find((l) => l.peso === PESO_PADRAO)!;
const H90 = HORA.find((l) => l.peso === 90)!;
const TIPICA = calcula(PESO_PADRAO, 60, ROUNDS_PADRAO, ROUND_PADRAO, DESCANSO_PADRAO)!;
const EXTRA = kcalPorRoundExtra(PESO_PADRAO, ROUND_PADRAO, DESCANSO_PADRAO);
const TRES = kgPorMes(TIPICA, 3);
const SEMANA3 = (TRES * 12) / 52;
const MEIA_HORA = calcula(PESO_PADRAO, 30, 3, ROUND_PADRAO, DESCANSO_PADRAO)!;
const DUAS_HORAS = calcula(PESO_PADRAO, 120, ROUNDS_PADRAO * 2, ROUND_PADRAO, DESCANSO_PADRAO)!;
const QUARENTA = calcula(PESO_PADRAO, 40, 4, ROUND_PADRAO, DESCANSO_PADRAO)!;
const INICIANTE = calcula(PESO_PADRAO, 60, 2, ROUND_PADRAO, DESCANSO_PADRAO)!;
const SPAR_BOXE = aulaBoxe("sparring");
const SACO_BOXE = aulaBoxe("saco");
const PESO_600 = Math.round((600 / TIPICA.kcal) * PESO_PADRAO);
const CORRIDA_8 = metDoRitmo(8).met;
const MIN_500 = Math.round(500 / (TIPICA.kcal / 60));
const mil = (n: number) => n.toLocaleString("pt-BR");
const metF = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const kg = kgTeto;
const g = (n: number) => Math.round(n * 1000).toLocaleString("pt-BR");
const kc = (n: number) => arredondaKcal(n).toLocaleString("pt-BR");

const faq: ItemFAQ[] = [
  {
    question: "1 hora de muay thai queima quantas calorias?",
    answer: `Para ${PESO_PADRAO} kg, uma aula de uma hora com ${ROUNDS_PADRAO} rounds fortes gasta cerca de ${mil(H70.tipica)} kcal; só técnica, cerca de ${mil(H70.tecnica)} kcal. Com 90 kg, a aula típica fica perto de ${mil(H90.tipica)} kcal. Uma hora inteira no ritmo dos rounds fortes, sem pausa, chegaria a ${kc(horaSemParar(PESO_PADRAO))} kcal, mas nenhuma aula real é assim.`,
  },
  {
    question: "Muay thai queima de 600 a 1.000 calorias por hora?",
    answer: `Os 600 aparecem numa aula com ${ROUNDS_PADRAO} rounds fortes para quem pesa uns ${PESO_600} kg; com ${PESO_PADRAO} kg, a mesma aula fica perto de ${mil(H70.tipica)} kcal. Os 1.000, quase nunca: para ${PESO_PADRAO} kg, nem uma hora inteira no ritmo dos rounds fortes chega lá (≈ ${kc(horaSemParar(PESO_PADRAO))} kcal). Os 1.000 kcal supõem uma pessoa pesada em esforço máximo o tempo todo, sem técnica nem descanso.`,
  },
  {
    question: "Muay thai emagrece quantos quilos por semana?",
    answer: `Só do treino, pouco: três aulas típicas por semana somam cerca de ${g(SEMANA3)} g de gordura por semana (≈ ${kg(TRES)} kg por mês) para ${PESO_PADRAO} kg, pela conta linear, que é teto. O resto vem da alimentação e da constância.`,
  },
  {
    question: "Muay thai queima muitas calorias?",
    answer: `Nos rounds fortes, sim: o Compêndio de Atividades Físicas dá ${metF(MET_ROUND)} METs às artes marciais em ritmo moderado, e cita o muay thai pelo nome. A aula inteira gasta menos, porque boa parte dela é técnica (${metF(MET_TECNICA)} METs) e descanso.`,
  },
  {
    question: "Qual é a arte marcial que mais queima calorias?",
    answer: `Minuto a minuto, muay thai e jiu-jitsu nos rounds (${metF(MET_ROUND)} METs, artes marciais em ritmo moderado) ficam acima do sparring de boxe (${metF(SPAR_BOXE.met)}) e do saco de pancada (${metF(SACO_BOXE.met)}, valores do boxe na edição de 2024 do Compêndio). Numa aula real, a diferença entre as lutas diminui: pesa mais quantos rounds fortes você faz e quantas vezes treina na semana.`,
  },
  {
    question: "O que emagrece mais, academia ou muay thai?",
    answer:
      "Por hora, uma aula de muay thai gasta mais que uma sessão comum de musculação. Mas a musculação preserva músculo enquanto você emagrece, e protege joelho, quadril e ombro nos chutes. O melhor é combinar os dois; se tiver de escolher, fique com o que você consegue manter.",
  },
  {
    question: "O muay thai define o corpo?",
    answer:
      "Ajuda a perder gordura, e perder gordura é o que deixa o músculo aparecer. Para ter músculo para mostrar, a musculação faz o trabalho que o muay thai não faz sozinho. Em quanto tempo depende do ponto de partida e da alimentação, não da luta.",
  },
  {
    question: "30 minutos de muay thai queimam quantas calorias?",
    answer: `Para ${PESO_PADRAO} kg, um treino de 30 minutos com 3 rounds fortes gasta cerca de ${kc(MEIA_HORA.kcal)} kcal. Duas horas de treino, com ${ROUNDS_PADRAO * 2} rounds fortes, chegam a cerca de ${kc(DUAS_HORAS.kcal)} kcal. Mude o tempo e os rounds na calculadora para ver o seu caso.`,
  },
  {
    question: "Em quanto tempo o muay thai emagrece e define o corpo?",
    answer: `Com três aulas por semana e alimentação ajustada, a roupa costuma mudar em 2 a 3 meses; só do treino, o teto é perto de ${kg(TRES)} kg de gordura por mês para ${PESO_PADRAO} kg. A definição aparece quando a gordura baixa o bastante para o músculo ficar visível, e por isso o prazo depende mais do ponto de partida e da alimentação do que da luta.`,
  },
  {
    question: "Quais os benefícios do muay thai?",
    answer: "Condicionamento cardiovascular, coordenação, força de tronco e pernas, e muita gente relata alívio de estresse por descarregar a energia no saco. Para mulheres, os benefícios são os mesmos, com o bônus de aprender defesa pessoal. Para crianças, disciplina e coordenação, desde que a academia tenha turma infantil e controle de contato.",
  },
  {
    question: "Quais as desvantagens do muay thai?",
    answer: "Risco de lesão em canela, joelho, quadril e punho, principalmente no começo e no sparring; e o impacto dos golpes, que pede proteção e um professor que controle o contato. Também não constrói tanto músculo quanto a musculação. Combinar os dois e aumentar a intensidade aos poucos resolve a maior parte disso.",
  },
  {
    question: "Muay thai perde barriga?",
    answer: NOTA_SEM_PERDA_LOCALIZADA,
  },
  {
    question: "40 minutos de muay thai queimam quantas calorias?",
    answer: `Para ${PESO_PADRAO} kg, um treino de 40 minutos com 4 rounds fortes gasta cerca de ${kc(QUARENTA.kcal)} kcal. Com menos rounds e mais técnica, o número cai; ajuste na calculadora.`,
  },
  {
    question: "Quantas calorias gasta uma aula de muay thai para iniciante?",
    answer: `Menos que a aula de quem já treina, porque o iniciante passa mais tempo aprendendo a técnica e faz menos rounds fortes. Para ${PESO_PADRAO} kg, uma hora com 2 rounds fica perto de ${kc(INICIANTE.kcal)} kcal — contra cerca de ${mil(H70.tipica)} kcal com ${ROUNDS_PADRAO} rounds.`,
  },
  {
    question: "Fazer muay thai 3 vezes por semana emagrece?",
    answer: `Ajuda. Três aulas típicas por semana somam, só do treino, até cerca de ${kg(TRES)} kg de gordura por mês para ${PESO_PADRAO} kg, pela conta linear, que é teto. O que decide o resultado é a alimentação junto e a constância por meses.`,
  },
  {
    question: "Quantas vezes por semana fazer muay thai?",
    answer: "Duas a três aulas por semana é o que a maioria consegue manter no começo, com dia de descanso entre elas para canela, joelho e ombro se recuperarem. Somar musculação em outros dias protege as articulações e preserva músculo.",
  },
  {
    question: "Muay thai afina a cintura ou define o corpo feminino?",
    answer: `${NOTA_SEM_PERDA_LOCALIZADA} O que o muay thai faz é aumentar o gasto calórico; com alimentação ajustada, a gordura do corpo todo baixa — cintura incluída. Para ganhar forma, a musculação completa o trabalho.`,
  },
  {
    question: "Muay thai ou corrida: qual queima mais calorias?",
    answer: `No round forte, o muay thai (${metF(MET_ROUND)} METs) gasta mais por minuto que correr a 8 km/h (≈ ${metF(CORRIDA_8)}, pela equação de corrida do ACSM). Na hora inteira, a corrida contínua ganha: cerca de ${kc(kcalPorMinuto(CORRIDA_8, PESO_PADRAO) * 60)} kcal para ${PESO_PADRAO} kg, contra cerca de ${mil(H70.tipica)} da aula com ${ROUNDS_PADRAO} rounds, que tem técnica e descanso.`,
  },
  {
    question: "Boxe ou muay thai: qual emagrece mais?",
    answer: `Numa hora de aula, o muay thai com ${ROUNDS_PADRAO} rounds fortes gasta cerca de ${mil(H70.tipica)} kcal para ${PESO_PADRAO} kg; a aula de boxe no saco, cerca de ${kc(kcalPorMinuto(SACO_BOXE.met, PESO_PADRAO) * 60)}. A diferença existe, mas é pequena perto do que decide o resultado: quantas vezes por semana você treina e a alimentação.`,
  },
  {
    question: "Quanto tempo de muay thai para queimar 500 calorias?",
    answer: `Para ${PESO_PADRAO} kg, cerca de ${MIN_500} minutos de aula no ritmo de ${ROUNDS_PADRAO} rounds fortes por hora. Quem pesa mais chega lá antes; com menos rounds e mais técnica, demora mais.`,
  },
  {
    question: "Como calcular as calorias do muay thai?",
    answer: `Multiplique o MET por 3,5 e pelo seu peso e divida por 200: dá kcal por minuto. O round forte vale ${metF(MET_ROUND)} METs, a técnica ${metF(MET_TECNICA)} e o descanso ${metF(MET_DESCANSO)}. Some cada parte pelos minutos que ela ocupou na aula; é o que a calculadora faz.`,
  },
  {
    question: "Como gastar mais calorias no muay thai?",
    answer: `Mais rounds fortes ajudam pouco: cada round a mais no lugar de técnica soma cerca de ${kc(EXTRA)} kcal para ${PESO_PADRAO} kg. O que mais rende é treinar mais vezes na semana, não se matar numa aula só.`,
  },
  {
    question: "Muay thai em casa queima as mesmas calorias?",
    answer: "Queima o mesmo por minuto quando o esforço é o mesmo. A diferença costuma estar na intensidade: sem parceiro, sem saco e sem professor marcando o ritmo, os rounds fortes tendem a ser menos e mais leves. Na calculadora, coloque os rounds que você realmente faz.",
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

export default function CalculadoraMuayThaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="py-14 bg-black border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-5" style={{ color: "#BA9E50" }}>Gratuita · sem cadastro</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5" style={h}>
            Calculadora de Calorias no Muay Thai
          </h1>
          <Compartilhar contexto="tool" titulo="Calculadora de Calorias no Muay Thai" caminho={CAMINHO} local="tool_top" ferramenta="muaythai" aparencia="discreto" className="mb-5" />
          <p className="text-gray-300 text-lg leading-relaxed">
            Quanto a sua aula gastou, separando a técnica dos rounds de manopla, saco e sparring.
          </p>
        </div>
      </section>

      <section className="py-10 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalculadoraMuayThai placement="calculadora-calorias-muay-thai" />
        </div>
      </section>

      <section className="py-16 border-t border-white/10" style={{ background: "#0d0d0d" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Muay thai: calorias por hora</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Uma hora de aula, por peso. A aula típica tem {ROUNDS_PADRAO} rounds fortes de {ROUND_PADRAO} minutos, com{" "}
              {DESCANSO_PADRAO} de descanso. A última coluna é o teto teórico, não uma aula real:
            </p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border-collapse">
                <caption className="sr-only">Gasto estimado de muay thai em uma hora, por peso</caption>
                <thead>
                  <tr className="border-b border-white/20">
                    <th scope="col" className={th}>Peso</th>
                    <th scope="col" className={th}>Só técnica</th>
                    <th scope="col" className={th}>Aula típica</th>
                    <th scope="col" className="text-left text-gray-400 font-medium py-2.5">Sem parar</th>
                  </tr>
                </thead>
                <tbody>
                  {HORA.map((l) => (
                    <tr key={l.peso} className="border-b border-white/10">
                      <td className="text-gray-300 py-2.5 pr-4 tabular-nums">{l.peso} kg</td>
                      <td className="text-gray-300 py-2.5 pr-4 tabular-nums">≈ {mil(l.tecnica)} kcal</td>
                      <td className="text-white py-2.5 pr-4 font-medium tabular-nums">≈ {mil(l.tipica)} kcal</td>
                      <td className="text-gray-300 py-2.5 tabular-nums">≈ {mil(l.semParar)} kcal</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-400 text-sm">
              A internet fala em 500 a 1.000 kcal por hora. Para chegar perto de 1.000, é preciso pesar bem mais que {PESO_PADRAO} kg e
              passar a hora inteira no ritmo dos rounds fortes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Quantas calorias uma aula de muay thai queima?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">Depende de quantos rounds fortes a aula teve:</p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border-collapse">
                <caption className="sr-only">Gasto estimado de uma aula de muay thai por tipo de aula, para 70 e 90 kg</caption>
                <thead>
                  <tr className="border-b border-white/20">
                    <th scope="col" className={th}>Aula</th>
                    <th scope="col" className={th}>70 kg</th>
                    <th scope="col" className="text-left text-gray-400 font-medium py-2.5">90 kg</th>
                  </tr>
                </thead>
                <tbody>
                  {TAB.map((l) => (
                    <tr key={l.cenario.id} className="border-b border-white/10">
                      <td className="text-gray-300 py-2.5 pr-4">{l.cenario.nome}, {l.cenario.minutosAula} min</td>
                      <td className="text-white py-2.5 pr-4 font-medium tabular-nums">≈ {mil(l.kcal70)} kcal</td>
                      <td className="text-gray-300 py-2.5 tabular-nums">≈ {mil(l.kcal90)} kcal</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Cada round forte a mais, trocando técnica por round na mesma aula, soma cerca de{" "}
              <strong className="text-white">{kc(EXTRA)} kcal</strong> para {PESO_PADRAO} kg. O round gasta o dobro por minuto, mas é
              curto. Quem quer gastar mais precisa de mais aulas na semana.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Qual arte marcial queima mais calorias?</h2>
            <p className="text-gray-300 leading-relaxed">
              Pelo Compêndio de Atividades Físicas, muay thai e jiu-jitsu nos rounds (artes marciais em ritmo moderado) valem {metF(MET_ROUND)} METs, o sparring de boxe{" "}
              {metF(SPAR_BOXE.met)} e o saco de pancada {metF(SACO_BOXE.met)} (boxe na edição de 2024). Na prática, a aula que gasta mais é a que tem mais tempo de
              luta de verdade. Compare nas calculadoras do{" "}
              <Link href="/ferramentas/calculadora-calorias-boxe" className={ln}>boxe</Link> e do{" "}
              <Link href="/ferramentas/calculadora-calorias-jiu-jitsu" className={ln}>jiu-jitsu</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Muay thai emagrece quantos quilos?</h2>
            <p className="text-gray-300 leading-relaxed">
              Três aulas típicas por semana somam no máximo {kg(TRES)} kg de gordura por mês para {PESO_PADRAO} kg, cerca de{" "}
              {g(SEMANA3)} g por semana. É teto: o corpo compensa parte do gasto. O{" "}
              <Link href="/blog/muay-thai-emagrece" className={ln}>artigo sobre muay thai e emagrecimento</Link> explica o resto, e por que
              a musculação junto faz diferença.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4" style={h}>Como calculamos</h2>
            <div className="border border-white/15 p-4 font-mono text-sm text-gray-300 mb-4 overflow-x-auto">
              <p>kcal/min = MET × 3,5 × peso (kg) ÷ 200</p>
              <p className="mt-2">técnica = aula − rounds − descansos</p>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Os METs vêm do {FONTE_COMPENDIO_MUAY.rotuloCurto}, que {FONTE_COMPENDIO_MUAY.resumo} O descanso entre rounds vale{" "}
              {metF(MET_DESCANSO)} MET, que é ficar em pé.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Revisado em 30 de setembro de 2026 por <Link href="/minha-historia" className={ln}>Montinho</Link>, personal
              trainer em Alphaville. Estimativas de gasto energético, não orientação médica.
            </p>
          </div>

          <div className="border border-white/15 p-5">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase mb-2" style={{ color: "#BA9E50" }}>{FECHAMENTO_COMPARACAO.titulo}</p>
            {FECHAMENTO_COMPARACAO.paragrafos.map((t) => <p key={t} className="text-white leading-relaxed mb-3">{t}</p>)}
            <p className="text-gray-400 text-sm">— Montinho</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-5" style={h}>Perguntas frequentes</h2>
            <FAQ itens={faq} placement="ferramenta-muay-thai" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-3" style={h}>Referências</h3>
            <ul className="space-y-2 text-sm text-gray-400 leading-relaxed">
              {[...FONTES_MUAY, FONTE_COMPENDIO_BOXE].map((f) => (
                <li key={f.rotulo}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className={ln}>{f.rotulo}</a> — {f.resumo}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-3" style={h}>Leia também</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Pratica outra arte marcial? A <Link href="/ferramentas/calculadora-calorias-artes-marciais" className={ln}>Calculadora de Calorias nas Artes Marciais</Link> compara judô, caratê, taekwondo, kickboxing e MMA.</li>
              <li><Link href="/blog/muay-thai-emagrece" className={ln}>Muay thai emagrece? Calorias reais e o que esperar</Link></li>
              <li><Link href="/ferramentas/calculadora-calorias-boxe" className={ln}>Calculadora de Calorias no Boxe</Link></li>
              <li><Link href="/ferramentas/calculadora-calorias-jiu-jitsu" className={ln}>Calculadora de Calorias no Jiu-Jitsu</Link></li>
              <li><Link href="/ferramentas/calculadora-tmb-tdee" className={ln}>Calculadora de TMB e TDEE: o gasto do seu dia inteiro</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
