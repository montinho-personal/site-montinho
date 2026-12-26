import type { BlogPost } from "./blog";

/**
 * Ponte de glúteo e farmer walk (26/12/2026). Itens M10 e M11 da pauta
 * (docs/seo/pauta.md). Planejador (Brasil): "ponte de glúteo" 12.100/mês,
 * "farmer walk" 9.900/mês. Pedido do Montinho: "Pode fazer os 2 artigos".
 *
 * Canibalização (sem acento e sem hífen, slug, título e app/): nenhum artigo
 * de ponte de glúteo nem de farmer walk / caminhada do fazendeiro. Vizinhos e
 * coerência:
 * - `como-fazer-hip-thrust` é a versão com as costas no banco; a página de
 *   substituição `/substituir/elevacao-pelvica` já diz que a ponte "é o mesmo movimento
 *   com as costas no chão: a amplitude é menor e a carga costuma ser menor".
 *   O texto segue essa linha e linka para lá.
 * - `forca-de-pegada-e-antebraco` e `como-fazer-encolhimento-trapezio` são os
 *   vizinhos do farmer walk; `estacoes-do-hyrox` traz a distância e as cargas
 *   do farmers carry pelo regulamento oficial, repetidas aqui com a mesma fonte.
 *
 * Pesquisa no SerpApi (celular, São Paulo): "ponte de glúteo", "farmer walk"
 * e "caminhada do fazendeiro". Evidência em
 * docs/seo/serp/ponte-de-gluteo-farmer-walk-2026-12-26.json. Formato: as duas
 * primeiras páginas são de vídeo e rede social (YouTube, Instagram, TikTok,
 * Reddit), com poucos textos; concorrência fraca, mas o vídeo domina.
 *
 * Sem número de estudo: textos de execução. Músculos pelo cadastro do site
 * (ponte-gluteo: glúteos; farmers-walk: antebraço e trapézio, core secundário).
 * Único dado de fora: farmers carry do HYROX (200 m e cargas), do regulamento
 * oficial. Ferramenta: Comparador de Exercícios (ponte x elevação pélvica;
 * farmer walk x encolhimento). O mapa de treino passa a apontar ponte-gluteo e
 * farmers-walk para os artigos.
 *
 * Capas no padrão vetorial do site (papel creme, título em duas linhas).
 */

const HYROX_RULEBOOK =
  '<a href="https://hyrox.com/rulebook/" target="_blank" rel="noopener noreferrer">HYROX — Rulebook (oficial)</a>';

