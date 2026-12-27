import type { BlogPost } from "./blog";

/**
 * Treinar duas vezes por dia e cansaço depois do treino (27/12/2026). Itens X4
 * e X1 da pauta (docs/seo/pauta.md). Pedido do Montinho: "Pode fazer os 2
 * artigos".
 *
 * Canibalização (sem acento e sem hífen, slug, título e app/): nenhum artigo
 * de duas vezes por dia. Vizinhos: `treinar-o-mesmo-musculo-dois-dias-seguidos`
 * (dias seguidos), `cardio-antes-ou-depois-da-musculacao` (ordem na mesma
 * sessão) e `quanto-tempo-de-treino-por-dia` (duração). Para o cansaço:
 * `cansaco-e-falta-de-disposicao` é o cansaço do dia a dia,
 * `dor-muscular-tardia-doms` é a dor e `overtraining-sintomas-e-como-evitar` é
 * a síndrome; este responde se o cansaço de depois do treino é normal.
 *
 * Pesquisa no SerpApi (celular, São Paulo) em
 * docs/seo/serp/duas-vezes-cansaco-2026-12-27.json.
 *
 * Fontes lidas no PubMed (resumos) e no Guia de Atividade Física do Ministério
 * da Saúde (PDF). O resumo de Corrêa não diz se o volume foi igualado entre os
 * grupos, então o texto não afirma isso.
 */

const a = (url: string, txt: string) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
const pm = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const GUIA = a("https://www.gov.br/saude/pt-br/composicao/saps/ecv/publicacoes/guia-de-atividade-fisica-para-populacao-brasileira", "Ministério da Saúde — Guia de Atividade Física para a População Brasileira (2021)");
const capa = (slug: string, alt: string, title: string) =>
  `<img src="/blog-images/${slug}-capa.webp" alt="${alt}" title="${title} — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;"/>`;

