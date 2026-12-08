import type { BlogPost } from "./blog";

/**
 * Dois artigos de musculação da pauta (M3b e M4 de docs/seo/pauta.md),
 * pedidos pelo Montinho em 08/12/2026 ("cria os 2 próximos artigos").
 *
 * PESQUISA (SerpApi, 08/12/2026, celular, São Paulo; evidência em
 * docs/seo/serp/prancha-lateral-supino-declinado-2026-12-08.json)
 * - "prancha lateral": PAA (para que serve, afina a cintura, como fazer,
 *   quanto tempo), outras pesquisas (músculos, iniciante, com elevação de
 *   quadril e de perna, com halter, dos dois lados, isométrica) e
 *   autocompletar (joelho apoiado, dinâmica, com rotação, com abdução,
 *   modificada, adaptada). Visão de IA: definição em uma frase, passo a
 *   passo, variação de iniciante (joelho apoiado), erros comuns. Ranqueiam
 *   TotalPass, YouTube, UOL e Nike.
 * - "supino declinado": PAA (para que serve, é ruim, diferença para o
 *   inclinado, o que substitui), outras pesquisas (máquina, halteres,
 *   articulado, polia, barra, qual parte pega, cross, hammer) e
 *   autocompletar (é um bom exercício, no crossover). Visão de IA: banco
 *   inclinado para baixo de 15 a 30 graus, ênfase na parte de baixo do
 *   peitoral, tontura por causa da cabeça baixa. Ranqueiam TotalPass,
 *   Evox, Boa Forma e Treino Mestre.
 *
 * FONTES (resumos conferidos no Europe PMC em 08/12/2026)
 * - Ekstrom et al., J Orthop Sports Phys Ther 2007 (PMID 18560185): a
 *   prancha lateral pode servir para fortalecer o glúteo médio e o oblíquo
 *   externo.
 * - McGill et al., Arch Phys Med Rehabil 1999 (PMID 10453772): a prancha
 *   lateral desafia os flexores laterais do tronco; homens e mulheres
 *   tiveram perfis de resistência diferentes.
 * - Vispute et al., J Strength Cond Res 2011 (PMID 21804427): 6 semanas de
 *   abdominais não reduziram gordura abdominal nem circunferência.
 * - Lauver et al., Eur J Sport Sci 2016 (PMID 25799093): a parte de baixo
 *   do peitoral ativou igual no supino declinado (−15°) e no reto.
 * - Rodríguez-Ridao et al., Int J Environ Res Public Health 2020 (PMID
 *   33049982): as porções média e inferior do peitoral ativaram mais no
 *   banco reto do que nos inclinados.
 *
 * CANIBALIZAÇÃO (normalizada: prancha, plank, lateral, supino, declin):
 * `prancha-abdominal-como-fazer-e-beneficios` e `quanto-tempo-de-prancha`
 * tratam da prancha frontal; a lateral só aparece em uma linha. Supino tem
 * reto, inclinado, máquina e comparações, mas nada sobre o declinado. Os
 * novos linkam os antigos.
 *
 * FERRAMENTA: supino declinado no link da calculadora de 1RM
 * (ARTIGOS_COM_LINK_1RM: a dúvida é técnica, mas quem termina quer saber a
 * carga). Prancha lateral em ARTIGOS_SEM_FERRAMENTA (isometria com o peso
 * do corpo: não sobra conta).
 */

const CAPA = (slug: string, alt: string, titulo: string) =>
  `<img src="/blog-images/${slug}-capa.webp" alt="Capa: ${alt}" title="${titulo} — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;margin:0 0 2rem" />`;

const T_PRANCHA = "Prancha Lateral: Como Fazer, Para que Serve e Quanto Tempo";
const T_SUPINO = "Supino Declinado: Como Fazer, Para que Serve e o que Substitui";