export const PONTE_GLUTEO_FARMER_WALK_POSTS: BlogPost[] = [
  {
    slug: "ponte-de-gluteo",
    title: "Ponte de Glúteo: Como Fazer, Para Que Serve e Variações",
    metaTitle: "Ponte de Glúteo: Como Fazer, com Peso e Unilateral",
    metaDescription:
      "A ponte de glúteo é a elevação do quadril feita no chão. Veja como fazer, a diferença para a elevação pélvica e as variações com halter, barra, mini band e uma perna.",
    excerpt:
      "Para que serve a ponte de glúteo, como fazer no chão, a diferença para a elevação pélvica, as variações com peso, unilateral, isométrica, com mini band e com marcha, erros e séries.",
    category: "Treino",
    date: "2026-12-26",
    readTime: "7 min",
    author: "Montinho",
    tags: ["ponte de glúteo", "glúteos", "exercícios", "treino em casa", "musculação"],
    faq: [
      {
        question: "Para que serve a ponte de glúteo?",
        answer:
          "Para treinar o glúteo estendendo o quadril, deitado no chão e sem aparelho. Serve para aprender o movimento, para aquecer antes do treino de pernas e para treinar em casa.",
      },
      {
        question: "Qual a diferença entre ponte e elevação pélvica?",
        answer:
          "O movimento é o mesmo. Na ponte as costas ficam no chão; na elevação pélvica (hip thrust), no banco. No banco o quadril desce mais e dá para usar mais carga.",
      },
      {
        question: "Como fazer ponte de glúteo em casa?",
        answer:
          "Deite de barriga para cima num colchonete, dobre os joelhos, apoie os pés no chão e suba o quadril até alinhar ombros, quadril e joelhos. Segure um instante em cima e desça devagar.",
      },
      {
        question: "Como fazer a ponte de glúteos com peso?",
        answer:
          "Apoie um halter, uma anilha ou a barra sobre a dobra do quadril, segure com as mãos para não rolar e faça o mesmo movimento. Uma toalha dobrada ou um protetor entre o peso e o quadril deixa mais confortável.",
      },
      {
        question: "O que substitui a ponte de glúteo?",
        answer:
          "A elevação pélvica no banco, o hip thrust na máquina e a versão com uma perna só fazem o mesmo movimento. Agachamento búlgaro e stiff também treinam glúteo, com outro movimento.",
      },
      {
        question: "Como fazer a ponte de glúteo unilateral?",
        answer:
          "Na mesma posição, tire um pé do chão e suba o quadril só com a outra perna, sem deixar a bacia girar. É mais difícil que a ponte com os dois pés, mesmo sem peso.",
      },
      {
        question: "O que é ponte de glúteo isométrica?",
        answer:
          "É subir o quadril e ficar parado em cima, com o glúteo contraído, em vez de subir e descer. Dá para segurar de 20 a 30 segundos por série.",
      },
      {
        question: "Ponte de glúteo com mini band: para que serve?",
        answer:
          "A mini band logo acima dos joelhos puxa as pernas para dentro. Você precisa empurrar os joelhos para fora durante a subida, o que cobra também a lateral do quadril.",
      },
      {
        question: "Ponte de glúteo dá resultado?",
        answer:
          "Dá, se ficar difícil com o tempo: mais repetições, uma perna só ou peso no quadril. Sem progressão, ela vira só aquecimento.",
      },
      {
        question: "Sinto a ponte na lombar ou na coxa de trás. O que fazer?",
        answer:
          "Na lombar: você está subindo demais; pare quando ombros, quadril e joelhos estiverem em linha. Na coxa de trás: os pés estão longe; traga os calcanhares para mais perto do quadril.",
      },
    ],
    content: `<img src="/blog-images/ponte-de-gluteo-capa.webp" alt="Capa: Ponte de glúteo. Como fazer, variações e erros. Ilustração de uma pessoa deitada com o quadril elevado sobre um colchonete" title="Ponte de Glúteo: Como Fazer, Para Que Serve e Variações — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;"/>

<p><strong>A ponte de glúteo</strong> é a elevação do quadril feita deitado no chão: joelhos dobrados, pés apoiados, e o quadril sobe até alinhar com ombros e joelhos. Trabalha o glúteo, com ajuda da parte de trás da coxa, e não pede aparelho nenhum.</p>

<h2>Para que serve a ponte de glúteo?</h2>
<ul>
<li><strong>Aprender o movimento</strong> de estender o quadril com o glúteo, antes de ir para a elevação pélvica com barra.</li>
<li><strong>Aquecer</strong> antes do treino de pernas: uma ou duas séries leves já fazem você sentir o glúteo.</li>
<li><strong>Treinar em casa</strong>, só com um colchonete. Veja o <a href="/blog/treino-de-gluteos-em-casa">treino de glúteos em casa</a>.</li>
<li><strong>Fechar o treino</strong> com séries mais longas, depois dos exercícios pesados.</li>
</ul>

<h2>Como fazer a ponte de glúteo no chão</h2>
<ol>
<li>Deite de barriga para cima num colchonete, com os braços ao lado do corpo.</li>
<li>Dobre os joelhos e apoie os pés no chão, na largura do quadril, com os calcanhares a mais ou menos um palmo do bumbum.</li>
<li>Firme o abdômen e empurre o chão com os calcanhares.</li>
<li>Suba o quadril até formar uma linha entre ombros, quadril e joelhos.</li>
<li>Aperte o glúteo em cima por um instante.</li>
<li>Desça devagar, sem soltar o corpo no chão, e repita.</li>
</ol>
<p>O pescoço fica relaxado, olhando para o teto. O apoio em cima é nos ombros, não na nuca.</p>

<h2>Ponte de glúteo e elevação pélvica: qual a diferença?</h2>
<p>O movimento é o mesmo. Muda onde as costas ficam.</p>
<table>
<thead><tr><th></th><th>Ponte de glúteo</th><th>Elevação pélvica (hip thrust)</th></tr></thead>
<tbody>
<tr><td>Apoio das costas</td><td>No chão</td><td>No banco</td></tr>
<tr><td>Quanto o quadril desce</td><td>Menos: o chão para o movimento</td><td>Mais</td></tr>
<tr><td>Carga</td><td>Costuma ser menor</td><td>Dá para usar mais</td></tr>
<tr><td>Onde fazer</td><td>Em qualquer lugar</td><td>Precisa de banco e, em geral, de barra</td></tr>
</tbody>
</table>
<p>Por isso muita gente chama a ponte de "elevação pélvica no solo". Quando a ponte ficar fácil, o passo seguinte é o banco: veja <a href="/blog/como-fazer-hip-thrust">como fazer hip thrust (elevação pélvica)</a> e <a href="/substituir/elevacao-pelvica">o que substitui a elevação pélvica</a>.</p>

<h2>Variações da ponte de glúteo</h2>
<ul>
<li><strong>Com peso (halter, anilha ou barra):</strong> o peso vai sobre a dobra do quadril, seguro pelas mãos. Uma toalha dobrada ou um protetor deixa mais confortável.</li>
<li><strong>Unilateral (uma perna):</strong> um pé sai do chão e a outra perna faz todo o trabalho. Cuide para a bacia não girar.</li>
<li><strong>Isométrica:</strong> suba e fique parado em cima, com o glúteo contraído, de 20 a 30 segundos.</li>
<li><strong>Com mini band:</strong> o elástico fica logo acima dos joelhos, e você empurra os joelhos para fora durante a subida. Cobra também a lateral do quadril. Veja <a href="/blog/exercicios-para-gluteo-medio">exercícios para glúteo médio</a>.</li>
<li><strong>Com marcha:</strong> com o quadril em cima, tire um pé do chão, volte, tire o outro, sem deixar o quadril cair.</li>
<li><strong>Com os pés elevados:</strong> os pés ficam num degrau ou no sofá. O quadril percorre um caminho maior.</li>
</ul>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Subir demais e arquear a lombar.</strong> Pare na linha ombros, quadril e joelhos.</li>
<li><strong>Pés longe do quadril.</strong> A força vai para a parte de trás da coxa. Traga os calcanhares para perto.</li>
<li><strong>Empurrar com a ponta dos pés.</strong> A força sai do calcanhar.</li>
<li><strong>Fazer rápido, quicando.</strong> Sem a pausa em cima, o glúteo trabalha menos.</li>
<li><strong>Joelhos caindo para dentro.</strong> Eles seguem a linha dos pés.</li>
<li><strong>Apoiar na nuca.</strong> O peso fica nos ombros.</li>
</ul>

<h2>Quantas séries e repetições?</h2>
<p>Como ponto de partida, <strong>3 séries de 12 a 20 repetições</strong>, com um instante de pausa em cima. Quando 20 repetições ficarem fáceis, não adianta só somar mais: passe para uma perna, ponha peso no quadril ou vá para o banco. A progressão é o que faz o exercício continuar rendendo.</p>
<p>Se a ponte incomoda a lombar mesmo com a execução ajustada, pare e procure um médico ou fisioterapeuta. Veja <a href="/blog/dor-lombar-na-musculacao">dor lombar na musculação</a>.</p>

<h2>O que substitui a ponte de glúteo?</h2>
<p>O mesmo movimento aparece na elevação pélvica no banco, no hip thrust na máquina e na versão com uma perna. <a href="/blog/agachamento-bulgaro-como-fazer">Agachamento búlgaro</a> e <a href="/blog/como-fazer-stiff">stiff</a> também treinam glúteo, com outro movimento: entram junto, não no lugar.</p>

<h2>Não se compare</h2>
<p>Tem gente que faz elevação pélvica com a barra cheia e gente que está começando pela ponte no colchonete. Uma não está atrasada em relação à outra: cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é escolher uma versão que você consiga fazer bem hoje e deixá-la um pouco mais difícil com o tempo.</p>

<h2>Leia também</h2>
<ul>
<li><a href="/blog/como-fazer-hip-thrust">Como fazer hip thrust (elevação pélvica)</a></li>
<li><a href="/blog/exercicios-para-gluteo-medio">Exercícios para glúteo médio</a></li>
<li><a href="/blog/treino-de-gluteos-em-casa">Treino de glúteos em casa</a></li>
<li><a href="/blog/treino-de-gluteos-feminino">Treino de glúteos feminino</a></li>
</ul>`,
  },
  {
    slug: "farmer-walk",
    title: "Farmer Walk: Para Que Serve e Como Fazer a Caminhada do Fazendeiro",
    metaTitle: "Farmer Walk: Para Que Serve, Como Fazer e Músculos",
    metaDescription:
      "Farmer walk é a caminhada do fazendeiro: andar segurando um peso em cada mão. Veja para que serve, os músculos trabalhados, como fazer com halteres e as variações.",
    excerpt:
      "O que é o farmer walk (caminhada do fazendeiro), para que serve, músculos trabalhados, como fazer com halteres e kettlebell, a versão unilateral, quanto peso e distância, erros e o farmers carry do HYROX.",
    category: "Treino",
    date: "2026-12-26",
    readTime: "7 min",
    author: "Montinho",
    tags: ["farmer walk", "caminhada do fazendeiro", "antebraço", "trapézio", "exercícios"],
    faq: [
      {
        question: "Para que serve o farmer walk?",
        answer:
          "Para treinar a pegada, o antebraço e o trapézio, com o abdômen e a lombar segurando o tronco reto enquanto você anda com peso. Também é uma das estações do HYROX.",
      },
      {
        question: "Como fazer um farmer walk?",
        answer:
          "Pegue um halter ou kettlebell em cada mão, levante como num levantamento terra, fique reto e caminhe com passos curtos, sem balançar o tronco. No fim, desça os pesos dobrando joelhos e quadril.",
      },
      {
        question: "Qual é a tradução de farmer walk e de farmer carry?",
        answer:
          "Caminhada do fazendeiro. Farmer's walk, farmer walk, farmer carry e farmers carry são nomes do mesmo exercício.",
      },
      {
        question: "Quais músculos o farmer walk trabalha?",
        answer:
          "Antebraço (pegada) e trapézio são os principais. Abdômen, lombar, ombros e pernas trabalham para manter o corpo reto e andar com a carga.",
      },
      {
        question: "O que substitui o farmer walk?",
        answer:
          "Sem espaço para andar, segure os pesos parado pelo mesmo tempo ou marche no lugar. Para a pegada, ficar pendurado na barra fixa; para o trapézio, o encolhimento.",
      },
      {
        question: "Como fazer a caminhada do fazendeiro em casa?",
        answer:
          "Com dois galões de água, duas sacolas ou duas mochilas de peso parecido. Ande pelo corredor, ida e volta, com o tronco reto.",
      },
      {
        question: "Quanto tempo dura a caminhada do fazendeiro?",
        answer:
          "Cada série costuma durar de 20 a 40 segundos, ou de 20 a 40 metros. Quando a mão começa a abrir, a série acabou.",
      },
      {
        question: "O que é o farmer walk unilateral?",
        answer:
          "É andar com peso numa mão só, também chamado de suitcase carry (carregar a mala). O abdômen do lado oposto trabalha para o tronco não inclinar.",
      },
      {
        question: "Farmer walk pesado ou leve?",
        answer:
          "Pesado e curto treina mais a força de pegada; mais leve e longo treina a resistência. Nos dois casos, a carga certa é a que deixa você andar reto.",
      },
      {
        question: "Quanto peso tem o farmers carry do HYROX?",
        answer:
          "São 200 m com um kettlebell em cada mão: 2 × 16 kg (mulheres Open), 2 × 24 kg (homens Open e mulheres Pro) e 2 × 32 kg (homens Pro), pelo regulamento oficial.",
      },
    ],
    content: `<img src="/blog-images/farmer-walk-capa.webp" alt="Capa: Farmer walk. A caminhada do fazendeiro. Ilustração de uma pessoa de pé segurando um kettlebell em cada mão" title="Farmer Walk: Para Que Serve e Como Fazer a Caminhada do Fazendeiro — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;"/>

<p><strong>Farmer walk</strong>, em português <strong>caminhada do fazendeiro</strong>, é andar segurando um peso em cada mão, com os braços ao lado do corpo e o tronco reto. Treina a pegada, o antebraço e o trapézio, e cobra o abdômen para o corpo não balançar.</p>

<h2>Farmer walk em português: os nomes do exercício</h2>
<p>Farmer's walk, farmer walk, farmer carry e farmers carry são o mesmo exercício. A tradução é <strong>caminhada do fazendeiro</strong>: o nome vem de carregar um balde em cada mão.</p>

<h2>Para que serve o farmer walk?</h2>
<ul>
<li><strong>Força de pegada:</strong> a mão precisa segurar o peso durante a série inteira. Ajuda na barra fixa, na remada e no levantamento terra. Veja <a href="/blog/forca-de-pegada-e-antebraco">força de pegada e antebraço</a>.</li>
<li><strong>Trapézio e parte de cima das costas:</strong> eles seguram os ombros no lugar com a carga puxando para baixo.</li>
<li><strong>Tronco firme:</strong> abdômen e lombar trabalham para você andar sem inclinar.</li>
<li><strong>Condicionamento:</strong> andar com carga sobe a respiração rápido, sem impacto.</li>
<li><strong>Dia a dia:</strong> é o gesto de carregar sacolas e malas.</li>
</ul>

<h2>Quais músculos o farmer walk trabalha?</h2>
<table>
<thead><tr><th>Músculo</th><th>O que faz no exercício</th></tr></thead>
<tbody>
<tr><td><strong>Antebraço</strong></td><td>Mantém a mão fechada no peso</td></tr>
<tr><td><strong>Trapézio</strong></td><td>Segura os ombros contra a carga</td></tr>
<tr><td>Abdômen e lombar</td><td>Mantêm o tronco reto a cada passo</td></tr>
<tr><td>Ombros</td><td>Estabilizam os braços ao lado do corpo</td></tr>
<tr><td>Glúteos e pernas</td><td>Levam o corpo e a carga para a frente</td></tr>
</tbody>
</table>

<h2>Como fazer o farmer walk com halteres</h2>
<ol>
<li>Coloque um halter de cada lado dos pés.</li>
<li>Agache dobrando joelhos e quadril, com as costas retas, e segure os halteres pelo meio da pegada.</li>
<li>Firme o abdômen e levante empurrando o chão, como num <a href="/blog/como-fazer-levantamento-terra-corretamente">levantamento terra</a>.</li>
<li>Fique reto: peito aberto, ombros para trás e para baixo, olhar à frente.</li>
<li>Caminhe com passos curtos e firmes, sem deixar os pesos baterem nas pernas.</li>
<li>No fim do percurso, pare, e desça os pesos do mesmo jeito que levantou.</li>
</ol>
<p>Com <strong>kettlebell</strong> é igual; a alça costuma ser mais confortável para a mão. Veja <a href="/blog/kettlebell-para-musculacao">kettlebell para musculação</a>.</p>

<h2>Variações do farmer walk</h2>
<ul>
<li><strong>Unilateral (suitcase carry):</strong> peso numa mão só. O abdômen do lado oposto trabalha para o tronco não inclinar. Troque de lado na volta.</li>
<li><strong>Pesado e curto:</strong> carga alta, 10 a 20 metros. Treina mais a força de pegada.</li>
<li><strong>Leve e longo:</strong> carga moderada, 40 metros ou mais. Treina a resistência e o fôlego.</li>
<li><strong>Com barra hexagonal (trap bar):</strong> você fica dentro da barra, o que permite mais carga.</li>
<li><strong>Parado ou marchando no lugar:</strong> para quem não tem espaço para andar.</li>
</ul>

<h2>Quanto peso, quanta distância e quanto tempo?</h2>
<p>Como ponto de partida, <strong>3 a 4 séries de 20 a 40 metros</strong> (ou de 20 a 40 segundos), com descanso de 1 a 2 minutos. Comece com uma carga que deixe você andar reto do começo ao fim. A série acaba quando a mão começa a abrir ou o tronco começa a inclinar, não quando o peso cai.</p>
<p>Para progredir, mude uma coisa por vez: mais peso, mais distância ou menos descanso.</p>

<h2>Farmers carry no HYROX</h2>
<p>O farmers carry é a sexta estação do HYROX: <strong>200 metros</strong> com um kettlebell em cada mão. Pelo regulamento oficial:</p>
<table>
<thead><tr><th>Categoria</th><th>Carga</th></tr></thead>
<tbody>
<tr><td>Mulheres Open</td><td>2 × 16 kg</td></tr>
<tr><td>Homens Open</td><td>2 × 24 kg</td></tr>
<tr><td>Mulheres Pro</td><td>2 × 24 kg</td></tr>
<tr><td>Homens Pro</td><td>2 × 32 kg</td></tr>
</tbody>
</table>
<p>Veja as outras em <a href="/blog/estacoes-do-hyrox">estações do Hyrox</a> e como se preparar em <a href="/blog/treino-de-hyrox">treino de Hyrox</a>.</p>

<h2>Erros mais comuns</h2>
<ul>
<li><strong>Levantar os pesos com as costas curvadas.</strong> A subida e a descida são um agachamento, não uma reverência.</li>
<li><strong>Encolher os ombros até as orelhas.</strong> Eles ficam para trás e para baixo.</li>
<li><strong>Inclinar o tronco para a frente ou para o lado.</strong> Sinal de carga alta demais.</li>
<li><strong>Passos largos e apressados.</strong> Os pesos balançam e batem nas pernas.</li>
<li><strong>Soltar os pesos no chão de qualquer jeito.</strong> Desça com controle.</li>
</ul>

<h2>O que substitui o farmer walk?</h2>
<ul>
<li><strong>Sem espaço:</strong> segure os pesos parado pelo mesmo tempo, ou marche no lugar.</li>
<li><strong>Para a pegada:</strong> ficar pendurado na barra fixa.</li>
<li><strong>Para o trapézio:</strong> o <a href="/blog/como-fazer-encolhimento-trapezio">encolhimento</a>.</li>
<li><strong>Em casa:</strong> dois galões de água, duas sacolas ou duas mochilas de peso parecido.</li>
</ul>

<h2>Onde encaixar no treino</h2>
<p>No fim do treino de costas ou de pernas, ou como parte do condicionamento. Antes de exercícios que dependem da pegada, como terra e barra fixa, ele atrapalha: a mão chega cansada.</p>
<p>Se a lombar dói durante a caminhada mesmo com carga leve, pare e procure um médico ou fisioterapeuta. Veja <a href="/blog/dor-lombar-na-musculacao">dor lombar na musculação</a>.</p>

<h2>Não se compare</h2>
<p>Nos vídeos aparece gente andando com halteres enormes. A carga do outro não diz nada sobre a sua: cada um tem a própria genética, rotina e história, com altos e baixos. O farmer walk rende quando você anda reto com um peso que consegue segurar, e aumenta aos poucos.</p>

<h2>Fontes</h2>
<ul>
<li>${HYROX_RULEBOOK}: distância e cargas do farmers carry por categoria</li>
</ul>

<h2>Leia também</h2>
<ul>
<li><a href="/blog/forca-de-pegada-e-antebraco">Força de pegada e antebraço</a></li>
<li><a href="/blog/como-fazer-encolhimento-trapezio">Como fazer encolhimento de trapézio</a></li>
<li><a href="/blog/estacoes-do-hyrox">Estações do Hyrox</a></li>
<li><a href="/blog/kettlebell-para-musculacao">Kettlebell para musculação</a></li>
</ul>`,
  },
];