export const DUAS_VEZES_CANSACO_POSTS: BlogPost[] = [
  {
    slug: "treinar-duas-vezes-por-dia",
    title: "Treinar Duas Vezes por Dia: Dá Mais Resultado ou Faz Mal?",
    metaTitle: "Treinar Duas Vezes por Dia Dá Mais Resultado ou Faz Mal?",
    metaDescription:
      "Pode treinar duas vezes por dia, mas isso não dobra o resultado. Veja quando faz sentido, quantas horas separar musculação e cardio e quem deve evitar.",
    excerpt:
      "Pode ir 2x por dia na academia? O que os estudos mostram sobre hipertrofia e força, treinar de manhã e à noite, músculos diferentes, cardio duas vezes ao dia e os sinais de que passou do ponto.",
    category: "Treino",
    date: "2026-12-27",
    readTime: "7 min",
    author: "Montinho",
    tags: ["treinar duas vezes por dia", "frequência de treino", "hipertrofia", "cardio", "recuperação"],
    faq: [
      { question: "Pode ir 2x por dia na academia?", answer: "Pode, se as duas sessões cabem na sua recuperação. Para a maioria das pessoas, um treino bem feito por dia já basta: ir duas vezes não dobra o resultado." },
      { question: "Treinar duas vezes por dia dá mais resultado?", answer: "Para ganhar músculo, não apareceu vantagem. Num estudo de 8 semanas com homens treinados, quem treinou cada músculo duas vezes ao dia cresceu o mesmo que quem treinou uma vez. A força no agachamento subiu mais no grupo de duas vezes; a do supino, não." },
      { question: "Treinar duas vezes por dia faz mal?", answer: "Não por si só. O problema é somar mais treino do que você recupera. Queda de rendimento, sono ruim e cansaço que não passa são sinais de que passou do ponto." },
      { question: "Treinar duas vezes por dia emagrece mais rápido?", answer: "Só se isso aumentar o gasto da semana sem você compensar comendo mais ou se mexendo menos no resto do dia. O que emagrece é o total, não o número de sessões." },
      { question: "Posso treinar de manhã e à noite?", answer: "Pode. É a divisão que dá mais tempo de recuperação entre as duas sessões. Só cuide para o treino da noite não atrapalhar o seu sono." },
      { question: "Posso treinar músculos diferentes no mesmo dia?", answer: "Pode. É a forma mais simples de dividir: por exemplo, pernas de manhã e braços à noite. Também dá para fazer os dois numa sessão só." },
      { question: "Pode fazer cardio 2x no dia?", answer: "Pode, principalmente em intensidade leve, como caminhada. O Ministério da Saúde recomenda pelo menos 150 minutos de atividade moderada por semana, e dividir em pedaços ajuda a chegar lá." },
      { question: "Quantas horas de intervalo entre musculação e cardio?", answer: "Num estudo com jogadores de rúgbi amadores, a força evoluiu menos quando o aeróbico vinha logo depois da musculação. Os autores sugerem pelo menos 6 horas entre os dois para quem quer o máximo de cada um." },
      { question: "Posso treinar duas vezes por dia na Smart Fit?", answer: "Depende das regras do seu plano, que podem mudar. Confirme no aplicativo da rede ou na recepção da sua unidade." },
      { question: "Iniciante pode treinar duas vezes por dia?", answer: "Não compensa. No começo, o que falta é regularidade, não volume. Dois ou três treinos por semana mantidos valem mais do que uma semana de treino em dobro seguida de parada." },
    ],
    content: `${capa("treinar-duas-vezes-por-dia", "Capa: Treinar duas vezes por dia. Dá mais resultado ou faz mal? Ilustração de um sol e uma lua sobre um halter", "Treinar Duas Vezes por Dia")}

<p><strong>Pode treinar duas vezes por dia, mas isso não dobra o resultado.</strong> Para ganhar músculo, o que pesa é o total de treino na semana e quanto você recupera. Duas sessões fazem sentido para quem quer encaixar musculação e cardio, ou não consegue fazer tudo de uma vez.</p>

<h2>Treinar duas vezes por dia dá mais resultado?</h2>
<p>Depende do objetivo. Um ${a(pm("33634677"), "estudo de 2022")} comparou, por 8 semanas, 23 homens que já treinavam. Um grupo treinou cada músculo uma vez no dia; o outro, duas.</p>
<table>
<thead><tr><th>O que foi medido</th><th>1 vez por dia</th><th>2 vezes por dia</th></tr></thead>
<tbody>
<tr><td>Força máxima no agachamento</td><td>+7,8%</td><td><strong>+16,1%</strong></td></tr>
<tr><td>Força máxima no supino</td><td>+4,6%</td><td>+6,8% (sem diferença real entre os grupos)</td></tr>
<tr><td>Tamanho dos músculos</td><td>Cresceu</td><td>Cresceu igual</td></tr>
</tbody>
</table>
<p>É um estudo pequeno, só com homens treinados. Ele não mostra que treinar em dobro dá mais músculo.</p>
<p>Vale o mesmo para a semana: uma ${a(pm("30558493"), "revisão de 25 estudos")} concluiu que, com o mesmo volume, a frequência não muda o ganho de músculo de forma relevante. Escolha a divisão que você consegue manter.</p>

<h2>Treinar duas vezes por dia faz mal?</h2>
<p>Não por si só. Atleta faz isso o tempo todo, com sono, comida e rotina montados em volta do treino. O problema é copiar o número de sessões sem copiar a recuperação.</p>
<p>Sinais de que passou do ponto:</p>
<ul>
<li>a carga cai de uma semana para a outra;</li>
<li>o sono piora;</li>
<li>o cansaço não passa nem com um dia de folga;</li>
<li>a vontade de treinar some.</li>
</ul>
<p>Se aparecer mais de um, volte para uma sessão por dia. Veja <a href="/blog/overtraining-sintomas-e-como-evitar">overtraining: sintomas e como evitar</a>.</p>

<h2>Quando faz sentido treinar duas vezes no mesmo dia</h2>
<ul>
<li><strong>Musculação e cardio separados.</strong> É o uso mais comum.</li>
<li><strong>Pouco tempo por vez.</strong> Dois treinos de 30 minutos no lugar de um de uma hora.</li>
<li><strong>Luta, corrida ou outro esporte junto com a musculação.</strong> Quem treina jiu-jitsu à noite pode fazer força de manhã.</li>
<li><strong>Poucos dias livres na semana.</strong> Juntar dois treinos num dia e descansar no outro.</li>
</ul>
<p>E quando não faz: para compensar falta, para "queimar" o que comeu no fim de semana ou para acelerar um resultado de verão.</p>

<h2>Posso treinar de manhã e à noite?</h2>
<p>Pode, e é a divisão que dá mais tempo entre as sessões. Dois cuidados: deixe o treino mais pesado para o horário em que você rende mais, e veja se o da noite não está tirando o seu sono.</p>

<h2>Musculação e cardio no mesmo dia: quanto tempo separar?</h2>
<p>Num ${a(pm("25546450"), "estudo com 58 jogadores de rúgbi amadores")}, a força evoluiu menos quando o aeróbico vinha logo depois da musculação do que com 6 ou 24 horas entre os dois. Os autores sugerem <strong>pelo menos 6 horas</strong> de intervalo.</p>
<p>Isso importa para quem busca desempenho. Para saúde e estética, pode juntar: uma ${a(pm("34757594"), "revisão de 43 estudos")} não achou prejuízo do aeróbico no tamanho do músculo nem na força máxima. Se for numa sessão só, veja <a href="/blog/cardio-antes-ou-depois-da-musculacao">cardio antes ou depois da musculação</a>.</p>

<h2>Posso treinar músculos diferentes no mesmo dia?</h2>
<p>Pode. É a forma mais simples de dividir, porque a segunda sessão não pega um músculo já cansado. Um exemplo:</p>
<table>
<thead><tr><th>Dia</th><th>Manhã</th><th>Noite</th></tr></thead>
<tbody>
<tr><td>Segunda</td><td>Pernas</td><td>Descanso</td></tr>
<tr><td>Terça</td><td>Peito e costas</td><td>Caminhada de 30 min</td></tr>
<tr><td>Quarta</td><td>Descanso</td><td>Descanso</td></tr>
<tr><td>Quinta</td><td>Pernas</td><td>Ombros e braços</td></tr>
<tr><td>Sexta</td><td>Costas e peito</td><td>Caminhada de 30 min</td></tr>
</tbody>
</table>
<p>Repare que nem todo dia tem duas sessões. O exemplo mostra a lógica, não é uma ficha para você. Repetir o mesmo músculo é outra conversa: veja <a href="/blog/treinar-o-mesmo-musculo-dois-dias-seguidos">treinar o mesmo músculo dois dias seguidos</a>.</p>

<h2>Treinar duas vezes por dia emagrece?</h2>
<p>Ajuda se aumentar o seu gasto da semana. O que costuma estragar a conta é a compensação: treinar em dobro, passar o resto do dia no sofá e comer mais porque "mereceu".</p>
<p>Caminhar duas vezes ao dia é uma boa versão disso, porque cansa pouco. O Ministério da Saúde recomenda pelo menos 150 minutos de atividade moderada por semana, ou 75 de atividade vigorosa, e dois passeios de 15 minutos em cinco dias já fecham os 150.</p>

<h2>Como começar sem se quebrar</h2>
<ol>
<li>Comece com <strong>um ou dois dias</strong> de sessão dupla na semana, não com todos.</li>
<li>Faça uma sessão pesada e uma leve, não duas pesadas.</li>
<li>Divida o treino que você já faz, em vez de dobrar o volume.</li>
<li>Mantenha pelo menos um dia inteiro de descanso.</li>
<li>Depois de duas semanas, olhe a carga e o sono. Se caíram, volte atrás.</li>
</ol>
<p>Se você está começando ou voltando agora, deixe para depois. Veja <a href="/blog/como-voltar-academia-depois-de-parado">como voltar para a academia depois de parado</a>.</p>

<h2>Não se compare</h2>
<p>O influenciador que treina de manhã e à noite pode viver disso. Você tem trabalho, trânsito e família. Cada um tem a própria genética, rotina e história, com altos e baixos. O melhor treino é o que você consegue seguir por anos, com uma sessão por dia ou com duas.</p>

<h2>Fontes</h2>
<ul>
<li>${a(pm("33634677"), "Corrêa DA et al. Twice-daily sessions result in a greater muscle strength and a similar muscle hypertrophy compared to once-daily session in resistance-trained men. J Sports Med Phys Fitness, 2022")}</li>
<li>${a(pm("30558493"), "Schoenfeld BJ, Grgic J, Krieger J. How many times per week should a muscle be trained to maximize muscle hypertrophy? J Sports Sci, 2019")}</li>
<li>${a(pm("25546450"), "Robineau J et al. Specific training effects of concurrent aerobic and strength exercises depend on recovery duration. J Strength Cond Res, 2016")}</li>
<li>${a(pm("34757594"), "Schumann M et al. Compatibility of concurrent aerobic and strength training for skeletal muscle size and function. Sports Med, 2022")}</li>
<li>${GUIA}: minutos por semana</li>
</ul>

<h2>Leia também</h2>
<ul>
<li><a href="/blog/cansaco-depois-do-treino">Cansaço depois do treino: quando é normal</a></li>
<li><a href="/blog/quanto-tempo-de-treino-por-dia">Quanto tempo de treino por dia</a></li>
<li><a href="/blog/descansar-tambem-faz-crescer">Descansar também faz crescer</a></li>
<li><a href="/blog/treinar-2-vezes-por-semana-da-resultado">Treinar 2 vezes por semana dá resultado?</a></li>
</ul>`,
  },
  {
    slug: "cansaco-depois-do-treino",
    title: "Cansaço Depois do Treino: Quando É Normal e Quando Preocupa",
    metaTitle: "Cansaço Depois do Treino É Normal? Quando se Preocupar",
    metaDescription:
      "Sentir cansaço e sono depois do treino é comum, ainda mais no começo. Veja o que costuma causar, como diminuir e quais sinais pedem um médico.",
    excerpt:
      "É normal ficar muito cansado depois do treino? As causas mais comuns, o cansaço nas pernas, o sono depois da academia, como diminuir e os sinais de alerta.",
    category: "Treino",
    date: "2026-12-27",
    readTime: "7 min",
    author: "Montinho",
    tags: ["cansaço depois do treino", "recuperação", "sono", "overtraining", "iniciantes"],
    faq: [
      { question: "É normal ficar muito cansado depois do treino?", answer: "É comum nas primeiras semanas, na volta depois de uma pausa e quando o treino aumenta. O esperado é melhorar com descanso. Se o cansaço dura dias ou só aumenta, o treino ou a rotina precisa de ajuste." },
      { question: "Por que sinto cansaço nas pernas depois do treino?", answer: "Porque as pernas têm músculos grandes e fizeram força. Peso e dor nos dias seguintes são comuns, principalmente quando o treino é novo. Dor muito forte, inchaço ou urina escura não são normais: procure atendimento." },
      { question: "É normal sentir sono depois do treino?", answer: "É comum, ainda mais se você dormiu pouco, treinou cedo ou foi treinar sem comer. Se acontece sempre, olhe primeiro para as horas de sono da noite." },
      { question: "É bom dormir depois do treino?", answer: "Um cochilo curto não atrapalha. Só cuide para ele não tirar o sono da noite, que é o que mais conta para recuperar." },
      { question: "Dormir depois do treino engorda?", answer: "Não. O que muda o peso é o total do dia, não o cochilo depois da academia." },
      { question: "Como diminuir o cansaço pós-treino?", answer: "Durma mais, não treine de barriga vazia se isso te derruba, beba água, corte um pouco do volume e aumente a carga aos poucos. Mude uma coisa por vez para saber o que funcionou." },
      { question: "O que é bom para repor energia depois do treino?", answer: "Água, uma refeição normal e uma boa noite de sono. O que e quanto comer no seu caso é com o nutricionista." },
      { question: "É bom malhar com o músculo dolorido?", answer: "Com dor leve, dá para treinar outro músculo ou pegar mais leve. Com dor forte ou movimento limitado, espere." },
      { question: "Quais são os sinais de que o treino foi bom?", answer: "Você conseguiu fazer o que estava planejado, com boa execução, e ao longo das semanas a carga ou as repetições sobem. Sair acabado não é sinal de treino bom." },
      { question: "Excesso de exercício pode causar febre?", answer: "Febre não faz parte do cansaço normal de treino. Se apareceu, não treine e procure um médico." },
    ],
    content: `${capa("cansaco-depois-do-treino", "Capa: Cansaço depois do treino. É normal ou preocupa? Ilustração de uma bateria quase vazia ao lado de um halter", "Cansaço Depois do Treino")}

<p><strong>Sentir cansaço depois do treino é normal</strong>, ainda mais nas primeiras semanas ou na volta de uma pausa. O esperado é melhorar com descanso. Preocupa quando ele não passa em alguns dias, só aumenta, ou vem com dor muito forte, urina escura, falta de ar, tontura ou dor no peito.</p>

<h2>Cansaço depois do treino é normal?</h2>
<table>
<thead><tr><th></th><th>Costuma ser normal</th><th>Merece atenção</th></tr></thead>
<tbody>
<tr><td>Duração</td><td>Melhora no mesmo dia ou no seguinte</td><td>Continua por vários dias</td></tr>
<tr><td>Corpo</td><td>Peso e dor leve no músculo treinado</td><td>Dor muito forte, inchaço, fraqueza</td></tr>
<tr><td>Rendimento</td><td>A carga se mantém ou sobe nas semanas</td><td>A carga cai treino após treino</td></tr>
<tr><td>Sono</td><td>Você dorme bem</td><td>Você está exausto e não consegue dormir</td></tr>
<tr><td>Vontade</td><td>Dá para encarar o próximo treino</td><td>A vontade some</td></tr>
</tbody>
</table>

<h2>Por que você fica tão cansado depois do treino</h2>
<ul>
<li><strong>Treino novo ou volta depois de parado.</strong> A dor muscular é mais comum justamente quando a pessoa volta depois de um período com menos atividade, segundo uma ${a(pm("12617692"), "revisão sobre dor muscular tardia")}.</li>
<li><strong>Treino demais de uma vez.</strong> Séries, carga e dias subiram juntos.</li>
<li><strong>Pouco sono.</strong> O consenso das sociedades americanas de medicina do sono é de ${a(pm("26039963"), "7 horas ou mais por noite")} para adultos.</li>
<li><strong>Treinar depois de muitas horas sem comer,</strong> ou comer pouco por semanas.</li>
<li><strong>Calor e pouca água.</strong> Veja <a href="/blog/como-treinar-no-calor">como treinar no calor</a>.</li>
<li><strong>Semana pesada fora da academia.</strong> Trabalho e estresse também cansam.</li>
</ul>
<p>Se nada disso explica, vale investigar com um médico. Doenças, infecções e falta de ferro também aparecem como cansaço no treino.</p>

<h2>Cansaço nas pernas depois do treino</h2>
<p>É o mais comum, porque o treino de pernas usa músculos grandes. Escada difícil no dia seguinte faz parte. O que ajuda:</p>
<ul>
<li>caminhar leve em vez de ficar parado o dia todo;</li>
<li>não repetir pernas no dia seguinte se ainda dói bastante;</li>
<li>voltar com menos séries se você ficou dias sem conseguir agachar.</li>
</ul>
<p>Veja <a href="/blog/dor-muscular-tardia-doms">dor muscular depois do treino</a>.</p>

<h2>Sono depois do treino: é normal?</h2>
<p>É comum, ainda mais para quem treina muito cedo e dorme pouco. Acordar às 5h para treinar sem dormir mais cedo só troca sono por treino, e a conta chega à tarde.</p>
<p>Pode cochilar? Pode, se for curto e não tirar o sono da noite. E dormir depois do treino não engorda: o que conta é o total do dia.</p>

<h2>Como diminuir o cansaço pós-treino</h2>
<ol>
<li><strong>Comece pelo sono.</strong> É o ajuste que mais costuma mudar o dia seguinte. Veja <a href="/blog/quantas-horas-de-sono-para-ganhar-massa-e-emagrecer">quantas horas dormir</a>.</li>
<li><strong>Corte volume antes de cortar dias.</strong> Tire uma série de cada exercício por duas semanas.</li>
<li><strong>Pare antes da falha.</strong> Terminar a série com uma ou duas repetições sobrando cansa bem menos.</li>
<li><strong>Não chegue em jejum longo</strong> se isso te derruba. O que comer é com o nutricionista.</li>
<li><strong>Suba uma coisa por vez:</strong> carga, séries ou dias, nunca as três.</li>
<li><strong>Tenha dias de descanso</strong> de verdade na semana.</li>
</ol>

<h2>Sair acabado é sinal de treino bom?</h2>
<p>Não. Treino bom é o que você completa bem e consegue repetir na semana. Se a carga ou as repetições sobem ao longo dos meses, está funcionando, mesmo que você saia inteiro da academia.</p>
<p>Ficar dois dias quebrado depois de cada treino não é medalha: é sinal de que o próximo precisa ser ajustado.</p>

<h2>Quando o cansaço pode ser excesso de treino</h2>
<p>O ${a(pm("23247672"), "consenso europeu e americano sobre overtraining")} aponta três marcas: <strong>cansaço, queda de desempenho e mudança de humor</strong> que se arrastam. Antes de concluir que é isso, os autores mandam descartar outras causas, como doença, infecção, comer de menos e falta de ferro. Quem faz isso é o médico.</p>
<p>É raro em quem treina três ou quatro vezes por semana. Nesse caso, quase sempre é sono, comida ou um salto grande no treino. Veja <a href="/blog/overtraining-sintomas-e-como-evitar">sintomas de overtraining</a>.</p>

<h2>Sinais de alerta: procure atendimento</h2>
<ul>
<li><strong>Urina escura, dor muscular muito forte, inchaço ou fraqueza</strong> depois de um treino puxado. Pode ser rabdomiólise, uma lesão muscular grave. Num ${a(pm("38904501"), "levantamento com 93 pessoas internadas depois de uma aula de spinning")}, 73% tinham urina escura, e <strong>87% estavam na primeira aula</strong>.</li>
<li><strong>Dor no peito ou tontura.</strong> O Ministério da Saúde orienta parar a atividade e procurar um profissional de saúde. Dor no peito forte ou desmaio é emergência: ligue 192 (SAMU).</li>
<li><strong>Falta de ar fora do esperado</strong> para o esforço.</li>
<li><strong>Febre.</strong> Não é cansaço de treino.</li>
<li><strong>Cansaço que não melhora</strong> depois de uma ou duas semanas treinando mais leve e dormindo bem.</li>
</ul>
<p>Se você vive cansado mesmo nos dias sem treino, veja <a href="/blog/cansaco-e-falta-de-disposicao">cansaço o dia todo: falta de treino ou algo mais?</a></p>

<h2>Não se compare</h2>
<p>Tem gente que sai do treino e vai trabalhar como se nada tivesse acontecido, e gente que precisa de uma hora no sofá. Isso muda com o tempo de treino, a idade, o sono e a fase da vida. Cada um tem a própria genética, rotina e história, com altos e baixos. O treino certo é o que deixa você voltar no próximo dia.</p>

<h2>Fontes</h2>
<ul>
<li>${a(pm("23247672"), "Meeusen R et al. Prevention, diagnosis, and treatment of the overtraining syndrome: joint consensus statement (ECSS e ACSM). Med Sci Sports Exerc, 2013")}</li>
<li>${a(pm("12617692"), "Cheung K, Hume P, Maxwell L. Delayed onset muscle soreness: treatment strategies and performance factors. Sports Med, 2003")}</li>
<li>${a(pm("26039963"), "Watson NF et al. Recommended amount of sleep for a healthy adult: joint consensus statement (AASM e SRS). Sleep, 2015")}</li>
<li>${a(pm("38904501"), "Lim SYW et al. Clinical outcomes of hospitalised individuals with spin-induced exertional rhabdomyolysis. Ann Acad Med Singap, 2023")}</li>
<li>${GUIA}: sinais para parar a atividade</li>
</ul>

<h2>Leia também</h2>
<ul>
<li><a href="/blog/treinar-duas-vezes-por-dia">Treinar duas vezes por dia dá mais resultado?</a></li>
<li><a href="/blog/descansar-tambem-faz-crescer">Descansar também faz crescer</a></li>
<li><a href="/blog/como-voltar-academia-depois-de-parado">Como voltar para a academia depois de parado</a></li>
<li><a href="/blog/treinar-com-dor">Treinar com dor: pode?</a></li>
</ul>`,
  },
];
