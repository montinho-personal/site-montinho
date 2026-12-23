import type { BlogPost } from "./blog";

/**
 * Dois artigos de fim de ano (F1 e F4 da pauta, docs/seo/pauta.md), pedidos
 * pelo Montinho em 08/12/2026 ("Pode fazer").
 *
 * PESQUISA (SerpApi, 08/12/2026, celular, São Paulo; evidência em
 * docs/seo/serp/fim-de-ano-2026-12-08.json)
 * - "academia abre no natal": autocompletar (Smart Fit, Gaviões, "alguma
 *   academia", "academia aberta no natal"); PAA "A Smart Fit fecha no
 *   Natal?" e "Tem academia 24 horas?"; resultados dominados por posts de
 *   Instagram de academias e pela cidade de Natal (RN). Busca local (mapa).
 * - "presente para quem treina": autocompletar (musculação, jiu-jitsu,
 *   crossfit, academia, muay thai, masculino, treinador de academia e de
 *   corrida, cesta); PAA (o que pessoas fitness gostam de ganhar, rato de
 *   academia, presente para personal). Visão de IA por faixa de preço, com
 *   produto e marca; cita Netshoes, Estadão, G1, Droga Raia. Ranqueiam lojas
 *   (On, Netshoes, adidas, Imaginarium), Pinterest e Reddit.
 *
 * FONTES
 * - Horários: páginas oficiais de cada unidade da Smart Fit em Barueri,
 *   consultadas em 08/12/2026 (a rede mostra o horário de feriado por
 *   unidade). Natal e Ano Novo de 2026 ainda sem horário especial publicado:
 *   a página diz isso e uma tarefa agendada confere de novo em 19/12 e 23/12.
 * - Bluefit, Bodytech e Bio Ritmo: os sites não mostraram o horário das
 *   unidades neste ambiente; o texto não inventa horário para elas.
 * - O artigo de presentes é de experiência de quem atende: sem preço, sem
 *   marca e sem link de afiliado.
 *
 * CANIBALIZAÇÃO (normalizada): `academias-abertas-nos-feriados` é o guia
 * genérico de feriado, sem data nem horário; este é o de Natal e Ano Novo
 * de 2026, com horário por unidade, e os dois se linkam. Presentes: só há
 * `presente-fitness-dia-das-maes` e `-dia-dos-pais`, de outra data.
 *
 * FERRAMENTA: os dois em ARTIGOS_SEM_FERRAMENTA.
 */

const CAPA = (slug: string, alt: string, titulo: string) =>
  `<img src="/blog-images/${slug}-capa.webp" alt="Capa: ${alt}" title="${titulo} — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;margin:0 0 2rem" />`;

