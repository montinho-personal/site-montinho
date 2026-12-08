import type { BlogPost } from "./blog";

/**
 * Dois artigos de musculação da pauta (M8 e M9 de docs/seo/pauta.md),
 * pedidos pelo Montinho em 08/12/2026 ("cria os próximos 2 artigos").
 *
 * PESQUISA (SerpApi, 08/12/2026, celular, São Paulo; evidência em
 * docs/seo/serp/rosca-21-triceps-coice-2026-12-08.json)
 * - "rosca 21": PAA (qual é, diferença para a rosca direta, é boa para
 *   hipertrofia, como fazer); outras pesquisas e autocompletar (halter,
 *   barra, barra W, polia, cross, 7 7 7, é bom, quantas séries, academia).
 *   Visão de IA: 21 repetições sem pausa em três blocos de 7, carga menor.
 *   Ranqueiam TotalPass, ge, YouTube e Facebook.
 * - "tríceps coice": PAA (exercícios de tríceps, tríceps corda, o que
 *   substitui, bíceps ou tríceps mais forte); autocompletar (polia,
 *   halteres, unilateral, cross, corda, polia baixa e alta, sentado, no
 *   banco). Visão de IA: isolamento, cabeças lateral e medial, tronco
 *   inclinado, cotovelo fixo. Ranqueiam YouTube, Hercules, Instagram.
 *
 * FONTES (resumos conferidos no Europe PMC em 08/12/2026)
 * - Havers et al., Eur J Sport Sci 2025 (PMID 41247250): em treinados,
 *   8 semanas de rosca Scott só na metade de baixo (0 a 70 graus) deram
 *   ganho de espessura do bíceps parecido com a amplitude completa, com
 *   pequena vantagem na parte de baixo do braço.
 * - Maeo et al., Eur J Sport Sci 2023 (PMID 35819335): extensão de
 *   cotovelo com o braço acima da cabeça fez o tríceps crescer mais do que
 *   com o braço ao lado do corpo (cabeça longa +28,5% contra +19,6%).
 * - Serbest et al., Phys Eng Sci Med 2026 (PMID 41222890): no coice, peso
 *   maior não aumentou a ativação do tríceps na mesma proporção.
 * Não há estudo sobre a rosca 21 em si (o método 7+7+7); o texto diz isso.
 *
 * CANIBALIZAÇÃO (normalizada: rosca, 21, coice, kickback, patada): nada no
 * acervo. Linkam rosca direta, rosca Scott, treino de bíceps, tríceps
 * corda, tríceps testa, tríceps no banco e treino de tríceps.
 *
 * FERRAMENTA: os dois em ARTIGOS_SEM_FERRAMENTA (exercícios de isolamento
 * com carga leve: a dúvida é a execução, não um número).
 */

const CAPA = (slug: string, alt: string, titulo: string) =>
  `<img src="/blog-images/${slug}-capa.webp" alt="Capa: ${alt}" title="${titulo} — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;margin:0 0 2rem" />`;

