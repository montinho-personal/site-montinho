import type { BlogPost } from "./blog";

/**
 * Três artigos de musculação da pauta (M5, M6 e M7 de docs/seo/pauta.md),
 * pedidos pelo Montinho em 08/12/2026 ("cria os 3 próximos artigos").
 *
 * PESQUISA (SerpApi, 08/12/2026, celular, São Paulo; evidência em
 * docs/seo/serp/triceps-banco-terra-sumo-abdominal-bicicleta-2026-12-08.json)
 * - "tríceps no banco": PAA (para que serve, como fazer, o que substitui,
 *   3 melhores para tríceps); outras pesquisas e autocompletar (com halter,
 *   máquina, deitado, qual músculo, mergulho, nome, é bom, em casa,
 *   cadeira, com peso). Visão de IA: peso do corpo, parte de trás do braço,
 *   erros de quadril longe e cotovelo aberto, dor no ombro. TotalPass, Veja
 *   Saúde, UOL e Facebook ranqueiam.
 * - "levantamento terra sumô": PAA (diferença para o agachamento, qual parte
 *   trabalha, diferença para o stiff, diferença para o agachamento sumô);
 *   autocompletar (para que serve, halter, barra, máquina, smith,
 *   kettlebell, step, glúteos, substituir). Visão de IA: pés afastados,
 *   pontas para fora, mãos por dentro das pernas, tronco mais vertical.
 *   Ranqueiam Instagram, Reddit, app e fórum.
 * - "abdominal bicicleta": PAA (para que serve, como fazer, e duas de
 *   bicicleta ergométrica para perder barriga); outras pesquisas e
 *   autocompletar (outro nome, emagrece, em pé, máquina, músculos,
 *   iniciante, é bom, com peso, lento, controlado, em casa, qual parte).
 *   Ranqueiam Instagram, TotalPass, wikiHow e YouTube.
 *
 * FONTES (resumos conferidos no Europe PMC em 08/12/2026)
 * - McKenzie et al., Int J Environ Res Public Health 2022 (PMID 36293792):
 *   o mergulho no banco trabalha sobretudo o tríceps, mas pede mais
 *   extensão do ombro; o mergulho na barra ativa mais e é a progressão.
 * - Escamilla et al., Med Sci Sports Exerc 2002 (PMID 11932579): no sumô,
 *   vasto medial, vasto lateral e tibial anterior ativaram mais; no
 *   convencional, a panturrilha (gastrocnêmio medial).
 * - Escamilla et al., Med Sci Sports Exerc 2000 (PMID 10912892): no sumô,
 *   tronco 5 a 10 graus mais vertical, base de 70 cm contra 32 cm, pés mais
 *   abertos (42 contra 14 graus), pegada mais fechada; a barra sobe uma
 *   distância e um trabalho 25 a 40% menores.
 * - Vispute et al., J Strength Cond Res 2011 (PMID 21804427): abdominais não
 *   reduziram gordura nem circunferência abdominal em 6 semanas.
 * Abdominal bicicleta: não há eletromiografia revisada por pares acessível
 * (o estudo citado em blogs é do ACE, sem revisão por pares); o texto não
 * afirma que ele é "o melhor" exercício.
 *
 * CANIBALIZAÇÃO (normalizada: triceps, banco, mergulho, sumo, terra,
 * abdominal, bicicleta): `como-fazer-mergulho-paralelas` é o mergulho na
 * barra (outro exercício, vira a progressão); `agachamento-sumo` é
 * agachamento; `bicicleta-emagrece` é a bicicleta de pedalar. Os novos
 * linkam todos eles.
 *
 * FERRAMENTA: terra sumô no link da calculadora de 1RM; tríceps no banco e
 * abdominal bicicleta em ARTIGOS_SEM_FERRAMENTA.
 */

const CAPA = (slug: string, alt: string, titulo: string) =>
  `<img src="/blog-images/${slug}-capa.webp" alt="Capa: ${alt}" title="${titulo} — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;margin:0 0 2rem" />`;