const pm = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const a = (href: string, txt: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${txt}</a>`;

export const PRANCHA_SUPINO_POSTS: BlogPost[] = [
  {
    slug: "prancha-lateral",
    title: T_PRANCHA,
    metaTitle: "Prancha Lateral: Como Fazer, Para que Serve e Quanto Tempo",
    metaDescription:
      "Prancha lateral trabalha oblíquos, glúteo médio e a lateral do tronco. Veja o passo a passo, a versão com joelho apoiado e se ela afina a cintura.",
    excerpt:
      "O que a prancha lateral trabalha, como fazer certo, a versão para iniciante, as variações com elevação de quadril e de perna, quanto tempo segurar e se ela afina a cintura.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "7 min",
    author: "Montinho",
    tags: ["prancha lateral", "abdômen", "oblíquos", "core", "exercício isométrico"],
    faq: [
      {
        question: "Para que serve a prancha lateral?",
        answer:
          "Para fortalecer a lateral do tronco (oblíquos e quadrado lombar) e o glúteo médio, que segura o quadril de lado. É um exercício isométrico: você segura a posição, sem movimento, e ele ajuda a dar estabilidade ao tronco em outros exercícios e no dia a dia.",
      },
      {
        question: "A prancha lateral afina a cintura?",
        answer:
          "Não do jeito que muita gente espera. Exercício abdominal fortalece o músculo, mas não queima a gordura daquela região. Num estudo com 6 semanas de abdominais, a gordura e a circunferência abdominal não mudaram. A cintura diminui com a perda de gordura do corpo todo, que depende da alimentação e do treino como um todo.",
      },
      {
        question: "Quanto tempo devo ficar na prancha lateral?",
        answer:
          "Comece com o tempo que você segura sem perder o alinhamento, mesmo que sejam 10 a 15 segundos, e repita de 2 a 3 vezes de cada lado. Quando chegar perto de 30 a 40 segundos com boa postura, passe para uma variação mais difícil em vez de só aumentar o tempo.",
      },
      {
        question: "Tem que fazer a prancha lateral dos dois lados?",
        answer:
          "Sim. Cada lado trabalha a musculatura do lado que fica para baixo. Faça o mesmo tempo dos dois lados e comece pelo lado mais fraco, se houver diferença.",
      },
      {
        question: "Como fazer a prancha lateral sendo iniciante?",
        answer:
          "Apoie o joelho de baixo no chão, com a perna dobrada, e eleve o quadril até alinhar ombro, quadril e joelho. É a mesma posição, com menos carga. Quando segurar uns 30 segundos com facilidade, estenda as pernas.",
      },
    ],
    content: `${CAPA("prancha-lateral", "prancha lateral, com desenho de uma pessoa apoiada no antebraço com o corpo em diagonal", T_PRANCHA)}

<p><strong>A prancha lateral é um exercício isométrico em que você se apoia em um antebraço, de lado, e segura o corpo reto.</strong> Ela trabalha principalmente os oblíquos, o quadrado lombar e o glúteo médio, além do ombro do braço de apoio. Num estudo com eletromiografia, foi um dos exercícios que mais ativaram o glúteo médio e o oblíquo externo (Ekstrom et al., 2007).</p>

<p>Abaixo estão o passo a passo, a versão com joelho apoiado para quem está começando, as variações, quanto tempo segurar e a resposta curta para a pergunta que mais aparece: ela não afina a cintura sozinha.</p>

<h2>Para que serve a prancha lateral</h2>
<p>A prancha frontal trabalha mais a parte da frente do abdômen. A lateral desafia os músculos que impedem o tronco de tombar para o lado. Um estudo com 75 adultos jovens usou a prancha lateral justamente para medir a resistência desses músculos, os flexores laterais do tronco (McGill et al., 1999).</p>
<ul>
<li><strong>Oblíquos interno e externo:</strong> a lateral do abdômen.</li>
<li><strong>Quadrado lombar:</strong> músculo profundo da lombar, que estabiliza a coluna de lado.</li>
<li><strong>Glúteo médio:</strong> segura o quadril alto. É o mesmo músculo que trabalha quando você fica em uma perna só.</li>
<li><strong>Ombro do braço de apoio:</strong> deltoide e os músculos que estabilizam a escápula.</li>
</ul>

<h2>Como fazer a prancha lateral passo a passo</h2>
<ol>
<li>Deite de lado e apoie o antebraço no chão, com o cotovelo logo abaixo do ombro.</li>
<li>Estenda as pernas e coloque um pé sobre o outro. Se ficar instável, deixe o pé de cima um pouco à frente.</li>
<li>Contraia o abdômen e o glúteo e eleve o quadril até ombro, quadril e pés ficarem em linha reta.</li>
<li>Olhe para a frente, com o pescoço alinhado ao tronco, e respire normalmente.</li>
<li>Segure o tempo combinado, desça o quadril com controle e troque de lado.</li>
</ol>

<h2>Prancha lateral com joelho apoiado (iniciante)</h2>
<p>Se a versão completa pesar no ombro ou o quadril cair logo, dobre os joelhos e apoie o joelho de baixo no chão. A linha reta passa a ser ombro, quadril e joelho. É a mesma posição com menos carga, e serve também para quem está voltando a treinar. Quando segurar uns 30 segundos com boa postura, estenda as pernas.</p>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Quadril caindo ou empinado:</strong> o corpo sai da linha e o trabalho sai da lateral do tronco. Peça para alguém olhar de frente ou filme.</li>
<li><strong>Cotovelo fora da linha do ombro:</strong> sobrecarrega o ombro de apoio.</li>
<li><strong>Corpo girando para a frente ou para trás:</strong> o peito deve ficar virado para a frente, não para o chão.</li>
<li><strong>Prender a respiração:</strong> respire curto e contínuo durante toda a série.</li>
</ul>

<h2>Variações da prancha lateral</h2>
<ul>
<li><strong>Com elevação de quadril (dinâmica):</strong> desça o quadril até quase encostar e suba de novo, em repetições. Sai do isométrico e vira movimento.</li>
<li><strong>Com elevação de perna (abdução de quadril):</strong> com o corpo alinhado, eleve a perna de cima e desça devagar. Aumenta bastante o trabalho do glúteo médio.</li>
<li><strong>Com rotação:</strong> leve o braço de cima por baixo do tronco e volte, girando o tronco sem deixar o quadril cair.</li>
<li><strong>Com halter:</strong> segure um halter leve no braço de cima, estendido para o teto, ou apoiado no quadril.</li>
<li><strong>Com a mão no chão:</strong> braço estendido em vez do antebraço. Fica mais alta e pede mais do ombro.</li>
</ul>

<h2>Quanto tempo ficar na prancha lateral</h2>
<p>Não existe um tempo mágico. Na prática com os alunos, a regra que funciona é esta:</p>
<ul>
<li>Comece com o tempo que você segura <strong>sem perder a linha reta</strong>, mesmo que sejam 10 a 15 segundos.</li>
<li>Faça de 2 a 3 séries de cada lado, com o mesmo tempo nos dois lados.</li>
<li>Quando chegar perto de 30 a 40 segundos com boa postura, troque por uma variação mais difícil em vez de seguir esticando o tempo.</li>
</ul>
<p>Para a prancha de frente, veja <a href="/blog/quanto-tempo-de-prancha">quanto tempo de prancha</a> e <a href="/blog/prancha-abdominal-como-fazer-e-beneficios">prancha abdominal: como fazer</a>.</p>

<h2>A prancha lateral afina a cintura?</h2>
<p>Ela fortalece a lateral do tronco, mas não queima a gordura daquela região. Num estudo com 24 adultos sedentários, 6 semanas de abdominais, 5 vezes por semana, melhoraram a resistência abdominal, mas não mudaram a gordura abdominal nem a circunferência da cintura (Vispute et al., 2011). A cintura diminui quando a gordura do corpo inteiro diminui, e isso depende da alimentação e do treino como um todo.</p>
<p>O que a prancha lateral faz bem é dar estabilidade: um tronco que não tomba ajuda no agachamento, no levantamento terra, na corrida e em carregar sacolas de um lado só. Para o treino de abdômen completo, veja <a href="/blog/abdominal-obliquo">abdominal oblíquo</a>.</p>

<div class="yt-embed">
<p class="yt-caption">Quadril caindo ou ombro afundando você não vê de dentro do exercício. Veja como filmar a sua prancha lateral do ângulo certo para corrigir.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/L5w4DBU2la8?rel=0" title="Como filmar o seu exercício para eu corrigir a execução — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Não se compare</h2>
<p>Tem gente que segura um minuto na primeira tentativa e quem treme aos 15 segundos. Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é você segurar um pouco melhor do que na semana passada e manter o exercício no treino por meses.</p>
<p>Se você sente a lombar ou o ombro em vez da lateral do tronco, é sinal de que algo na posição precisa de ajuste. Um personal olhando a execução resolve isso em poucos minutos.</p>

<h2>Fontes</h2>
<ul>
<li>Ekstrom RA, Donatelli RA, Carp KC. ${a(pm("18560185"), "Electromyographic analysis of core trunk, hip, and thigh muscles during 9 rehabilitation exercises")}. J Orthop Sports Phys Ther, 2007.</li>
<li>McGill SM, Childs A, Liebenson C. ${a(pm("10453772"), "Endurance times for low back stabilization exercises: clinical targets for testing and training from a normal database")}. Arch Phys Med Rehabil, 1999.</li>
<li>Vispute SS et al. ${a(pm("21804427"), "The effect of abdominal exercise on abdominal fat")}. J Strength Cond Res, 2011.</li>
</ul>
`,
  },
  {
    slug: "supino-declinado",
    title: T_SUPINO,
    metaTitle: "Supino Declinado: Como Fazer, Para que Serve e Substituto",
    metaDescription:
      "Supino declinado é feito no banco inclinado para baixo e trabalha o peitoral. Veja como fazer com barra, halteres e máquina, e o que a ciência diz.",
    excerpt:
      "O que o supino declinado trabalha, como fazer com barra, halteres e na máquina, a diferença para o reto e o inclinado, se ele é ruim e o que pode substituir.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "7 min",
    author: "Montinho",
    tags: ["supino declinado", "peitoral", "supino", "treino de peito", "musculação"],
    faq: [
      {
        question: "Para que serve o supino declinado?",
        answer:
          "Para trabalhar o peitoral, com tríceps e ombro ajudando, numa posição em que o braço desce em direção à parte de baixo do peito. Muita gente usa para variar o treino de peito ou porque sente menos o ombro do que no supino reto.",
      },
      {
        question: "O supino declinado trabalha mais a parte de baixo do peitoral?",
        answer:
          "Não tanto quanto se diz. Num estudo com eletromiografia, a parte de baixo do peitoral ativou praticamente igual no supino declinado e no reto. Em outro, as partes média e inferior ativaram mais no banco reto do que nos inclinados. O declinado é uma variação válida, não um exercício obrigatório para a parte de baixo.",
      },
      {
        question: "O supino declinado é ruim?",
        answer:
          "Não. É uma variação segura com carga adequada, técnica e alguém de apoio. Os cuidados são a cabeça mais baixa que o tronco, que pode dar tontura ou desconforto em quem tem pressão alta ou problema nos olhos, e prender bem os pés no apoio. Se sentir tontura, pare.",
      },
      {
        question: "Qual a diferença entre o supino inclinado e o declinado?",
        answer:
          "No inclinado, o encosto fica para cima e a cabeça mais alta; ele ativa mais a parte de cima do peitoral e o ombro. No declinado, o encosto fica para baixo e a cabeça mais baixa; o braço desce em direção à parte de baixo do peito.",
      },
      {
        question: "O que substitui o supino declinado?",
        answer:
          "O supino reto, que nos estudos ativou a parte de baixo do peitoral tanto quanto o declinado, as paralelas com o tronco levemente inclinado para a frente e o crossover de cima para baixo. Na academia, a máquina declinada articulada é a troca mais direta.",
      },
    ],
    content: `${CAPA("supino-declinado", "supino declinado, com desenho de um banco inclinado para baixo e uma barra com anilhas", T_SUPINO)}

<p><strong>O supino declinado é o supino feito num banco inclinado para baixo, em geral de 15 a 30 graus, com a cabeça mais baixa que o quadril.</strong> Trabalha o peitoral maior, com ajuda do tríceps e da parte da frente do ombro. Dá para fazer com barra, halteres, no Smith ou na máquina articulada.</p>

<p>A fama é de exercício "para a parte de baixo do peito", mas os estudos mostram uma diferença pequena para o supino reto. Abaixo estão o passo a passo, o que a ciência diz, os cuidados e o que pode substituir.</p>

<h2>Para que serve o supino declinado</h2>
<ul>
<li><strong>Peitoral maior:</strong> o músculo principal, com o braço descendo em direção à parte de baixo do peito.</li>
<li><strong>Tríceps:</strong> estende o cotovelo na subida.</li>
<li><strong>Deltoide anterior:</strong> a parte da frente do ombro, que ajuda no empurrar.</li>
</ul>
<p>Muita gente sente menos o ombro no declinado do que no reto, porque o braço fica mais perto do tronco. É uma boa opção para variar o treino de peito, não uma obrigação.</p>

<h2>Supino declinado trabalha a parte de baixo do peito?</h2>
<p>Menos do que se diz. Em um estudo com 14 homens treinados, a parte de baixo do peitoral ativou praticamente igual no supino declinado a −15° e no supino reto (cerca de 100% da contração máxima nos dois). A diferença apareceu no banco inclinado a 45°, que ativou menos essa parte (Lauver et al., 2016). Em outro estudo, com 30 pessoas treinadas, as partes média e inferior do peitoral ativaram mais no banco reto do que nos bancos inclinados para cima (Rodríguez-Ridao et al., 2020).</p>
<p>A fama do declinado vem de estudos dos anos 1990. O mais citado (Glass e Armstrong, 1997) achou mais atividade na parte de baixo do peitoral no declinado, mas comparando com o supino inclinado, não com o reto; outro estudo da época (Barnett e colegas, 1995) já tinha visto a parte esternal mais ativa no banco reto do que no declinado.</p>
<p>Ou seja: o supino reto já trabalha bem a parte de baixo do peitoral. O declinado é uma variação que muda o ângulo e o conforto, e funciona bem para quem gosta dele ou sente o ombro no reto.</p>

<h2>Como fazer o supino declinado com barra</h2>
<ol>
<li>Ajuste o banco para uma inclinação leve, de 15 a 30 graus, e prenda bem os pés ou as pernas no apoio.</li>
<li>Deite com os olhos mais ou menos embaixo da barra, aproxime as escápulas e mantenha o peito aberto.</li>
<li>Segure a barra um pouco mais aberta que a largura dos ombros.</li>
<li>Tire a barra do suporte com ajuda e desça devagar até a parte de baixo do peito, com os cotovelos um pouco fechados em relação ao tronco.</li>
<li>Empurre de volta até estender os braços, sem tirar o quadril e as costas do banco.</li>
</ol>
<p>Como a barra fica sobre o rosto e o pescoço, faça com alguém de apoio ou no Smith quando a carga for alta.</p>

<h2>Supino declinado com halteres</h2>
<p>Mesma posição, com um halter em cada mão. Os halteres deixam cada braço trabalhar sozinho e permitem descer um pouco mais. A parte difícil é subir e descer do banco com os halteres: suba com eles apoiados nas coxas e, no fim, desça os halteres até o peito antes de sentar. Veja também <a href="/blog/supino-barra-vs-halteres">supino com barra ou halteres</a>.</p>

<h2>Supino declinado na máquina e na polia</h2>
<ul>
<li><strong>Máquina declinada articulada (tipo hammer):</strong> o caminho já vem pronto, você só ajusta o banco e empurra. É a forma mais segura de colocar carga sem ajudante. Veja <a href="/blog/supino-na-maquina">supino na máquina</a>.</li>
<li><strong>Crossover de cima para baixo:</strong> não é supino, mas trabalha o peitoral no mesmo ângulo, com as mãos descendo em direção ao quadril.</li>
</ul>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Pés soltos:</strong> no declinado, eles é que seguram o corpo no banco.</li>
<li><strong>Banco inclinado demais:</strong> passar de 30 graus não traz vantagem e aumenta o desconforto de ficar de cabeça para baixo.</li>
<li><strong>Barra descendo no pescoço:</strong> o ponto certo é a parte de baixo do peito.</li>
<li><strong>Levantar rápido do banco:</strong> espere alguns segundos sentado antes de levantar, para evitar tontura.</li>
</ul>

<h2>Supino declinado é ruim?</h2>
<p>Não. Com carga adequada, técnica e alguém de apoio, é uma variação segura. Os cuidados vêm da posição: com a cabeça mais baixa que o tronco, algumas pessoas sentem tontura ou pressão na cabeça. Quem tem pressão alta, glaucoma ou outro problema que piora de cabeça para baixo deve conversar com o médico antes e pode trocar pela máquina ou pelo supino reto. Se sentir tontura, pare na hora.</p>

<h2>O que substitui o supino declinado</h2>
<ul>
<li><strong><a href="/blog/como-fazer-supino-reto">Supino reto</a>:</strong> nos estudos, ativou a parte de baixo do peitoral tanto quanto o declinado.</li>
<li><strong>Paralelas com o tronco levemente para a frente:</strong> trabalham o peitoral com o braço no mesmo sentido.</li>
<li><strong>Crossover de cima para baixo:</strong> mesmo ângulo, carga leve e controlada.</li>
<li><strong>Máquina declinada:</strong> a troca mais direta, sem precisar de ajudante.</li>
</ul>
<p>Para comparar com a variação de cima, veja <a href="/blog/como-fazer-supino-inclinado">supino inclinado</a> e <a href="/blog/supino-reto-vs-supino-inclinado">supino reto ou inclinado</a>. Para saber quanto carregar, a <a href="/ferramentas/calculadora-1rm">calculadora de 1RM</a> estima a sua carga máxima a partir de uma série que você já faz. Se nenhum desses serve para a sua academia, o <a href="/ferramentas/substituidor-de-exercicios?exercicio=supino-declinado">substituidor de exercícios</a> sugere trocas para o supino declinado pelo equipamento que você tem.</p>

<div class="yt-embed">
<p class="yt-caption">Banco declinado ocupado ou inexistente na sua academia? Veja como achar o substituto em 3 passos.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/Mck7dwGz0as?rel=0" title="O aparelho está ocupado? Descubra o que fazer no lugar em 3 passos — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Não se compare</h2>
<p>A carga do vizinho de banco não diz nada sobre a sua. Braço mais longo ou mais curto, tempo de treino e o próprio aparelho mudam o número. Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é a sua carga subir em relação à sua semana passada, com a mesma técnica.</p>

<h2>Fontes</h2>
<ul>
<li>Lauver JD, Cayot TE, Scheuermann BW. ${a(pm("25799093"), "Influence of bench angle on upper extremity muscular activation during bench press exercise")}. Eur J Sport Sci, 2016.</li>
<li>Rodríguez-Ridao D et al. ${a(pm("33049982"), "Effect of Five Bench Inclinations on the Electromyographic Activity of the Pectoralis Major, Anterior Deltoid, and Triceps Brachii during the Bench Press Exercise")}. Int J Environ Res Public Health, 2020.</li>
<li>Glass SC, Armstrong T. Electromyographical activity of the pectoralis muscle during incline and decline bench presses. J Strength Cond Res, 1997.</li>
<li>Barnett C, Kippers V, Turner P. Effects of variations of the bench press exercise on the EMG activity of five shoulder muscles. J Strength Cond Res, 1995;9(4):222-227.</li>
</ul>
`,
  },
];