const a = (href: string, txt: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
const sf = (slug: string) => `https://www.smartfit.com.br/academias/${slug}`;

const T_ACAD = "Academia Abre no Natal e no Ano Novo 2026? Horários";
const T_PRES = "Presente de Natal para Quem Treina: Ideias que Usam";

export const FIM_DE_ANO_POSTS: BlogPost[] = [
  {
    slug: "academia-abre-no-natal-e-ano-novo-2026",
    title: T_ACAD,
    metaTitle: "Academia Abre no Natal e no Ano Novo 2026? Horários",
    metaDescription:
      "As unidades da Smart Fit em Barueri e Alphaville abrem em feriado das 8h às 14h ou às 17h. Veja unidade por unidade e o que muda em 24, 25, 31/12 e 1º/1.",
    excerpt:
      "Horário de feriado de cada unidade da Smart Fit em Barueri e Alphaville, o que muda em 24, 25 e 31 de dezembro e 1º de janeiro, e como confirmar antes de sair de casa.",
    category: "Academias",
    date: "2026-12-08",
    updatedAt: "2026-12-23",
    readTime: "5 min",
    author: "Montinho",
    tags: ["academia", "natal", "ano novo", "feriado", "Barueri", "Alphaville", "Smart Fit"],
    faq: [
      {
        question: "A academia abre no Natal?",
        answer:
          "As grandes redes costumam abrir nos feriados com horário reduzido, mas Natal e Ano Novo podem ter horário especial. Em 23/12/2026, as unidades da Smart Fit em Barueri mostravam horário de feriado das 8h às 14h ou das 8h às 17h, conforme a unidade, e a rede não tinha publicado horário especial para 25/12. Sem aviso da rede, vale o horário de feriado da unidade.",
      },
      {
        question: "A Smart Fit fecha no Natal?",
        answer:
          "Até 23/12/2026, a rede não tinha publicado horário especial para o Natal de 2026 nas páginas das unidades de Barueri, que mostravam o horário de feriado comum. Sem aviso da rede, vale esse horário de feriado; confira no app ou na página da unidade antes de ir.",
      },
      {
        question: "A academia abre dia 24 e dia 31 de dezembro?",
        answer:
          "24 e 31 de dezembro não são feriados nacionais, então a regra geral é o horário de dia útil (ou de sábado, quando cair no fim de semana). Muitas academias fecham mais cedo nessas vésperas; confirme o horário da sua unidade.",
      },
      {
        question: "A academia abre dia 1º de janeiro de 2027?",
        answer:
          "1º de janeiro é feriado nacional. Vale o horário de feriado da unidade, a não ser que a rede publique um horário especial. Esta página será atualizada com o que as redes divulgarem.",
      },
      {
        question: "Como saber se a minha academia vai abrir no feriado?",
        answer:
          "Olhe a página da unidade no site da rede ou o aplicativo, que é onde a academia publica horário de feriado. O horário do Google Maps nem sempre é atualizado pela academia; na dúvida, ligue ou pergunte na recepção.",
      },
      {
        question: "E se a academia estiver fechada no feriado?",
        answer:
          "Um ou dois dias sem academia não mudam o resultado. Dá para fazer um treino curto em casa ou no condomínio, ou trocar o dia de treino na semana. O que pesa é emendar o feriado em duas semanas paradas.",
      },
    ],
    content: `${CAPA("academia-abre-no-natal-e-ano-novo-2026", "Academia no Natal e no Ano Novo 2026, horários em Barueri", T_ACAD)}
<p><strong>Resposta curta:</strong> as unidades da Smart Fit em Barueri e Alphaville abrem nos feriados, das <strong>8h às 14h ou das 8h às 17h</strong>, conforme a unidade (página oficial de cada uma, consultada em 08/12 e de novo em 23/12/2026). <strong>A rede não publicou horário especial para o Natal (25/12) e o Ano Novo (1º/1) até 23/12; vale o horário de feriado da unidade.</strong> Bluefit, Bodytech e Bio Ritmo também não publicaram horário especial nos sites.</p>

<h2>Horário de feriado das unidades em Barueri e Alphaville</h2>
<p>Horário que cada unidade mostra no site oficial da Smart Fit para feriados (consultas em 08/12 e 23/12/2026; o horário de feriado não mudou):</p>
<table>
<thead><tr><th>Unidade</th><th>Feriado</th><th>Natal e Ano Novo 2026</th></tr></thead>
<tbody>
<tr><td>${a(sf("sodimac-alphaville"), "Sodimac Alphaville")} (Alameda Araguaia, 1801)</td><td>8h às 17h</td><td>aguardando a rede divulgar</td></tr>
<tr><td>${a(sf("carrefour-hiper-tambore"), "Carrefour Hiper Tamboré")} (Alameda Araguaia, 2751)</td><td>8h às 17h</td><td>aguardando a rede divulgar</td></tr>
<tr><td>${a(sf("barueri-av-zelia"), "Barueri - Av. Zélia")} (Avenida Zélia, 1250)</td><td>8h às 17h</td><td>aguardando a rede divulgar</td></tr>
<tr><td>${a(sf("barueri-centro"), "Barueri Centro")} (Av. Vinte e Seis de Março, 701)</td><td>8h às 14h</td><td>aguardando a rede divulgar</td></tr>
<tr><td>${a(sf("parque-shopping-barueri"), "Parque Shopping Barueri")} (R. Gen. de Divisão Pedro Rodrigues da Silva, 400)</td><td>8h às 14h</td><td>aguardando a rede divulgar</td></tr>
</tbody>
</table>
<p>Bluefit, Bodytech e Bio Ritmo também têm unidades na região, mas os sites delas não mostraram o horário das unidades quando consultamos; por isso não estão na tabela. Veja os guias de cada uma: <a href="/blog/smart-fit-alphaville">Smart Fit Alphaville</a>, <a href="/blog/smart-fit-barueri">Smart Fit Barueri</a>, <a href="/blog/bluefit-alphaville">Bluefit Alphaville</a>, <a href="/blog/bluefit-tambore">Bluefit Tamboré</a> e <a href="/blog/bodytech-alphaville">Bodytech Alphaville</a>.</p>

<h2>24, 25, 31 de dezembro e 1º de janeiro: o que muda</h2>
<ul>
<li><strong>24/12 (quinta-feira):</strong> não é feriado nacional. A regra geral é o horário de dia útil, mas é comum a academia fechar mais cedo na véspera de Natal.</li>
<li><strong>25/12 (sexta-feira), Natal:</strong> feriado nacional. Vale o horário de feriado da unidade, a não ser que a rede publique um horário especial.</li>
<li><strong>31/12 (quinta-feira):</strong> não é feriado nacional. Mesma lógica do dia 24: horário de dia útil, com chance de fechar mais cedo.</li>
<li><strong>1º/1/2027 (sexta-feira), Ano Novo:</strong> feriado nacional. Horário de feriado ou especial.</li>
</ul>
<p>Quando a rede publicar o horário especial, ele aparece na página da unidade e no aplicativo. A gente atualiza a tabela acima.</p>

<h2>Como confirmar antes de sair de casa</h2>
<ol>
<li><strong>Página da unidade no site da rede</strong> ou no aplicativo: é onde a academia publica o horário de feriado.</li>
<li><strong>Recepção ou telefone da unidade</strong>, se a sua academia não publica online.</li>
<li><strong>Google Maps</strong> só como último recurso: o horário de feriado ali depende de a academia ter atualizado o perfil.</li>
</ol>

<h2>Academia fechada? O treino não precisa parar</h2>
<p>Um ou dois dias sem academia não mudam nada. O que pesa é o feriado virar duas semanas paradas. Se a sua unidade fechar, dá para fazer um treino curto em casa ou no condomínio, ou mudar o dia de treino na semana:</p>
<ul>
<li><a href="/blog/como-treinar-em-casa-nos-feriados">Como treinar em casa nos feriados</a></li>
<li><a href="/blog/o-que-fazer-entre-natal-e-ano-novo">O que fazer entre o Natal e o Ano Novo</a></li>
<li><a href="/blog/como-nao-perder-o-shape-no-natal">Como não perder o shape no Natal</a></li>
<li><a href="/blog/academias-abertas-nos-feriados">Academias abertas nos feriados: guia para não parar</a></li>
</ul>

<h2>Não se compare</h2>
<p>Tem gente que treina no dia 25 de manhã e quem só volta no dia 2. Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é você voltar para a rotina logo depois das festas e manter o ritmo no resto do ano.</p>

<h2>Fontes</h2>
<ul>
<li>Smart Fit, páginas oficiais das unidades ${a(sf("sodimac-alphaville"), "Sodimac Alphaville")}, ${a(sf("carrefour-hiper-tambore"), "Carrefour Hiper Tamboré")}, ${a(sf("barueri-av-zelia"), "Barueri - Av. Zélia")}, ${a(sf("barueri-centro"), "Barueri Centro")} e ${a(sf("parque-shopping-barueri"), "Parque Shopping Barueri")}, consultadas em 08/12 e 23/12/2026.</li>
</ul>
`,
  },
  {
    slug: "presente-de-natal-para-quem-treina",
    title: T_PRES,
    metaTitle: "Presente de Natal para Quem Treina: Ideias que Usam",
    metaDescription:
      "Presente para quem treina musculação, corre ou luta: o que a pessoa usa de verdade, o que evitar e o que dar para o personal. Ideias de quem vive a academia.",
    excerpt:
      "Ideias de presente de Natal para quem treina musculação, corrida, jiu-jitsu, muay thai e crossfit, o que costuma encalhar e o que dar de presente para o personal.",
    category: "Hábitos",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["presente", "natal", "academia", "musculação", "corrida", "lutas"],
    faq: [
      {
        question: "O que dar de presente para quem treina?",
        answer:
          "O que a pessoa usa toda semana e gasta: garrafa, coqueteleira, toalha de academia, meias esportivas, mochila de treino, elástico ou corda de pular. Roupa e tênis só se você souber o tamanho e o modelo, ou com troca garantida.",
      },
      {
        question: "O que dar de presente para um rato de academia?",
        answer:
          "Quem já treina há anos costuma ter o básico. Prefira o que ele repõe sempre (meias, toalha, coqueteleira) ou algo que ele já pediu, como munhequeira ou straps. Na dúvida, pergunte o que está gasto na mochila.",
      },
      {
        question: "Presente barato para quem treina?",
        answer:
          "Garrafa, coqueteleira, toalha pequena, meias esportivas, mini band (elástico curto) e corda de pular. São baratos e quem treina usa toda semana.",
      },
      {
        question: "Dá para dar suplemento de presente?",
        answer:
          "Só se a pessoa já usa e você sabe qual, como a creatina ou o whey que ela compra. Suplemento novo, sem saber se ela precisa ou se tolera, costuma encalhar no armário.",
      },
      {
        question: "O que dar de presente para o personal trainer?",
        answer:
          "Um bilhete dizendo o que mudou no seu treino, uma avaliação no Google ou a indicação de um amigo valem muito para quem vive disso. Se quiser algo físico, vale o mesmo critério: algo útil que ele usa no dia a dia de trabalho.",
      },
      {
        question: "Cesta de presente para quem treina: o que colocar?",
        answer:
          "Itens pequenos e úteis numa mochila ou bolsa de treino: garrafa, coqueteleira, toalha, meias, um elástico e, se a pessoa já usa, o suplemento que ela compra.",
      },
    ],
    content: `${CAPA("presente-de-natal-para-quem-treina", "presente de Natal para quem treina", T_PRES)}
<p><strong>Resposta curta:</strong> quem treina gosta de ganhar o que usa toda semana e gasta: <strong>garrafa, coqueteleira, toalha, meias esportivas, mochila de treino, elástico ou corda de pular</strong>. Roupa e tênis são ótimos presentes só quando você sabe o tamanho e o modelo. Abaixo, as ideias por tipo de treino, o que costuma encalhar e o que dar para o personal.</p>

<h2>Presentes que quem faz musculação usa de verdade</h2>
<ul>
<li><strong>Garrafa ou squeeze</strong> que caiba no porta-copo do aparelho e não vaze na mochila.</li>
<li><strong>Coqueteleira</strong> para quem toma whey ou creatina. Quem usa sempre tem uma velha precisando de troca.</li>
<li><strong>Toalha de academia</strong> pequena, de secagem rápida. Muitas academias pedem toalha no banco.</li>
<li><strong>Meias esportivas.</strong> Parece presente sem graça, mas é o item que mais se gasta.</li>
<li><strong>Mochila ou bolsa de treino</strong> com espaço separado para tênis e roupa usada.</li>
<li><strong>Straps ou munhequeira</strong> para quem já treina pesado e já pediu. Para quem está começando, não fazem falta.</li>
</ul>

<h2>Presente para quem treina em casa ou no condomínio</h2>
<ul>
<li><strong>Mini band e elástico com alça:</strong> ocupam pouco espaço e servem para aquecimento, glúteo e treino de viagem.</li>
<li><strong>Corda de pular</strong> com rolamento. Veja quanto ela gasta na <a href="/ferramentas/calculadora-calorias-pular-corda">calculadora de calorias da corda</a>.</li>
<li><strong>Tapete de exercício</strong> mais grosso que o de yoga, para abdominal e mobilidade.</li>
<li><strong>Par de halteres ajustáveis</strong>, só se a pessoa tem espaço e já treina em casa. Veja <a href="/blog/como-montar-academia-em-casa">como montar uma academia em casa</a>.</li>
</ul>

<h2>Para quem corre</h2>
<ul>
<li><strong>Meias de corrida</strong> e <strong>boné ou viseira</strong> leves.</li>
<li><strong>Cinto ou colete de hidratação</strong> para quem já faz treinos longos.</li>
<li><strong>Inscrição numa prova</strong> que a pessoa quer fazer. É presente com data marcada, e treino com prova marcada costuma sair do papel.</li>
<li><strong>Tênis de corrida:</strong> só com a pessoa junto ou com troca garantida. Modelo e numeração mudam muito de marca para marca.</li>
</ul>

<h2>Para quem luta (jiu-jitsu, muay thai e boxe) e faz crossfit</h2>
<ul>
<li><strong>Jiu-jitsu:</strong> rash guard ou bermuda de treino no tamanho certo, e bolsa grande para o kimono.</li>
<li><strong>Muay thai e boxe:</strong> bandagens (gastam rápido) e uma bolsa para luva e caneleira. Luva, só sabendo o peso (oz) que a pessoa usa.</li>
<li><strong>Crossfit:</strong> corda de velocidade, protetor de mão para a barra e meias altas para o levantamento terra e a corda.</li>
</ul>

<h2>Presentes que costumam encalhar</h2>
<ul>
<li><strong>Roupa e tênis no tamanho errado.</strong> Se não souber, prefira o vale-troca.</li>
<li><strong>Suplemento que a pessoa não usa.</strong> Só dê o que ela já compra, como a <a href="/ferramentas/calculadora-creatina">creatina</a> ou o <a href="/ferramentas/calculadora-whey">whey</a> de sempre.</li>
<li><strong>"Kit emagrecimento", cinta ou balança</strong> de presente: o recado que a pessoa ouve costuma ser outro.</li>
<li><strong>Acessório de quem já treina pesado</strong> (cinto, joelheira, luva de levantamento) para quem está começando.</li>
</ul>

<h2>Presente para quem quer começar a treinar</h2>
<p>Para quem vive dizendo que vai começar em janeiro, o melhor presente costuma ser o empurrão: alguns meses de academia, algumas aulas com um personal trainer ou um treino montado para a rotina dela. O equipamento vem depois, quando ela já sabe do que gosta. Se for o caso, <a href="/contato">fale com o Montinho</a> sobre um pacote de aulas para dar de presente.</p>

<h2>O que dar de presente para o personal</h2>
<p>Quem atende todo dia valoriza mais do que se imagina um bilhete dizendo o que mudou no seu treino, uma avaliação no Google ou a indicação de um amigo. Se quiser algo físico, vale o mesmo critério do resto da lista: algo útil, que ele usa no dia a dia de trabalho.</p>

<h2>Não se compare</h2>
<p>Tem gente que ganha o tênis mais caro da vitrine e para de treinar em fevereiro, e quem treina anos com a mesma garrafa amassada. Cada um tem a própria genética, rotina e história, com altos e baixos. O melhor presente é o que ajuda a pessoa a voltar para o treino na semana seguinte.</p>

<h2>Leia também</h2>
<ul>
<li><a href="/blog/academia-abre-no-natal-e-ano-novo-2026">Academia abre no Natal e no Ano Novo 2026?</a></li>
<li><a href="/blog/como-nao-perder-o-shape-no-natal">Como não perder o shape no Natal</a></li>
<li><a href="/blog/presente-fitness-dia-dos-pais">Presente fitness para o Dia dos Pais</a></li>
</ul>
`,
  },
];

/**
 * Mais três de fim de ano (F2, F3 e F5 da pauta), pedidos pelo Montinho em
 * 08/12/2026 ("pode seguir com os outros da lista").
 *
 * PESQUISA (SerpApi, 08/12/2026, celular, São Paulo; evidência em
 * docs/seo/serp/fim-de-ano-b-2026-12-08.json)
 * - "treinar de ressaca": autocompletar (faz mal, ou descansar, hipertrofia,
 *   musculação, jiu-jitsu, compensa); PAA (quanto tempo a ressaca fica no
 *   corpo, cerveja depois do treino). Visão de IA: não treinar pesado,
 *   desidratação, "suar o álcool" é mito; cita Drauzio, CNN, ge.
 * - "calorias do espumante": autocompletar por classe (brut, moscatel,
 *   demi-sec, extra-brut, nature, rosé, sem álcool, prosecco) e marca; PAA
 *   (100 ml de brut, espumante ou cerveja, garrafa de 750 ml, bebida que
 *   menos engorda). Visão de IA: 70 a 120 kcal por taça. Ranqueiam Instagram
 *   e tabelas genéricas.
 * - "metas de treino para 2027": só Instagram na primeira página.
 *
 * FONTES
 * - Ressaca: Verster 2020 (PMID 32197381, definição), Verster 2019 (PMID
 *   31906222, caminhada de 15,8 km), Parr 2014 (PMID 24533082, síntese
 *   proteica), Barnes 2014 (PMID 24748461, 0,5 g/kg). Resumos conferidos no
 *   Europe PMC em 08/12/2026.
 * - Espumante: Lei 7.678/1988 com a redação da Lei 10.970/2004 (teor
 *   alcoólico: espumante 10 a 13%, moscatel 7 a 10% e no mínimo 20 g de
 *   açúcar), lida no site da Câmara; classes de açúcar em g/L pela IN MAPA
 *   14/2018 (conferida em mais de uma fonte, não no texto oficial, que não
 *   abre neste ambiente); 7 kcal por grama de álcool e 4 por grama de
 *   carboidrato pelo Anexo XXII da IN 75/2020 da Anvisa (lido no PDF);
 *   cerveja, aguardente, tônica e açúcar pela TACO. As calorias do espumante
 *   são CALCULADAS (álcool × 0,789 g/ml × 7 + açúcar × 4), e o texto diz.
 * - Metas: Sperandei 2016 (PMID 26874647, academia do Rio: 63% saem antes do
 *   3º mês) e Kaushal & Rhodes 2015 (PMID 25851609, 4 vezes por semana por
 *   6 semanas).
 *
 * CANIBALIZAÇÃO: `alcool-atrapalha-o-treino` não fala de ressaca;
 * `vinho-engorda` e `cerveja-engorda` são de uma bebida só;
 * `como-criar-habito-de-treinar` é o guia do hábito, e o de metas trata de
 * como escrever a meta do ano (os dois se linkam).
 *
 * FERRAMENTA: ressaca e metas em ARTIGOS_SEM_FERRAMENTA. O de bebidas pede
 * uma calculadora (somar o que bebeu), que está na pauta como F2b; até ela
 * existir, o registro diz isso.
 */

const pm = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const T_RESSACA = "Treinar de Ressaca: Pode, Faz Mal ou É Melhor Descansar?";
const T_ESPUMANTE = "Calorias do Espumante: Brut, Moscatel e Outras Bebidas";
const T_METAS = "Metas de Treino para 2027: Como Definir e Não Largar";
const LEI_VINHO = "https://www2.camara.leg.br/legin/fed/lei/1988/lei-7678-8-novembro-1988-368234-normaatualizada-pl.html";
const TACO_PDF = "https://www.cfn.org.br/wp-content/uploads/2017/03/taco_4_edicao_ampliada_e_revisada.pdf";
const IN75 = "https://www.gov.br/anvisa/en/rules-and-regulations/arquivos/in-75_2020.pdf";

export const FIM_DE_ANO_B_POSTS: BlogPost[] = [
  {
    slug: "treinar-de-ressaca",
    title: T_RESSACA,
    metaTitle: "Treinar de Ressaca: Pode, Faz Mal ou É Melhor Descansar?",
    metaDescription:
      "Ressaca forte pede descanso; ressaca leve aceita um treino leve. Veja o que os estudos mostram sobre musculação, hipertrofia e cerveja depois do treino.",
    excerpt:
      "Quando descansar e quando dá para treinar leve de ressaca, o que os estudos mostram sobre desempenho, hipertrofia e álcool depois do treino.",
    category: "Treinamento",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["ressaca", "álcool", "treino", "musculação", "recuperação"],
    faq: [
      {
        question: "Treinar de ressaca faz mal?",
        answer:
          "Treinar pesado com ressaca forte (tontura, enjoo, dor de cabeça) não vale o risco: você rende menos e se sente pior. Com ressaca leve, um treino leve costuma ser tolerado. Num estudo com 299 pessoas numa caminhada de 15,8 km, quem estava de ressaca fez o mesmo tempo, mas terminou mais exausto (Verster et al., 2019).",
      },
      {
        question: "Treinar de ressaca ou descansar?",
        answer:
          "Com tontura, enjoo ou dor de cabeça forte, descanse, beba água e coma. Com ressaca leve, vale um treino leve e mais curto, sem carga máxima. Um dia de descanso não muda o seu resultado.",
      },
      {
        question: "Treinar de ressaca atrapalha a hipertrofia?",
        answer:
          "O que os estudos mediram foi o álcool logo depois do treino: uma dose alta (1,5 g por quilo de peso) reduziu a síntese de proteína muscular em 24%, mesmo com proteína junto (Parr et al., 2014). Um treino ruim de ressaca, de vez em quando, pesa pouco; o hábito de beber muito depois de treinar pesa mais.",
      },
      {
        question: "Treinar cura a ressaca?",
        answer:
          "Não há estudo mostrando isso. Na caminhada de 15,8 km, quem estava de ressaca não andou mais rápido nem se sentiu melhor: só terminou mais cansado (Verster et al., 2019).",
      },
      {
        question: "Posso beber cerveja depois do treino?",
        answer:
          "Uma revisão sobre álcool e esporte concluiu que até cerca de 0,5 g de álcool por quilo de peso dificilmente atrapalha a recuperação (Barnes, 2014). Para 70 kg, são 35 g de álcool, perto de duas latas e meia de cerveja de 5%. Acima disso, a recuperação começa a perder.",
      },
      {
        question: "Quanto tempo dura a ressaca?",
        answer:
          "Ela começa quando o álcool no sangue se aproxima de zero, o que pode ser na manhã seguinte ou no mesmo dia, e varia de pessoa para pessoa e com a quantidade (Verster et al., 2020). Se os sintomas forem fortes ou não passarem, procure atendimento médico.",
      },
    ],
    content: `${CAPA("treinar-de-ressaca", "treinar de ressaca, pode ou é melhor descansar", T_RESSACA)}
<p><strong>Resposta curta:</strong> com <strong>ressaca forte</strong> (tontura, enjoo, dor de cabeça), descanse: o treino rende pouco e você se sente pior. Com <strong>ressaca leve</strong>, dá para fazer um treino leve e mais curto. Num estudo com 299 pessoas numa caminhada de 15,8 km, quem estava de ressaca fez o mesmo tempo que os outros, mas terminou mais exausto (${a(pm("31906222"), "Verster et al., 2019")}).</p>

<h2>Treinar de ressaca faz mal?</h2>
<p>Depende de quanto você bebeu e de como acordou. A ressaca é o conjunto de sintomas físicos e mentais que aparece quando o álcool no sangue se aproxima de zero (${a(pm("32197381"), "Verster et al., 2020")}): dor de cabeça, enjoo, cansaço, sede e sono ruim. Com esse quadro, o treino pesado junta esforço alto com corpo mal recuperado.</p>
<p>O estudo que mediu isso em exercício de verdade acompanhou 299 pessoas numa caminhada de 15,8 km. Quem estava de ressaca levou o mesmo tempo e fez as mesmas pausas, mas relatou muito mais exaustão no fim. Ou seja: você até consegue fazer, mas paga mais caro pelo mesmo treino.</p>

<h2>Treinar de ressaca ou descansar: como decidir</h2>
<table>
<thead><tr><th>Como você acordou</th><th>O que costuma funcionar</th></tr></thead>
<tbody>
<tr><td>Tontura, enjoo, dor de cabeça forte, dormiu pouco</td><td>Descanso, água e comida. O treino fica para amanhã.</td></tr>
<tr><td>Cansado, com sede, mas sem enjoo nem tontura</td><td>Caminhada, mobilidade ou um treino leve e curto, bebendo água.</td></tr>
<tr><td>Bem, só bebeu pouco na véspera</td><td>Treino normal, talvez sem tentar recorde de carga.</td></tr>
</tbody>
</table>
<p>Essa tabela é critério de quem acompanha aluno, não resultado de estudo. Dor no peito, falta de ar, palpitação ou desmaio não são ressaca comum: procure atendimento médico.</p>

<h2>Musculação de ressaca: dá para treinar?</h2>
<p>Com ressaca leve, dá, com ajustes: menos carga, menos séries e nada de tentar bater recorde. Coordenação e atenção caem quando se dormiu mal, e é aí que o agachamento pesado ou o supino sem ajuda viram risco à toa. Em lutas como jiu-jitsu e muay thai vale o mesmo: treino técnico leve, sem sparring forte.</p>
<p>Um treino a menos na semana não muda nada. Veja <a href="/blog/treinar-2-vezes-por-semana-da-resultado">treinar 2 vezes por semana dá resultado?</a>.</p>

<h2>Treinar de ressaca atrapalha a hipertrofia?</h2>
<p>O que os estudos mediram foi o álcool <strong>depois</strong> do treino. Em homens ativos, uma dose alta de álcool logo após um treino pesado (1,5 g por quilo de peso, cerca de 12 doses) reduziu a síntese de proteína muscular em <strong>24%</strong> mesmo com proteína junto, e em <strong>37%</strong> quando veio só com carboidrato (${a(pm("24533082"), "Parr et al., 2014")}).</p>
<p>Na prática: uma noite de exagero atrapalha a recuperação daquele treino, não o seu ano. O que pesa é a repetição. Veja <a href="/blog/alcool-atrapalha-o-treino">álcool atrapalha o treino?</a>.</p>

<h2>Posso beber cerveja depois do treino?</h2>
<p>Uma revisão sobre álcool e recuperação em atletas concluiu que uma dose de até cerca de <strong>0,5 g de álcool por quilo de peso</strong> dificilmente afeta a maior parte da recuperação (${a(pm("24748461"), "Barnes, 2014")}). Para uma pessoa de 70 kg, são 35 g de álcool, perto de duas latas e meia de cerveja de 5%. Acima disso, a recuperação começa a perder. Para as calorias, veja <a href="/blog/calorias-do-espumante">calorias do espumante e das bebidas de fim de ano</a> e <a href="/blog/cerveja-engorda">cerveja engorda?</a>.</p>

<h2>Treinar cura a ressaca?</h2>
<p>Não há estudo mostrando que treinar faça a ressaca passar mais rápido. Na caminhada de 15,8 km, a gravidade da ressaca não mudou com o exercício, e quem estava de ressaca só terminou mais cansado. O que ajuda é o básico: água, comida, sono e tempo.</p>

<h2>Não se compare</h2>
<p>Tem gente que bebe na sexta e treina normal no sábado, e quem fica dois dias fora do ar com duas taças. Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é você conhecer o seu limite e voltar para a rotina no dia seguinte.</p>

<h2>Fontes</h2>
<ul>
<li>Verster JC et al. ${a(pm("31906222"), "Relationship between Alcohol Hangover and Physical Endurance Performance: Walking the Samaria Gorge")}. J Clin Med, 2019.</li>
<li>Verster JC et al. ${a(pm("32197381"), "Updating the Definition of the Alcohol Hangover")}. J Clin Med, 2020.</li>
<li>Parr EB et al. ${a(pm("24533082"), "Alcohol ingestion impairs maximal post-exercise rates of myofibrillar protein synthesis")}. PLoS One, 2014.</li>
<li>Barnes MJ. ${a(pm("24748461"), "Alcohol: impact on sports performance and recovery in male athletes")}. Sports Med, 2014.</li>
</ul>
`,
  },
  {
    slug: "calorias-do-espumante",
    title: T_ESPUMANTE,
    metaTitle: "Calorias do Espumante: Brut, Moscatel e Outras Bebidas",
    metaDescription:
      "Uma taça de espumante brut tem de 88 a 117 kcal. Veja a tabela por tipo (nature, brut, demi-sec, moscatel), a garrafa de 750 ml e a comparação com cerveja e drinks.",
    excerpt:
      "Calorias do espumante por tipo, da taça e da garrafa, e a comparação com cerveja, vinho, destilados e drinks, com a conta mostrada.",
    category: "Nutrição",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["espumante", "calorias", "bebidas", "ano novo", "álcool"],
    faq: [
      {
        question: "Quantas calorias tem uma taça de espumante?",
        answer:
          "Uma taça de 150 ml de espumante brut tem de 88 a 117 kcal, conforme o teor alcoólico (10 a 13%) e o açúcar (8 a 15 g por litro). O demi-sec vai de 95 a 144 kcal. A conta usa 7 kcal por grama de álcool e 4 por grama de açúcar.",
      },
      {
        question: "Quantas calorias tem 100 ml de espumante brut?",
        answer:
          "De 58 a 78 kcal em 100 ml: 58 no brut de 10% de álcool com 8 g de açúcar por litro, 78 no de 13% com 15 g por litro.",
      },
      {
        question: "Quantas calorias tem uma garrafa de 750 ml de espumante?",
        answer:
          "A garrafa de 750 ml de espumante brut tem de 438 a 583 kcal. A de demi-sec vai de 474 a 718 kcal.",
      },
      {
        question: "O que é mais calórico, espumante ou cerveja?",
        answer:
          "No mesmo volume, o espumante: de 58 a 78 kcal em 100 ml do brut, contra cerca de 41 kcal da cerveja pilsen (TACO). Por dose, a lata de cerveja de 350 ml (cerca de 142 kcal) tem mais que a taça de 150 ml de brut (88 a 117 kcal).",
      },
      {
        question: "Qual espumante tem menos calorias?",
        answer:
          "Entre os de mesmo teor alcoólico, o nature e o extra-brut, que têm menos açúcar. Mas o álcool pesa mais que o açúcar: um brut de 10% tem menos calorias que um nature de 13%. O moscatel tem menos álcool (7 a 10%) e mais açúcar.",
      },
      {
        question: "Espumante sem álcool tem calorias?",
        answer:
          "Tem, mas bem menos, porque quase todas as calorias do espumante vêm do álcool. O valor depende do açúcar de cada marca: confira a tabela nutricional do rótulo.",
      },
    ],
    content: `${CAPA("calorias-do-espumante", "calorias do espumante e das bebidas de fim de ano", T_ESPUMANTE)}
<p><strong>Resposta curta:</strong> uma taça de 150 ml de <strong>espumante brut</strong> tem de <strong>88 a 117 kcal</strong>, e a garrafa de 750 ml, de 438 a 583 kcal. Quase tudo vem do álcool: o açúcar muda pouco entre nature, extra-brut e brut, e começa a pesar no demi-sec e no moscatel.</p>

<h2>Calorias do espumante por tipo</h2>
<p>Valores calculados pelo teor alcoólico que a lei permite (10 a 13% no espumante, 7 a 10% no moscatel) e pela faixa de açúcar de cada classe:</p>
<table>
<thead><tr><th>Tipo</th><th>Açúcar (g por litro)</th><th>100 ml</th><th>Taça de 150 ml</th><th>Garrafa de 750 ml</th></tr></thead>
<tbody>
<tr><td>Nature</td><td>até 3</td><td>55 a 73 kcal</td><td>83 a 109 kcal</td><td>414 a 547 kcal</td></tr>
<tr><td>Extra-brut</td><td>3 a 8</td><td>56 a 75 kcal</td><td>85 a 112 kcal</td><td>423 a 562 kcal</td></tr>
<tr><td>Brut</td><td>8 a 15</td><td>58 a 78 kcal</td><td>88 a 117 kcal</td><td>438 a 583 kcal</td></tr>
<tr><td>Sec (seco)</td><td>15 a 20</td><td>61 a 80 kcal</td><td>92 a 120 kcal</td><td>459 a 598 kcal</td></tr>
<tr><td>Demi-sec</td><td>20 a 60</td><td>63 a 96 kcal</td><td>95 a 144 kcal</td><td>474 a 718 kcal</td></tr>
<tr><td>Moscatel (7 a 10% de álcool)</td><td>20 ou mais</td><td>a partir de 47 kcal</td><td>a partir de 70 kcal</td><td>a partir de 350 kcal</td></tr>
</tbody>
</table>
<p>O menor valor de cada linha é o espumante com menos álcool e menos açúcar da classe; o maior, o com mais dos dois. No moscatel a lei só fixa o mínimo de açúcar (20 g), então o rótulo é que diz quanto ele tem. Rosé e prosecco seguem a mesma lógica: valem o teor alcoólico e a classe de açúcar escritos na garrafa.</p>

<h2>Como a conta é feita</h2>
<p>Cada grama de álcool tem <strong>7 kcal</strong> e cada grama de açúcar, <strong>4 kcal</strong> (fatores da Anvisa para rotulagem). Um mililitro de álcool pesa 0,789 g. Então, para 100 ml:</p>
<p><strong>kcal = teor alcoólico (%) × 0,789 × 7 + açúcar (g por litro) ÷ 10 × 4</strong></p>
<p>Exemplo: brut de 12% com 10 g de açúcar por litro = 12 × 0,789 × 7 + 1 × 4 = <strong>70 kcal em 100 ml</strong>, ou 105 kcal na taça de 150 ml. Dessas 70 kcal, 66 vêm do álcool. É por isso que trocar brut por nature muda pouco, e trocar um de 13% por um de 10% muda mais.</p>

<h2>Espumante sem álcool tem calorias?</h2>
<p>Tem, mas bem menos: sem o álcool, sobram só as calorias do açúcar, que variam de marca para marca. Confira a tabela nutricional do rótulo, obrigatória nas bebidas sem álcool.</p>

<h2>Espumante, cerveja, vinho ou drink: qual tem mais calorias?</h2>
<table>
<thead><tr><th>Bebida</th><th>Dose</th><th>Calorias</th></tr></thead>
<tbody>
<tr><td>Espumante brut</td><td>taça de 150 ml</td><td>88 a 117 kcal</td></tr>
<tr><td>Vinho seco (12 a 14% de álcool)</td><td>taça de 150 ml</td><td>99 a 118 kcal</td></tr>
<tr><td>Cerveja pilsen</td><td>lata de 350 ml</td><td>cerca de 142 kcal</td></tr>
<tr><td>Cerveja pilsen</td><td>garrafa de 600 ml</td><td>cerca de 244 kcal</td></tr>
<tr><td>Cachaça</td><td>dose de 50 ml</td><td>cerca de 108 kcal</td></tr>
<tr><td>Destilado de 40% (gim, vodca, uísque)</td><td>dose de 50 ml</td><td>cerca de 110 kcal</td></tr>
<tr><td>Gim-tônica</td><td>50 ml de gim + 200 ml de tônica</td><td>cerca de 172 kcal</td></tr>
</tbody>
</table>
<p>Cerveja, cachaça e água tônica pela Tabela Brasileira de Composição de Alimentos (TACO); vinho e destilados pela mesma conta do espumante. Em drinks, o que soma é o que vai junto: cada colher de chá de açúcar (5 g) acrescenta cerca de 19 kcal.</p>
<p><strong>Qual bebida alcoólica tem menos calorias?</strong> Por dose, taça de espumante, taça de vinho seco e dose de destilado puro ficam perto, em torno de 100 kcal. A diferença de verdade está em quantas doses e no que acompanha. Veja <a href="/blog/vinho-engorda">vinho engorda?</a>, <a href="/blog/cerveja-engorda">cerveja engorda?</a> e <a href="/blog/alcool-e-emagrecimento">álcool e emagrecimento</a>.</p>

<h2>Espumante engorda?</h2>
<p>Uma ou duas taças no brinde não mudam o seu mês. Quatro taças de brut somam de 350 a 470 kcal, e é a soma com a ceia, os petiscos e os dias seguintes que aparece na balança. Para ver quanto cabe no seu dia, use a <a href="/ferramentas/calculadora-deficit-calorico">Calculadora de Déficit Calórico</a>; sobre o dia seguinte, veja <a href="/blog/treinar-de-ressaca">treinar de ressaca</a>.</p>

<h2>Não se compare</h2>
<p>Tem gente que brinda com uma taça e quem fecha a garrafa, e os dois podem estar bem no fim do ano seguinte. Cada um tem a própria genética, rotina e história, com altos e baixos. O que conta é a festa ser exceção e a rotina voltar no dia seguinte.</p>

<h2>Fontes</h2>
<ul>
<li>${a(LEI_VINHO, "Lei nº 7.678/1988, com a redação da Lei nº 10.970/2004")}: teor alcoólico do espumante (10 a 13%) e do moscatel espumante (7 a 10%, com no mínimo 20 g de açúcar).</li>
<li>Instrução Normativa MAPA nº 14/2018: classes de açúcar do espumante (nature, extra-brut, brut, sec, demi-sec e doce).</li>
<li>${a(IN75, "Anvisa, Instrução Normativa nº 75/2020, Anexo XXII")}: 7 kcal por grama de álcool e 4 kcal por grama de carboidrato.</li>
<li>${a(TACO_PDF, "TACO — Tabela Brasileira de Composição de Alimentos, 4ª edição (NEPA/Unicamp)")}: cerveja pilsen, aguardente de cana, água tônica e açúcar.</li>
</ul>
`,
  },
  {
    slug: "metas-de-treino-para-2027",
    title: T_METAS,
    metaTitle: "Metas de Treino para 2027: Como Definir e Não Largar",
    metaDescription:
      "Numa academia do Rio, 63% dos novos alunos saíram antes do 3º mês. Veja como escrever a meta de treino de 2027 para ela passar de fevereiro, com exemplos.",
    excerpt:
      "Como definir a meta de treino de 2027 de um jeito que sobrevive a fevereiro: meta de frequência, plano mínimo para a semana ruim e o que acompanhar.",
    category: "Hábitos",
    date: "2026-12-08",
    readTime: "6 min",
    author: "Montinho",
    tags: ["metas", "ano novo", "2027", "academia", "constância", "hábito"],
    faq: [
      {
        question: "Qual é uma boa meta de treino para 2027?",
        answer:
          "Uma meta que depende só de você e cabe na sua semana: por exemplo, treinar 3 vezes por semana, em dias e horários fixos, até o fim de março. Meta de resultado (perder 10 kg, ganhar 5 kg de músculo) entra como direção, não como compromisso da semana.",
      },
      {
        question: "Por que tanta gente desiste da academia em fevereiro?",
        answer:
          "Num estudo com 5.240 alunos de uma academia do Rio de Janeiro, 63% dos novos saíram antes do terceiro mês e menos de 4% ficaram mais de 12 meses seguidos (Sperandei et al., 2016). Começar com tudo em janeiro, sem plano para a primeira semana ruim, é o caminho mais comum para essa estatística.",
      },
      {
        question: "Quanto tempo leva para a academia virar hábito?",
        answer:
          "Num estudo com 111 novos alunos de academia, treinar pelo menos 4 vezes por semana por 6 semanas foi o mínimo para o hábito se formar. Constância, treino simples e gostar do que se faz foram o que mais ajudou (Kaushal e Rhodes, 2015).",
      },
      {
        question: "Quantas vezes por semana colocar na meta?",
        answer:
          "O número que você consegue cumprir numa semana cheia de trabalho, não numa semana perfeita. Duas ou três vezes cumpridas o ano inteiro valem mais do que seis vezes por três semanas.",
      },
      {
        question: "O que fazer quando eu faltar?",
        answer:
          "Voltar no próximo dia marcado, sem tentar compensar com treino dobrado. Uma falta não muda nada; o que derruba a meta é a falta virar duas semanas fora.",
      },
    ],
    content: `${CAPA("metas-de-treino-para-2027", "metas de treino para 2027", T_METAS)}
<p><strong>Resposta curta:</strong> a meta de treino que sobrevive a fevereiro é a que <strong>depende só de você</strong> e cabe numa semana ruim: "treinar 3 vezes por semana, segunda, quarta e sexta, até o fim de março". Numa academia do Rio de Janeiro, <strong>63% dos novos alunos saíram antes do terceiro mês</strong> (${a(pm("26874647"), "Sperandei et al., 2016")}). Abaixo, como escrever a sua para não entrar nessa conta.</p>

<h2>Por que a meta de janeiro costuma morrer em fevereiro</h2>
<p>O estudo acompanhou 5.240 alunos de uma academia do Rio entre 2005 e 2014. Além dos 63% que saíram antes do terceiro mês, <strong>menos de 4%</strong> ficaram mais de 12 meses seguidos. Mesmo quem tinha o melhor perfil (mais velho, já ativo antes) ainda tinha risco alto de largar no primeiro ano.</p>
<p>Ou seja: largar é o padrão, não defeito seu. Quem fica é quem monta o ano para aguentar a semana em que tudo dá errado.</p>

<h2>Como escrever a meta: frequência primeiro, resultado depois</h2>
<ul>
<li><strong>Meta de resultado</strong> ("perder 10 kg", "ganhar braço") dá a direção, mas não depende só de você nem diz o que fazer na terça-feira.</li>
<li><strong>Meta de frequência</strong> ("3 treinos por semana") depende só de você e dá para cumprir ou não cumprir toda semana.</li>
</ul>
<p>Escreva as duas, e cobre de si mesmo só a de frequência. Um jeito simples:</p>
<table>
<thead><tr><th>Em vez de</th><th>Escreva</th></tr></thead>
<tbody>
<tr><td>"Vou treinar todo dia em 2027"</td><td>"Segunda, quarta e sexta, às 7h, até 31 de março"</td></tr>
<tr><td>"Vou perder 10 kg"</td><td>"3 treinos por semana e acompanhar o peso toda sexta"</td></tr>
<tr><td>"Vou ficar forte"</td><td>"Anotar a carga de 3 exercícios e subir quando der"</td></tr>
<tr><td>"Este ano não falto"</td><td>"Se faltar, volto no próximo dia marcado"</td></tr>
</tbody>
</table>
<p>Para o prazo do resultado, o <a href="/ferramentas/simulador-emagrecimento">Simulador de Emagrecimento</a> e o <a href="/ferramentas/quanto-tempo-para-ter-shape">Quanto tempo para ter shape?</a> mostram uma estimativa para o seu caso.</p>

<h2>Quantas vezes por semana colocar na meta</h2>
<p>O número que você cumpre numa semana cheia, não numa semana perfeita. Duas ou três vezes o ano inteiro rendem mais do que seis vezes por três semanas. Veja <a href="/blog/treinar-2-vezes-por-semana-da-resultado">treinar 2 vezes por semana dá resultado?</a>.</p>
<p>Num estudo com 111 novos alunos de academia, <strong>treinar pelo menos 4 vezes por semana por 6 semanas</strong> foi o mínimo para o treino virar hábito, e o que mais ajudou foi constância, treino simples, ambiente e gostar do que se faz (${a(pm("25851609"), "Kaushal e Rhodes, 2015")}). Se quatro vezes não cabem na sua rotina, o hábito ainda se forma, só leva mais tempo: o ponto do estudo é repetir, não sofrer.</p>

<h2>O plano para a semana ruim</h2>
<p>Toda meta de ano novo encontra uma semana de viagem, doença, filho doente ou prazo no trabalho. Decida antes o que vale nessa semana:</p>
<ul>
<li><strong>Treino mínimo:</strong> 20 a 30 minutos, em casa ou no condomínio, contam como treino feito.</li>
<li><strong>Regra da volta:</strong> faltou, volta no próximo dia marcado, sem treino dobrado para compensar.</li>
<li><strong>Sinal de alerta:</strong> duas semanas seguidas sem treinar pedem mudar o plano (dia, horário, lugar), não mais força de vontade.</li>
</ul>
<p>Para o passo a passo do hábito, veja <a href="/blog/como-criar-habito-de-treinar">como criar o hábito de treinar</a> e <a href="/blog/como-voltar-academia-depois-de-parado">como voltar para a academia depois de parado</a>.</p>

<h2>O que acompanhar durante o ano</h2>
<ul>
<li><strong>Presença:</strong> quantos treinos da semana aconteceram. É o número que mais importa nos três primeiros meses.</li>
<li><strong>Carga:</strong> o peso de dois ou três exercícios, anotado. Carga subindo aos poucos é sinal de que o treino funciona.</li>
<li><strong>Medidas e fotos</strong> uma vez por mês, no lugar de pesar todo dia.</li>
</ul>
<p>É aqui que ter alguém acompanhando faz diferença: quando a carga para de subir, quando você falta duas vezes seguidas ou quando a rotina muda, alguém percebe e ajusta o plano junto com você. Se quiser isso em 2027, <a href="/consultoria">conheça o acompanhamento do Montinho</a>.</p>

<div class="yt-embed">
<p class="yt-caption">Do meu canal: cinco histórias reais de quem já tinha recomeçado muitas vezes, em 59 segundos. Resultados individuais.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/ni_T3rLFRKg?rel=0" title="Quantas vezes você já recomeçou? 5 histórias reais de transformação — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Não se compare</h2>
<p>Tem gente que posta o treino todo dia em janeiro e quem treina quieto, três vezes por semana, há dez anos. Cada um tem a própria genética, rotina e história, com altos e baixos. O mais importante é encontrar um treino que dê para seguir pelo resto da vida, com aderência e progressão.</p>

<h2>Fontes</h2>
<ul>
<li>Sperandei S, Vieira MC, Reis AC. ${a(pm("26874647"), "Adherence to physical activity in an unsupervised setting: Explanatory variables for high attrition rates among fitness center members")}. J Sci Med Sport, 2016.</li>
<li>Kaushal N, Rhodes RE. ${a(pm("25851609"), "Exercise habit formation in new gym members: a longitudinal study")}. J Behav Med, 2015.</li>
</ul>
`,
  },
];