const pm = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const a = (href: string, txt: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${txt}</a>`;

const T_TRI = "Tríceps no Banco: Como Fazer, Para que Serve e o que Substitui";
const T_SUMO = "Levantamento Terra Sumô: Como Fazer e a Diferença do Terra";
const T_BIKE = "Abdominal Bicicleta: Como Fazer e o que Ele Trabalha";

const NAO_SE_COMPARE = (frase: string) => `<h2>Não se compare</h2>
<p>${frase} Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é você fazer melhor do que na semana passada e manter o exercício no treino por meses.</p>`;

export const TRICEPS_SUMO_BICICLETA_POSTS: BlogPost[] = [
  {
    slug: "triceps-no-banco",
    title: T_TRI,
    metaTitle: "Tríceps no Banco: Como Fazer, Para que Serve e Substituto",
    metaDescription:
      "Tríceps no banco (mergulho no banco) trabalha a parte de trás do braço com o peso do corpo. Veja o passo a passo, os erros e o cuidado com o ombro.",
    excerpt:
      "O que o tríceps no banco trabalha, como fazer em casa ou na academia, como deixar mais fácil ou mais difícil, o cuidado com o ombro e os exercícios que substituem.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["tríceps no banco", "tríceps", "mergulho no banco", "treino em casa", "braço"],
    faq: [
      {
        question: "Para que serve o tríceps no banco?",
        answer:
          "Para trabalhar o tríceps, a parte de trás do braço, usando o peso do corpo. Peito e ombro ajudam. Dá para fazer em casa, com uma cadeira firme, ou num banco da academia.",
      },
      {
        question: "Qual o nome do exercício tríceps no banco?",
        answer:
          "Também é chamado de mergulho no banco, tríceps mergulho ou, em inglês, bench dip. É diferente do mergulho nas paralelas, em que o corpo fica todo suspenso.",
      },
      {
        question: "Tríceps no banco é bom?",
        answer:
          "É um exercício válido, principalmente para quem treina em casa. O ponto de atenção é o ombro: num estudo, ele trabalhou bem o tríceps, mas exigiu mais o ombro em extensão do que o mergulho na barra. Se doer o ombro, troque.",
      },
      {
        question: "Qual exercício substitui o tríceps no banco?",
        answer:
          "Tríceps na polia (com corda ou barra), tríceps testa, tríceps francês e o supino fechado trabalham o mesmo músculo com menos exigência no ombro. Para quem já faz bem o banco, o mergulho nas paralelas é a progressão.",
      },
      {
        question: "Posso fazer tríceps no banco em casa?",
        answer:
          "Pode, com uma cadeira firme encostada na parede ou um sofá baixo e firme. Teste se ela não escorrega antes de começar.",
      },
    ],
    content: `${CAPA("triceps-no-banco", "tríceps no banco, com desenho de uma pessoa apoiando as mãos num banco atrás do corpo", T_TRI)}

<p><strong>O tríceps no banco é um exercício com o peso do corpo em que você apoia as mãos num banco atrás de você e dobra e estica os cotovelos.</strong> Trabalha principalmente o tríceps, a parte de trás do braço, com ajuda do peito e da frente do ombro. Também é chamado de mergulho no banco ou bench dip.</p>

<p>Num estudo com 13 homens experientes, o mergulho no banco trabalhou sobretudo o tríceps, mas pediu mais extensão do ombro (braço indo para trás) do que o mergulho na barra (McKenzie et al., 2022). Por isso vale fazer com cuidado e conhecer as trocas.</p>

<h2>Para que serve o tríceps no banco</h2>
<ul>
<li><strong>Tríceps:</strong> o músculo principal, que estica o cotovelo.</li>
<li><strong>Peitoral e deltoide anterior:</strong> ajudam no empurrar.</li>
<li><strong>Treino em casa:</strong> precisa só de uma cadeira firme, o que faz dele um dos exercícios de braço mais práticos sem equipamento.</li>
</ul>

<h2>Como fazer o tríceps no banco passo a passo</h2>
<ol>
<li>Sente na ponta de um banco firme e apoie as mãos na borda, ao lado do quadril, com os dedos para a frente.</li>
<li>Tire o quadril do banco e deixe-o bem perto da borda, quase raspando.</li>
<li>Comece com os joelhos dobrados e os pés no chão.</li>
<li>Dobre os cotovelos e desça o corpo, com os cotovelos apontando para trás, até o braço ficar mais ou menos paralelo ao chão.</li>
<li>Empurre o banco e estique os cotovelos para subir.</li>
</ol>

<h2>Como deixar mais fácil ou mais difícil</h2>
<ul>
<li><strong>Mais fácil:</strong> joelhos bem dobrados e pés perto do banco. Desça menos.</li>
<li><strong>Intermediário:</strong> pernas estendidas, com os calcanhares no chão.</li>
<li><strong>Mais difícil:</strong> pés apoiados em outro banco, ou uma anilha no colo (com alguém colocando).</li>
<li><strong>Progressão:</strong> o <a href="/blog/como-fazer-mergulho-paralelas">mergulho nas paralelas</a>, que ativou mais o tríceps que o banco no mesmo estudo.</li>
</ul>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Quadril longe do banco:</strong> o corpo vai para a frente e o ombro trabalha numa posição pior.</li>
<li><strong>Descer demais:</strong> passar muito do ângulo de 90 graus no cotovelo aumenta a exigência no ombro.</li>
<li><strong>Cotovelos abertos para os lados:</strong> tira o foco do tríceps. Aponte os cotovelos para trás.</li>
<li><strong>Ombros subindo para as orelhas:</strong> mantenha os ombros baixos e o peito aberto.</li>
<li><strong>Cadeira que escorrega:</strong> encoste na parede antes de começar.</li>
</ul>

<h2>Tríceps no banco é bom ou faz mal para o ombro?</h2>
<p>É um exercício válido, principalmente para quem treina em casa. O cuidado é com o ombro: como o braço vai para trás, quem já tem dor ou instabilidade no ombro costuma sentir. A regra prática é simples: se doer o ombro, não insista. Troque por um dos exercícios abaixo, que trabalham o mesmo músculo com o braço numa posição mais confortável.</p>

<h2>O que substitui o tríceps no banco</h2>
<ul>
<li><strong><a href="/blog/triceps-corda">Tríceps na polia com corda</a>:</strong> carga fácil de ajustar e ombro parado.</li>
<li><strong><a href="/blog/como-fazer-skull-crusher-triceps-testa">Tríceps testa</a>:</strong> deitado, com barra ou halteres.</li>
<li><strong>Tríceps francês:</strong> halter atrás da cabeça, sentado ou em pé.</li>
<li><strong>Supino fechado:</strong> trabalha tríceps e peito com carga maior.</li>
</ul>
<p>Para montar o treino completo do braço, veja <a href="/blog/treino-de-triceps">treino de tríceps</a>. Se nenhum desses serve para a sua academia, o <a href="/ferramentas/substituidor-de-exercicios?exercicio=triceps-banco">substituidor de exercícios</a> sugere trocas para o tríceps no banco pelo equipamento que você tem.</p>

<div class="yt-embed">
<p class="yt-caption">Ombro rolando para a frente e descida funda demais aparecem no vídeo, não no espelho. Veja como filmar o seu tríceps no banco para corrigir.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/L5w4DBU2la8?rel=0" title="Como filmar o seu exercício para eu corrigir a execução — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

${NAO_SE_COMPARE("Tem gente que faz 20 repetições com as pernas esticadas e quem começa com os joelhos dobrados.")}

<h2>Fontes</h2>
<ul>
<li>McKenzie A et al. ${a(pm("36293792"), "Bench, Bar, and Ring Dips: Do Kinematics and Muscle Activity Differ?")} Int J Environ Res Public Health, 2022.</li>
</ul>
`,
  },
  {
    slug: "levantamento-terra-sumo",
    title: T_SUMO,
    metaTitle: "Levantamento Terra Sumô: Como Fazer e Músculos Trabalhados",
    metaDescription:
      "Levantamento terra sumô usa pés afastados e mãos por dentro das pernas. Veja o passo a passo, os músculos trabalhados e a diferença para o terra comum.",
    excerpt:
      "O que o terra sumô trabalha, como fazer com barra, halter ou kettlebell, a diferença para o terra convencional, o stiff e o agachamento sumô, e o que substitui.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "7 min",
    author: "Montinho",
    tags: ["levantamento terra sumô", "terra sumô", "glúteos", "posterior de coxa", "musculação"],
    faq: [
      {
        question: "Qual parte do corpo o levantamento terra sumô trabalha?",
        answer:
          "Glúteos, quadríceps, adutores (parte de dentro da coxa), posteriores de coxa e as costas, que seguram o tronco. Comparado ao terra convencional, num estudo o sumô ativou mais o quadríceps, e o convencional ativou mais a panturrilha.",
      },
      {
        question: "Qual a diferença entre o levantamento terra sumô e o convencional?",
        answer:
          "No sumô, os pés ficam bem afastados (no estudo com atletas, 70 cm contra 32 cm), as pontas abertas e as mãos por dentro das pernas. O tronco fica mais vertical e a barra percorre uma distância menor. No convencional, os pés ficam na largura do quadril e as mãos por fora.",
      },
      {
        question: "Qual a diferença entre o terra sumô e o agachamento sumô?",
        answer:
          "No terra sumô, a barra sai do chão e você levanta o peso com quadril e pernas. No agachamento sumô, você segura o peso (halter, kettlebell ou barra nas costas) e desce e sobe, dobrando os joelhos.",
      },
      {
        question: "Qual a diferença entre levantamento terra e stiff?",
        answer:
          "No terra, a barra sai do chão em cada repetição e o joelho dobra bastante. No stiff, os joelhos ficam quase retos e o movimento vem do quadril, com mais trabalho nos posteriores de coxa.",
      },
      {
        question: "Dá para fazer o terra sumô com halter ou kettlebell?",
        answer:
          "Dá. Segure um halter ou kettlebell com as duas mãos entre as pernas. Se o peso ficar baixo demais, apoie os pés em dois steps para ganhar amplitude.",
      },
    ],
    content: `${CAPA("levantamento-terra-sumo", "levantamento terra sumô, com desenho de uma pessoa de pernas afastadas segurando uma barra", T_SUMO)}

<p><strong>O levantamento terra sumô é a variação do terra feita com os pés bem afastados, as pontas viradas para fora e as mãos segurando a barra por dentro das pernas.</strong> Trabalha glúteos, quadríceps, adutores, posteriores de coxa e as costas. Num estudo com atletas, o tronco ficou de 5 a 10 graus mais vertical e a barra percorreu uma distância de 25 a 40% menor do que no terra convencional (Escamilla et al., 2000).</p>

<p>Abaixo estão o passo a passo, o que muda em relação ao terra comum, as versões com halter e kettlebell e o que substitui.</p>

<h2>Músculos trabalhados no terra sumô</h2>
<ul>
<li><strong>Glúteos:</strong> estendem o quadril na subida.</li>
<li><strong>Quadríceps:</strong> num estudo com eletromiografia, o vasto medial e o vasto lateral ativaram mais no sumô do que no convencional (Escamilla et al., 2002).</li>
<li><strong>Adutores:</strong> a parte de dentro da coxa, que trabalha com as pernas abertas.</li>
<li><strong>Posteriores de coxa:</strong> ajudam a estender o quadril.</li>
<li><strong>Costas e abdômen:</strong> seguram o tronco firme durante todo o movimento.</li>
</ul>

<h2>Como fazer o levantamento terra sumô passo a passo</h2>
<ol>
<li>Afaste os pés bem além da largura dos ombros, com as pontas viradas para fora e a barra encostada nas canelas.</li>
<li>Agache dobrando quadril e joelhos, empurrando os joelhos para fora, na direção dos pés.</li>
<li>Segure a barra com as mãos por dentro das pernas, na largura dos ombros.</li>
<li>Peito aberto, coluna neutra e braços esticados. Contraia o abdômen antes de puxar.</li>
<li>Empurre o chão com os pés e suba, levando o quadril à frente até ficar de pé, sem jogar o tronco para trás.</li>
<li>Desça a barra com controle, pelo mesmo caminho.</li>
</ol>

<h2>Terra sumô ou terra convencional: a diferença</h2>
<table>
<thead><tr><th></th><th>Terra sumô</th><th>Terra convencional</th></tr></thead>
<tbody>
<tr><td>Base</td><td>Bem afastada (70 cm em média no estudo)</td><td>Na largura do quadril (32 cm)</td></tr>
<tr><td>Pontas dos pés</td><td>Abertas (cerca de 42 graus)</td><td>Pouco abertas (cerca de 14 graus)</td></tr>
<tr><td>Mãos</td><td>Por dentro das pernas</td><td>Por fora das pernas</td></tr>
<tr><td>Tronco</td><td>Mais vertical</td><td>Mais inclinado</td></tr>
<tr><td>Caminho da barra</td><td>25 a 40% menor</td><td>Maior</td></tr>
<tr><td>Mais ativação</td><td>Quadríceps</td><td>Panturrilha</td></tr>
</tbody>
</table>
<p>Fontes: Escamilla et al., 2000 (atletas de levantamento de peso) e 2002 (jogadores de futebol americano). Nenhum dos dois é "melhor". Na prática, o sumô costuma encaixar em quem tem quadril que abre bem, e o convencional em quem se sente mais firme com a base fechada. O passo a passo do convencional está em <a href="/blog/como-fazer-levantamento-terra-corretamente">como fazer levantamento terra</a>.</p>

<h2>Terra sumô com halter, kettlebell, Smith e step</h2>
<ul>
<li><strong>Com halter ou kettlebell:</strong> segure o peso com as duas mãos entre as pernas. É a forma mais fácil de aprender o movimento.</li>
<li><strong>Com step:</strong> com halter ou kettlebell, suba cada pé num step para o peso descer mais e aumentar a amplitude.</li>
<li><strong>No Smith:</strong> a barra corre num trilho; serve, mas tira o trabalho de equilíbrio.</li>
<li><strong>Com barra longa (livre):</strong> a versão clássica, que permite mais carga.</li>
</ul>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Joelhos caindo para dentro:</strong> empurre os joelhos para fora, na direção das pontas dos pés.</li>
<li><strong>Base larga demais:</strong> se o quadril não acompanha, os joelhos sofrem. Abra só até onde consegue manter o tronco firme.</li>
<li><strong>Quadril subindo antes da barra:</strong> o movimento vira um stiff e a lombar assume.</li>
<li><strong>Barra longe do corpo:</strong> mantenha a barra encostada nas pernas o caminho todo.</li>
</ul>

<div class="yt-embed">
<p class="yt-caption">Quadril travado deixa o terra sumô desconfortável e faz a lombar compensar. Uma sequência de mobilidade de quadril, lombar e joelho para fazer em casa. Para saber onde está a trava, faça o <a href="/ferramentas/teste-mobilidade">teste de mobilidade</a>.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/ILCXLmG2ucQ?rel=0" title="Mobilidade de inferiores: quadril, lombar e joelho soltos em casa — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Terra sumô, stiff e agachamento sumô: não confunda</h2>
<ul>
<li><strong>Stiff:</strong> joelhos quase retos e o movimento vem do quadril, com mais trabalho nos posteriores. Veja <a href="/blog/stiff-vs-levantamento-terra">stiff ou levantamento terra</a>.</li>
<li><strong><a href="/blog/agachamento-sumo">Agachamento sumô</a>:</strong> você segura o peso e desce e sobe, sem tirar a barra do chão a cada repetição.</li>
</ul>

<h2>O que substitui o terra sumô</h2>
<p>Agachamento sumô com halter ou kettlebell, <a href="/blog/como-fazer-hip-thrust">elevação pélvica</a> para os glúteos e cadeira adutora para a parte de dentro da coxa. Para saber quanto carregar no terra, a <a href="/ferramentas/calculadora-1rm">calculadora de 1RM</a> estima a sua carga máxima a partir de uma série que você já faz.</p>

${NAO_SE_COMPARE("A carga do terra muda muito de uma pessoa para outra: tamanho das pernas, do tronco e tempo de treino pesam no número.")}

<h2>Fontes</h2>
<ul>
<li>Escamilla RF et al. ${a(pm("10912892"), "A three-dimensional biomechanical analysis of sumo and conventional style deadlifts")}. Med Sci Sports Exerc, 2000.</li>
<li>Escamilla RF et al. ${a(pm("11932579"), "An electromyographic analysis of sumo and conventional style deadlifts")}. Med Sci Sports Exerc, 2002.</li>
</ul>
`,
  },
  {
    slug: "abdominal-bicicleta",
    title: T_BIKE,
    metaTitle: "Abdominal Bicicleta: Como Fazer, Músculos e se Emagrece",
    metaDescription:
      "Abdominal bicicleta combina rotação do tronco e pedalar no ar. Veja o passo a passo, a versão para iniciante, em pé, e se ele ajuda a perder barriga.",
    excerpt:
      "O que o abdominal bicicleta trabalha, como fazer devagar e com controle, as versões para iniciante e em pé, os erros e o que ele faz (e não faz) pela barriga.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["abdominal bicicleta", "abdômen", "oblíquos", "treino em casa", "core"],
    faq: [
      {
        question: "Para que serve o abdominal bicicleta?",
        answer:
          "Para trabalhar o abdômen com flexão e rotação do tronco ao mesmo tempo: o reto abdominal, que dobra o tronco, e os oblíquos, que fazem a rotação. Dá para fazer em casa, sem equipamento.",
      },
      {
        question: "O abdominal bicicleta emagrece ou perde barriga?",
        answer:
          "Sozinho, não. Exercício abdominal fortalece o músculo, mas não queima a gordura da barriga. Num estudo, 6 semanas de abdominais não mudaram a gordura nem a medida da cintura. A barriga diminui com a perda de gordura do corpo todo.",
      },
      {
        question: "Qual o outro nome do abdominal bicicleta?",
        answer:
          "Também é chamado de abdominal bicicletinha, abdominal pedalada ou, em inglês, bicycle crunch.",
      },
      {
        question: "Abdominal bicicleta trabalha qual parte do abdômen?",
        answer:
          "O abdômen inteiro trabalha, com destaque para os oblíquos (as laterais), por causa da rotação, e para o reto abdominal, que dobra o tronco.",
      },
      {
        question: "Como fazer abdominal bicicleta sendo iniciante?",
        answer:
          "Faça devagar, com os pés mais perto do chão nas pernas que estendem e menos rotação. Quem sente a lombar pode deixar uma perna dobrada com o pé apoiado e trabalhar um lado de cada vez.",
      },
    ],
    content: `${CAPA("abdominal-bicicleta", "abdominal bicicleta, com desenho de uma pessoa deitada pedalando no ar", T_BIKE)}

<p><strong>O abdominal bicicleta é um exercício de abdômen em que você, deitado, aproxima o cotovelo do joelho oposto enquanto as pernas "pedalam" no ar.</strong> Ele combina flexão do tronco, feita pelo reto abdominal, com rotação, feita pelos oblíquos. Dá para fazer em casa, sem equipamento, e também é chamado de bicicletinha ou bicycle crunch.</p>

<p>A pergunta que mais aparece é se ele perde barriga. Sozinho, não: o abdominal fortalece o músculo, mas não queima a gordura da região. Abaixo estão o passo a passo, as versões mais fáceis e os erros que mais vejo nos alunos.</p>

<h2>Músculos trabalhados no abdominal bicicleta</h2>
<ul>
<li><strong>Oblíquos (as laterais do abdômen):</strong> fazem a rotação do tronco.</li>
<li><strong>Reto abdominal:</strong> dobra o tronco, tirando os ombros do chão.</li>
<li><strong>Flexores do quadril:</strong> trazem o joelho ao peito.</li>
<li><strong>Transverso do abdômen:</strong> segura a lombar no chão durante o movimento.</li>
</ul>

<h2>Como fazer o abdominal bicicleta passo a passo</h2>
<ol>
<li>Deite de barriga para cima, com a lombar encostada no chão e as mãos leves atrás da cabeça, cotovelos abertos.</li>
<li>Tire os ombros do chão e leve os joelhos dobrados para cima, com as canelas paralelas ao chão.</li>
<li>Gire o tronco levando o cotovelo direito em direção ao joelho esquerdo, enquanto estica a perna direita.</li>
<li>Troque o lado: cotovelo esquerdo em direção ao joelho direito, esticando a perna esquerda.</li>
<li>Continue alternando, devagar, contando cada lado como uma repetição. Expire na rotação.</li>
</ol>

<h2>Abdominal bicicleta lento e controlado</h2>
<p>A versão rápida vira um balanço de pernas e cotovelos, com pouco trabalho do abdômen. Na prática, o que funciona é fazer devagar, segurando um segundo em cada rotação, com o ombro (não só o cotovelo) indo na direção do joelho. Menos repetições bem feitas valem mais que muitas rápidas.</p>

<h2>Versões para iniciante e em pé</h2>
<ul>
<li><strong>Iniciante:</strong> estenda a perna mais alta (longe do chão) e gire menos. Ou deixe uma perna dobrada com o pé apoiado e trabalhe um lado por vez.</li>
<li><strong>Em pé:</strong> mãos atrás da cabeça, eleve o joelho e leve o cotovelo oposto até ele, alternando. Pesa menos na lombar e serve para quem não gosta de deitar no chão.</li>
<li><strong>Com peso:</strong> caneleiras nos tornozelos deixam mais difícil. Só depois de fazer a versão normal com controle.</li>
</ul>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Puxar o pescoço com as mãos:</strong> as mãos só apoiam a cabeça.</li>
<li><strong>Lombar saindo do chão:</strong> se a lombar arqueia, leve as pernas mais para cima.</li>
<li><strong>Mexer só o cotovelo:</strong> quem gira é o tronco; o cotovelo só acompanha.</li>
<li><strong>Fazer rápido demais:</strong> o movimento perde o controle e o abdômen trabalha menos.</li>
</ul>

<h2>Abdominal bicicleta emagrece ou perde barriga?</h2>
<p>Não sozinho. Num estudo com 24 adultos sedentários, 6 semanas de abdominais, 5 vezes por semana, melhoraram a resistência do abdômen, mas não mudaram a gordura abdominal nem a medida da cintura (Vispute et al., 2011). A barriga diminui quando a gordura do corpo todo diminui, o que depende da alimentação e do treino como um todo. Veja <a href="/blog/como-perder-gordura-abdominal">como perder gordura abdominal</a> e, para fazer a conta, a <a href="/ferramentas/calculadora-deficit-calorico">calculadora de déficit calórico</a>.</p>
<p>Se a sua dúvida era a bicicleta de pedalar, a conta está em <a href="/blog/bicicleta-emagrece">bicicleta emagrece</a>.</p>

<div class="yt-embed">
<p class="yt-caption">A barriga diminui com a gordura do corpo todo. Veja como calcular quanto comer para emagrecer em menos de um minuto.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/KtmKJkZqkyw?rel=0" title="Quanto comer pra emagrecer? Calcule suas calorias — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Como encaixar no treino</h2>
<p>De 2 a 3 séries de 10 a 20 repetições de cada lado, devagar, junto com um exercício para a frente do abdômen e outro de estabilidade. Combina com o <a href="/blog/abdominal-supra">abdominal supra</a>, o <a href="/blog/abdominal-obliquo">abdominal oblíquo</a> e a <a href="/blog/prancha-lateral">prancha lateral</a>.</p>

${NAO_SE_COMPARE("Abdômen aparente depende muito de genética e de quanto de gordura cada corpo guarda na barriga.")}

<h2>Fontes</h2>
<ul>
<li>Vispute SS et al. ${a(pm("21804427"), "The effect of abdominal exercise on abdominal fat")}. J Strength Cond Res, 2011.</li>
</ul>
`,
  },
];