const pm = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const a = (href: string, txt: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${txt}</a>`;

const T_ROSCA = "Rosca 21: Como Fazer o 7 + 7 + 7 e se Vale a Pena";
const T_COICE = "Tríceps Coice: Como Fazer com Halter e na Polia";

export const ROSCA21_COICE_POSTS: BlogPost[] = [
  {
    slug: "rosca-21",
    title: T_ROSCA,
    metaTitle: "Rosca 21: Como Fazer o 7 + 7 + 7, com Barra ou Halter",
    metaDescription:
      "Rosca 21 são 21 repetições de bíceps sem pausa: 7 na metade de baixo, 7 na de cima e 7 completas. Veja como fazer e se ela é boa para hipertrofia.",
    excerpt:
      "O que é a rosca 21, como fazer o 7 + 7 + 7 com barra, barra W, halter ou polia, quanta carga usar, quantas séries e o que os estudos dizem sobre ela.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["rosca 21", "bíceps", "rosca direta", "técnica de treino", "musculação"],
    faq: [
      {
        question: "O que é a rosca 21?",
        answer:
          "É uma série de rosca para bíceps com 21 repetições sem pausa, divididas em três blocos de 7: as primeiras 7 só na metade de baixo do movimento, as 7 seguintes só na metade de cima e as últimas 7 com o movimento completo.",
      },
      {
        question: "Qual a diferença entre rosca 21 e rosca direta?",
        answer:
          "O exercício é o mesmo; muda a forma de fazer a série. Na rosca direta, todas as repetições vão do braço estendido até em cima. Na rosca 21, você faz metades e depois completas, num bloco de 21 repetições, com carga menor.",
      },
      {
        question: "A rosca 21 é boa para hipertrofia?",
        answer:
          "Pode ser, como uma forma de variar o treino. Não há estudo sobre a rosca 21 em si. Um estudo com pessoas treinadas mostrou que fazer só a metade de baixo da rosca deu ganho de bíceps parecido com o movimento completo, o que sugere que as parciais da rosca 21 não atrapalham. O que garante o resultado é o total de séries bem feitas ao longo das semanas.",
      },
      {
        question: "Quantas séries de rosca 21 fazer?",
        answer:
          "De 2 a 3 séries, com 1 a 2 minutos de descanso, geralmente no fim do treino de bíceps. Como cada série tem 21 repetições, ela cansa mais que uma série comum.",
      },
      {
        question: "Rosca 21 com barra, barra W ou halter?",
        answer:
          "Todas funcionam. A barra W costuma ser mais confortável para o punho que a barra reta; com halteres, cada braço trabalha sozinho; na polia, a tensão fica mais constante no topo.",
      },
    ],
    content: `${CAPA("rosca-21", "rosca 21, com desenho de um braço segurando um halter e o número 21", T_ROSCA)}

<p><strong>A rosca 21 é uma série de rosca para bíceps com 21 repetições sem pausa, divididas em três blocos de 7:</strong> as primeiras 7 só na metade de baixo do movimento, as 7 seguintes só na metade de cima e as últimas 7 com o movimento completo. Por isso também é chamada de 7 + 7 + 7. Dá para fazer com barra reta, barra W, halteres ou na polia, sempre com carga menor que a da rosca direta.</p>

<p>Não existe estudo sobre a rosca 21 em si. Mas um estudo recente sobre rosca feita só na metade de baixo ajuda a entender o que ela faz, e está mais abaixo.</p>

<h2>Como fazer a rosca 21 passo a passo</h2>
<ol>
<li>Em pé, segure a barra (ou os halteres) com as palmas para a frente, braços estendidos e cotovelos colados ao corpo.</li>
<li><strong>Primeiras 7:</strong> suba só até o antebraço ficar paralelo ao chão (cotovelo a 90 graus) e desça até o braço estender.</li>
<li><strong>7 seguintes:</strong> sem parar, comece do meio (90 graus), suba até o topo e volte só até o meio.</li>
<li><strong>Últimas 7:</strong> faça o movimento completo, do braço estendido até o topo.</li>
<li>Só então solte a barra. Descanse de 1 a 2 minutos.</li>
</ol>

<h2>Quanta carga usar</h2>
<p>Bem menos que na rosca direta. Uma referência prática: uns 50 a 70% da carga que você usa para 10 repetições na rosca comum. Se você chegar às últimas 7 sem conseguir completar o movimento com controle, a carga estava alta. O ideal é terminar a série perto do limite, mas sem balançar o tronco.</p>

<h2>Rosca 21 com barra, barra W, halter ou polia</h2>
<ul>
<li><strong>Barra reta:</strong> a versão clássica.</li>
<li><strong>Barra W:</strong> deixa o punho numa posição mais confortável. Boa opção para quem sente o punho na barra reta.</li>
<li><strong>Halteres:</strong> cada braço trabalha sozinho, o que mostra se um lado é mais fraco.</li>
<li><strong>Polia baixa (cross):</strong> mantém a tensão também no topo do movimento, onde a barra livre "alivia".</li>
</ul>

<h2>Rosca 21 é boa para hipertrofia?</h2>
<p>Pode ser, como forma de variar o treino. O que sabemos de mais perto vem de um estudo com 13 pessoas treinadas que fizeram rosca Scott por 8 semanas: um braço só na metade de baixo do movimento (braço mais estendido) e o outro com o movimento completo. O ganho de espessura do bíceps foi parecido, com uma pequena vantagem da metade de baixo perto do cotovelo (Havers et al., 2025).</p>
<p>Isso sugere que as repetições parciais da rosca 21 não atrapalham o crescimento, principalmente as de baixo, em que o bíceps trabalha mais alongado. Mas não prova que a rosca 21 seja melhor que a rosca comum. O que garante o resultado é o total de séries bem feitas, perto do limite, ao longo das semanas.</p>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Carga alta demais:</strong> o tronco balança e as últimas 7 viram um "roubo".</li>
<li><strong>Cotovelos saindo do lugar:</strong> eles ficam colados ao corpo nas 21 repetições.</li>
<li><strong>Parar entre os blocos:</strong> a graça da rosca 21 é emendar os três blocos.</li>
<li><strong>Usar em todo treino:</strong> como técnica de variação, uma ou duas vezes por semana bastam.</li>
</ul>

<h2>Como encaixar no treino</h2>
<p>De 2 a 3 séries no fim do treino de bíceps, depois de um exercício principal como a <a href="/blog/como-fazer-rosca-direta">rosca direta</a> ou a <a href="/blog/rosca-scott">rosca Scott</a>. Para o treino completo, veja <a href="/blog/treino-de-biceps">treino de bíceps</a>.</p>

<div class="yt-embed">
<p class="yt-caption">A rosca 21 dá um pump enorme, mas queimação não é sinônimo de crescer. Em menos de um minuto, o que realmente mostra que o treino funciona.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/xb1sP6z01-s?rel=0" title="Não sentiu o músculo? Pump não é sinônimo de hipertrofia — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Não se compare</h2>
<p>Tem gente que faz a rosca 21 com a barra cheia e quem começa com a barra vazia. Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é você completar as 21 com controle e, aos poucos, aumentar a carga.</p>

<h2>Fontes</h2>
<ul>
<li>Havers T et al. ${a(pm("41247250"), "Partial Range, Full Gains? The Effect of 8 Weeks of Partial Range of Motion Training at Long Muscle Lengths on Elbow Flexor Hypertrophy and Strength in Trained Individuals")}. Eur J Sport Sci, 2025.</li>
</ul>
`,
  },
  {
    slug: "triceps-coice",
    title: T_COICE,
    metaTitle: "Tríceps Coice: Como Fazer com Halter e na Polia",
    metaDescription:
      "Tríceps coice trabalha a parte de trás do braço com o tronco inclinado e o cotovelo fixo. Veja como fazer com halter e na polia, e o que substitui.",
    excerpt:
      "O que o tríceps coice trabalha, como fazer com halter, no banco e na polia, os erros comuns, quanta carga usar e os exercícios que substituem ou complementam.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["tríceps coice", "tríceps", "tríceps patada", "halter", "polia"],
    faq: [
      {
        question: "O que o tríceps coice trabalha?",
        answer:
          "O tríceps, a parte de trás do braço, que estende o cotovelo. É um exercício de isolamento: o ombro fica parado e só o cotovelo se mexe.",
      },
      {
        question: "Qual exercício substitui o tríceps coice?",
        answer:
          "O tríceps na polia com corda, o tríceps testa e o tríceps francês. Num estudo, a extensão do cotovelo com o braço acima da cabeça (como no francês) fez o tríceps crescer mais do que com o braço ao lado do corpo, por isso o francês é um bom complemento.",
      },
      {
        question: "Tríceps coice com halter ou na polia?",
        answer:
          "Os dois funcionam. Com halter, a tensão é maior com o braço estendido e quase some embaixo. Na polia, a tensão fica mais constante no movimento todo.",
      },
      {
        question: "Quanto peso usar no tríceps coice?",
        answer:
          "Pouco. O coice depende de o cotovelo ficar parado, e com carga alta o braço balança. Num estudo, aumentar o peso do halter não aumentou a ativação do tríceps na mesma proporção.",
      },
      {
        question: "Qual músculo é mais forte, bíceps ou tríceps?",
        answer:
          "O tríceps tem três partes (cabeças) e o bíceps, duas. Qual dos dois move mais carga depende do exercício comparado e do treino de cada um: quem treina mais um lado fica mais forte nele. O mais útil é treinar os dois, para o braço trabalhar equilibrado.",
      },
    ],
    content: `${CAPA("triceps-coice", "tríceps coice, com desenho de uma pessoa apoiada num banco estendendo o braço para trás com um halter", T_COICE)}

<p><strong>O tríceps coice é um exercício de isolamento para a parte de trás do braço: com o tronco inclinado à frente e o cotovelo parado ao lado do corpo, você estica o braço para trás.</strong> É feito com halter ou na polia, com um braço de cada vez ou os dois juntos. Também é chamado de tríceps patada ou kickback.</p>

<p>Ele trabalha bem o tríceps com carga leve. Num estudo, aumentar o peso do halter no coice não aumentou a ativação do tríceps na mesma proporção (Serbest et al., 2026). Por isso, aqui a técnica vale mais que o peso.</p>

<h2>Como fazer o tríceps coice com halter</h2>
<ol>
<li>Apoie um joelho e a mão do mesmo lado num banco, com as costas retas e paralelas ao chão. Ou fique em pé com o tronco inclinado à frente.</li>
<li>Segure o halter com a outra mão e leve o cotovelo para cima, até o braço (do ombro ao cotovelo) ficar paralelo ao tronco.</li>
<li>Comece com o cotovelo dobrado a 90 graus.</li>
<li>Estique o braço para trás até ficar reto, sem mexer o cotovelo de lugar.</li>
<li>Segure um segundo e volte devagar até os 90 graus.</li>
</ol>

<h2>Tríceps coice na polia</h2>
<p>Coloque a polia na posição baixa e segure o cabo sem pegador ou com a corda. Incline o tronco, cotovelo fixo ao lado do corpo, e estique o braço para trás. Na polia, a tensão fica mais constante no movimento todo, inclusive quando o braço está dobrado, onde o halter quase não pesa. Dá para fazer unilateral ou com os dois braços, na polia baixa ou no cross.</p>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Cotovelo descendo:</strong> se o braço cai, o ombro entra no movimento e o tríceps trabalha menos.</li>
<li><strong>Balançar o halter:</strong> o impulso faz o trabalho. Reduza o peso.</li>
<li><strong>Costas arredondadas:</strong> mantenha a coluna reta e o abdômen firme.</li>
<li><strong>Esticar pela metade:</strong> o final, com o braço reto, é onde o coice mais trabalha.</li>
</ul>

<h2>O que substitui ou complementa o tríceps coice</h2>
<ul>
<li><strong><a href="/blog/triceps-corda">Tríceps na polia com corda</a>:</strong> mais fácil de colocar carga com segurança.</li>
<li><strong><a href="/blog/como-fazer-skull-crusher-triceps-testa">Tríceps testa</a>:</strong> deitado, com barra ou halteres.</li>
<li><strong>Tríceps francês:</strong> com o braço acima da cabeça. Num estudo de 12 semanas, a extensão do cotovelo nessa posição fez o tríceps crescer mais do que com o braço ao lado do corpo (cabeça longa: +28,5% contra +19,6%) (Maeo et al., 2023). Por isso combina bem com o coice no mesmo treino.</li>
<li><strong><a href="/blog/triceps-no-banco">Tríceps no banco</a>:</strong> com o peso do corpo, para treinar em casa.</li>
</ul>
<p>Para montar o treino do braço inteiro, veja <a href="/blog/treino-de-triceps">treino de tríceps</a>. Se nenhum desses serve para a sua academia, o <a href="/ferramentas/substituidor-de-exercicios?exercicio=triceps-coice">substituidor de exercícios</a> sugere trocas para o tríceps coice pelo equipamento que você tem.</p>

<div class="yt-embed">
<p class="yt-caption">Polia ocupada no horário de pico? Veja como achar o que fazer no lugar em 3 passos.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/Mck7dwGz0as?rel=0" title="O aparelho está ocupado? Descubra o que fazer no lugar em 3 passos — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Não se compare</h2>
<p>No coice, quem usa o halter mais leve da academia com o cotovelo parado costuma treinar melhor do que quem balança o mais pesado. Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é a sua execução ficar firme e a sua carga subir aos poucos.</p>

<h2>Fontes</h2>
<ul>
<li>Maeo S et al. ${a(pm("35819335"), "Triceps brachii hypertrophy is substantially greater after elbow extension training performed in the overhead versus neutral arm position")}. Eur J Sport Sci, 2023.</li>
<li>Serbest K, Eroglu K, Dereshgi HA. ${a(pm("41222890"), "Effects of dumbbell weight on the rest-pause triceps kickback exercise in women: kinetic, finite element and EMG analyses")}. Phys Eng Sci Med, 2026.</li>
</ul>
`,
  },
];
