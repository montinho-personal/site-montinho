import type { BlogPost } from "./blog";

/**
 * Cobertura da 101ª São Silvestre (31/12/2026). Mesma regra do Olympia:
 * só entra fato confirmado por fonte oficial ou por dois veículos
 * independentes. O que ainda não foi divulgado (preço de 2026, horários de
 * 2026) aparece como "a confirmar", com o número de 2025 como referência.
 */

const AUTOR = "Montinho Personal Trainer";

const FONTES_SS = `<h2>Fontes</h2>
<ul>
<li><a href="https://www.saosilvestre.com.br/" target="_blank" rel="noopener noreferrer">São Silvestre — site oficial</a></li>
<li><a href="https://www.saosilvestre.com.br/faq/" target="_blank" rel="noopener noreferrer">São Silvestre — perguntas frequentes</a></li>
<li>Veículos consultados para a abertura das inscrições, vagas, valores de 2026 e números de 2025: CBN, Correr Brasília, Esportividade, Sua Corrida, Mania de Corrida, CNN Brasil, NSC Total.</li>
</ul>`;

/*
 * Horários, aviso do calor e premiação ficam em constantes porque aparecem em
 * mais de uma página. Em 28/12 a organização antecipou as largadas por causa do
 * calor (Agência Brasil e Metrópoles, grades iguais linha por linha; o portão
 * de chegada às 10h25 vem do Metrópoles e do Esportividade). Os horários do
 * regulamento (7h25, 8h08, 12h50) não valem mais.
 * Os dados vieram do regulamento e do site oficial lidos pela busca: o site
 * não abre direto no ambiente de publicação.
 */
const AVISO_HORARIO_SS = `<blockquote><p><strong>Mudou: as largadas foram antecipadas por causa do calor.</strong> A organização anunciou em 28 de dezembro. A primeira sai às <strong>5h50</strong> e o pelotão geral, de <strong>6h15 a 7h25</strong>, conforme a cor e o número. Ignore os horários antigos do regulamento e do seu material de inscrição.</p></blockquote>`;

const TABELA_LARGADAS_SS = `<table><thead><tr><th>Pelotão</th><th>Nova largada</th></tr></thead><tbody>
<tr><td>Cadeirantes</td><td><strong>5h50</strong></td></tr>
<tr><td>Elite feminina</td><td><strong>6h</strong></td></tr>
<tr><td>Elite masculina</td><td><strong>6h10</strong></td></tr>
<tr><td>Premium e atletas com deficiência</td><td><strong>6h13</strong></td></tr>
<tr><td>Azul, número par</td><td><strong>6h15</strong></td></tr>
<tr><td>Azul, número ímpar</td><td><strong>6h25</strong></td></tr>
<tr><td>Verde, número par</td><td><strong>6h40</strong></td></tr>
<tr><td>Verde, número ímpar</td><td><strong>6h50</strong></td></tr>
<tr><td>Vermelho, número par</td><td><strong>7h10</strong></td></tr>
<tr><td>Vermelho, número ímpar</td><td><strong>7h25</strong></td></tr>
</tbody></table>`;

/*
 * Resultado de 31/12: nomes e ordem iguais em Agência Brasil, Metrópoles e
 * mais de cinco veículos. Tempos da Gazeta Esportiva (da mesma fundação que
 * organiza a prova), iguais aos da Agência Brasil. De manhã circularam outros
 * (44min13s, 44min20s), de cronometragem provisória.
 */
const RESULTADO_SS_2026 = `<h3>Masculino</h3>
<table><thead><tr><th>Lugar</th><th>Atleta</th><th>Tempo</th></tr></thead><tbody>
<tr><td>1º</td><td><strong>Samwel Nyamai Mailu</strong> (Quênia)</td><td><strong>44min22s</strong></td></tr>
<tr><td>2º</td><td>Valentín Soca Reyes (Uruguai)</td><td>45min05s</td></tr>
<tr><td>3º</td><td>Collins Kiptoo (Quênia)</td><td>45min08s</td></tr>
<tr><td>4º</td><td>Vestus Cheboi Chemjor (Quênia)</td><td>45min09s</td></tr>
<tr><td>5º</td><td>Wilson Mutua Maina (Quênia)</td><td>45min10s</td></tr>
</tbody></table>
<h3>Feminino</h3>
<table><thead><tr><th>Lugar</th><th>Atleta</th><th>Tempo</th></tr></thead><tbody>
<tr><td>1ª</td><td><strong>Sheila Chepkirui</strong> (Quênia)</td><td><strong>50min40s</strong></td></tr>
<tr><td>2ª</td><td>Sisilia Ginoka Panga (Tanzânia)</td><td>51min25s</td></tr>
<tr><td>3ª</td><td><strong>Núbia de Oliveira</strong> (Brasil)</td><td>52min32s</td></tr>
<tr><td>4ª</td><td>Anastazia Dolomongo Ng'Ombengeni (Tanzânia)</td><td>53min02s</td></tr>
<tr><td>5ª</td><td>Laura Manuela Espinosa Morales (Colômbia)</td><td>53min31s</td></tr>
</tbody></table>
<h3>Cadeirantes</h3>
<p>O alagoano <strong>Givaldo Augusto dos Santos</strong> venceu a prova masculina em <strong>48min30s</strong>, seu primeiro título depois de dois vice-campeonatos (2022 e 2024). A vencedora do feminino ainda não apareceu nas fontes consultadas.</p>
<p><em>Tempos divulgados pela Gazeta Esportiva, da mesma fundação que organiza a prova, e pela Agência Brasil. Logo depois da chegada, alguns veículos publicaram marcas provisórias com segundos de diferença.</em></p>`;

const PREMIACAO_SS = `<p>O 1º lugar recebe <strong>R$ 66 mil</strong>, com valores iguais para homens e mulheres. Só a categoria Elite A tem prêmio em dinheiro:</p>
<table><thead><tr><th>Colocação</th><th>Prêmio (masculino e feminino)</th></tr></thead><tbody>
<tr><td>1º</td><td>R$ 66.000</td></tr>
<tr><td>2º</td><td>R$ 33.000</td></tr>
<tr><td>3º</td><td>R$ 21.000</td></tr>
<tr><td>4º</td><td>R$ 16.000</td></tr>
<tr><td>5º</td><td>R$ 14.000</td></tr>
</tbody></table>
<p>São R$ 150 mil por gênero, R$ 300 mil no total, pelo regulamento oficial de 2026.</p>`;

export const SAO_SILVESTRE_2026_POSTS: BlogPost[] = [
  {
    slug: "sao-silvestre-2026-horario-onde-assistir",
    title: "São Silvestre 2026: horário de cada largada e onde assistir",
    metaTitle: "São Silvestre 2026: Horário da Largada e Onde Assistir",
    metaDescription:
      "Que horas é a São Silvestre 2026, em 31/12: a largada de cada pelotão, já com a antecipação por causa do calor, quem transmite e até que horas dá para terminar.",
    excerpt:
      "Os horários de largada da 101ª São Silvestre por pelotão, já antecipados por causa do calor, quem transmite, até que horas dá para largar e quanto ganha o campeão.",
    category: "Corrida",
    tipo: "noticia",
    date: "2026-12-28",
    updatedAt: "2026-12-31",
    readTime: "4 min",
    author: AUTOR,
    tags: ["São Silvestre", "São Silvestre 2026", "horário da São Silvestre", "onde assistir", "corrida de rua"],
    content: `<img src="/blog-images/sao-silvestre-2026-horario-onde-assistir-capa.webp" alt="Capa: São Silvestre 2026. Horário e onde assistir. Ilustração de um relógio e uma televisão" title="São Silvestre 2026: horário e onde assistir — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;margin:0 0 1.5rem;" />
<blockquote><p><strong>A prova já terminou.</strong> Samwel Mailu e Sheila Chepkirui, do Quênia, venceram, e Núbia de Oliveira foi a 3ª. Veja o <a href="/blog/resultado-sao-silvestre-2026">resultado da São Silvestre 2026</a>. Abaixo, os horários como foram anunciados.</p></blockquote>
${AVISO_HORARIO_SS}
<p>A <strong>101ª São Silvestre</strong> é na <strong>quinta-feira, 31 de dezembro de 2026</strong>, de manhã, na Avenida Paulista, em São Paulo. A primeira largada é às <strong>5h50</strong>, a elite sai às <strong>6h</strong> (feminina) e <strong>6h10</strong> (masculina), e o pelotão geral, entre <strong>6h15 e 7h25</strong>.</p>

<h2>Que horas é a São Silvestre 2026?</h2>
${TABELA_LARGADAS_SS}
<p>Horários de Brasília, anunciados em 28 de dezembro. No pelotão geral, olhe a <strong>cor</strong> e se o seu <strong>número é par ou ímpar</strong>. O regulamento pede chegar com pelo menos <strong>45 minutos de antecedência</strong>: quem sai às 6h15 precisa estar lá por volta das 5h30. Confira antes como vai chegar à Paulista nesse horário.</p>

<h2>Por que a São Silvestre mudou de horário?</h2>
<p>Por causa do calor. A Confederação Brasileira de Atletismo (CBAt) pediu em 27 de dezembro que as largadas fossem antecipadas em duas horas, e corredores fizeram o mesmo pedido nas redes sociais. No dia seguinte, a organização anunciou a mudança. Segundo a nota, o objetivo é reduzir a exposição dos participantes ao calor.</p>
<p>A primeira largada passou das 7h25 para as 5h50, e o pelotão geral, que começaria às 8h08, agora começa às 6h15.</p>

<h2>Quem vai transmitir a São Silvestre 2026?</h2>
<p>A <strong>TV Gazeta</strong> aparece como responsável pela transmissão no site oficial da prova, e a <strong>TV Globo</strong> como emissora licenciada. O horário em que cada uma entra no ar e a exibição pela internet não tinham sido confirmados até a noite de 28 de dezembro.</p>
<p>Quer ver a elite? Ligue antes das <strong>6h</strong>, a nova largada feminina; a masculina sai às 6h10. As duas provas de elite são as primeiras a chegar.</p>

<h2>Até que horas dá para largar e terminar?</h2>
<p>A última largada é às <strong>7h25</strong> e a chegada fecha às <strong>10h25</strong>: são 3 horas depois do último pelotão. Quem sai antes tem um pouco mais de tempo. O novo horário em que fecha o acesso à largada não apareceu nas notícias que consultamos, então não conte com atraso.</p>
<p>Para saber se você cabe no limite, use o <a href="/ferramentas/previsor-sao-silvestre">Previsor da São Silvestre</a>.</p>

<h2>Quanto ganha o campeão da São Silvestre 2026?</h2>
${PREMIACAO_SS}

<h2>Quais brasileiros vão correr na elite?</h2>
<ul>
<li><strong>Feminino:</strong> Carmen Silva Reges Pereira, Jéssica Ladeira Soares, Núbia de Oliveira Silva, Regiane Braga de Souza e Tatiane Raquel da Silva.</li>
<li><strong>Masculino:</strong> Fábio Jesus Correia, Giovani dos Santos, Lucas Paulo Ferreira Barboza, Walace Evangelista Caldas e Wendell Jeronimo Souza.</li>
</ul>
<p>São os nomes divulgados até 28 de dezembro. Em 2025, Núbia e Fábio terminaram em 3º lugar. O resultado de 2026 está em <a href="/blog/resultado-sao-silvestre-2026">resultado da São Silvestre 2026</a>.</p>

<h2>Se você vai correr no calor</h2>
<ul>
<li>Reveja o café da manhã: com a largada mais cedo, ele também muda. Veja <a href="/blog/o-que-comer-antes-da-sao-silvestre">o que comer antes da São Silvestre</a>.</li>
<li>Beba água em todos os postos, mesmo sem sede.</li>
<li>Saia mais devagar do que o planejado. No calor, o mesmo ritmo custa mais.</li>
<li>Roupa leve, boné e protetor solar.</li>
<li>Náusea, tontura ou mal-estar: pare e procure o posto médico. Não tente terminar.</li>
</ul>
<p>Tem mais em <a href="/blog/como-treinar-no-calor">como treinar no calor</a> e nas <a href="/blog/primeira-sao-silvestre-dicas">dicas para a primeira São Silvestre</a>.</p>

<h2>Não se compare</h2>
<p>A elite termina em menos de uma hora. A maioria leva bem mais, e no calor vai levar ainda mais. Cada um tem a própria genética, rotina e história, com altos e baixos. Num dia quente, terminar bem vale mais do que bater tempo.</p>

<h2>Fontes</h2>
<ul>
<li><a href="https://www.saosilvestre.com.br/regulamento/" target="_blank" rel="noopener noreferrer">Regulamento oficial da 101ª São Silvestre</a>: tempo máximo, antecedência e premiação</li>
<li><a href="https://agenciabrasil.ebc.com.br/esportes/noticia/2026-12/sao-silvestre-antecipa-largada-por-causa-do-calor-veja-novos-horarios" target="_blank" rel="noopener noreferrer">Agência Brasil</a>, <a href="https://www.metropoles.com/sao-paulo/sao-silvestre-antecipa-largadas-por-alerta-de-calor-extremo-veja-horarios" target="_blank" rel="noopener noreferrer">Metrópoles</a> e <a href="https://esportividade.com.br/sao-silvestre-2026-horarios-de-largada-sao-antecipados-devido-ao-calor/" target="_blank" rel="noopener noreferrer">Esportividade</a>: novos horários, em 28/12</li>
<li><a href="https://www.saosilvestre.com.br/" target="_blank" rel="noopener noreferrer">São Silvestre — site oficial</a>: emissoras</li>
<li><a href="https://www.terra.com.br/vida-e-estilo/partiu-correr/calor-leva-cbat-a-cobrar-antecipacao-da-largada-da-ss-organizacao-se-pronuncia-nesta-segunda,92b89923eb46a1ad064f1e3853988194abei9dns.html" target="_blank" rel="noopener noreferrer">Terra</a>, <a href="https://revistaoeste.com/brasil/corredores-pedem-mudanca-no-horario-da-sao-silvestre-por-causa-do-calor/" target="_blank" rel="noopener noreferrer">Revista Oeste</a> e <a href="https://jornaldebrasilia.com.br/torcida/sao-silvestre-pode-ter-mudancas-na-programacao-devido-ao-calor-intenso-em-sao-paulo/" target="_blank" rel="noopener noreferrer">Jornal de Brasília</a>: pedido de antecipação por causa do calor</li>
<li><a href="https://abcagora.com.br/2026/12/27/sao-silvestre-atletas-retirada-kits/" target="_blank" rel="noopener noreferrer">ABC Agora</a> e <a href="https://www.jwave.com.br/2026/12/sao-silvestre-2026-confirma-elite-brasileira-para-a-101a-edicao-da-corrida/" target="_blank" rel="noopener noreferrer">JWave</a>: elite brasileira</li>
</ul>`,
    faq: [
      { question: "Que horas vai ser a São Silvestre em 2026?", answer: "Em 31 de dezembro, com as largadas antecipadas por causa do calor: cadeirantes às 5h50, elite feminina às 6h, elite masculina às 6h10, Premium e atletas com deficiência às 6h13 e pelotão geral das 6h15 às 7h25, conforme a cor e o número par ou ímpar." },
      { question: "Quem vai transmitir a São Silvestre 2026?", answer: "O site oficial lista a TV Gazeta na transmissão e a TV Globo como emissora licenciada. Os horários da grade não tinham sido confirmados até a noite de 28 de dezembro. A elite feminina larga às 6h e a masculina às 6h10." },
      { question: "Como será a largada da São Silvestre 2026?", answer: "Em pelotões: cadeirantes, elite feminina, elite masculina, Premium e atletas com deficiência, e depois o geral por cor (azul, verde e vermelho), primeiro os números pares e em seguida os ímpares." },
      { question: "A São Silvestre 2026 vai mudar de horário?", answer: "Já mudou. Em 28 de dezembro, a organização antecipou as largadas por causa do calor, depois do pedido da CBAt e de corredores. A primeira passou das 7h25 para as 5h50." },
      { question: "Quantos km tem a São Silvestre 2026?", answer: "15 km, com largada e chegada na Avenida Paulista. Não é uma maratona, que tem 42 km." },
      { question: "Quanto ganha quem vence a São Silvestre 2026?", answer: "R$ 66 mil, o mesmo valor no masculino e no feminino, pelo regulamento. O prêmio em dinheiro vai do 1º ao 5º lugar da Elite A." },
      { question: "Até que horas posso terminar a São Silvestre?", answer: "Até as 10h25, quando fecha a chegada. São 3 horas depois da última largada, às 7h25." },
    ],
  },
  {
    slug: "inscricao-sao-silvestre-2026",
    title: "Inscrição São Silvestre 2026: data, preço e como se inscrever",
    metaTitle: "Inscrição São Silvestre 2026: Valor, Data e Como Fazer",
    metaDescription:
      "Inscrição da São Silvestre 2026: abre em 30/09, às 10h, sem sorteio, com 55 mil vagas. Kits de R$ 335,90 a R$ 1.039,90, passo a passo, percurso e como treinar os 15 km.",
    excerpt:
      "As inscrições da 101ª São Silvestre abrem na quarta, 30 de setembro, às 10h, sem sorteio e com 55 mil vagas. Valores dos kits, passo a passo, percurso e quanto tempo dá para treinar.",
    category: "Treinamento",
    tipo: "noticia",
    date: "2026-09-26",
    updatedAt: "2026-12-28",
    readTime: "5 min",
    author: AUTOR,
    tags: ["São Silvestre", "São Silvestre 2026", "inscrição", "corrida de rua", "15 km"],
    content: `<img src="/blog-images/inscricao-sao-silvestre-2026-capa.webp" alt="Capa: inscrição da São Silvestre 2026 — 55 mil vagas, sem sorteio, kits de R$ 335,90 a R$ 1.039,90; prova em 31/12" width="1800" height="1013" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<blockquote><p><strong>Inscrições esgotadas.</strong> Em 22 de outubro de 2026, o site oficial da prova exibia o aviso "Inscrições esgotadas". As vendas abriram em 30 de setembro, às 10h, com 55 mil vagas. Desconfie de quem oferece vaga fora dos canais oficiais: a organização alerta para golpes todo ano. Última verificação: 22 de outubro de 2026.</p></blockquote>
<p>A <strong>101ª Corrida Internacional de São Silvestre</strong> acontece na <strong>quinta-feira, 31 de dezembro de 2026</strong>, na região central de São Paulo, com os tradicionais <strong>15 km</strong>. É a primeira edição depois do centenário, comemorado em 2025. As inscrições abriram em <strong>30 de setembro, às 10h</strong>, por venda direta — <strong>sem sorteio</strong> — na plataforma oficial, a Ticket Sports by Ingresse.</p>

<h2>Resumo da São Silvestre 2026</h2>
<table><thead><tr><th>Item</th><th>O que se sabe</th></tr></thead><tbody>
<tr><td>Edição</td><td>101ª</td></tr>
<tr><td>Data da prova</td><td>Quinta-feira, 31/12/2026, pela manhã</td></tr>
<tr><td>Distância</td><td>15 km</td></tr>
<tr><td>Largada e chegada</td><td>Avenida Paulista, em pontos diferentes (altura dos números 2.000 e 900)</td></tr>
<tr><td>Abertura das inscrições</td><td>30/09/2026, às 10h</td></tr>
<tr><td>Forma de inscrição</td><td>Venda direta, sem sorteio, pela Ticket Sports by Ingresse</td></tr>
<tr><td>Vagas</td><td>55 mil</td></tr>
<tr><td>Situação em 22/10</td><td>Esgotadas, segundo o site oficial</td></tr>
<tr><td>Valor 2026</td><td>De R$ 335,90 (Básico) a R$ 1.039,90 (Premium)</td></tr>
</tbody></table>

<h2>Como se inscrever: passo a passo</h2>
<ol>
<li><strong>Faça o pré-cadastro antes de quarta.</strong> A organização abriu um pré-cadastro para quem quer se inscrever. Deixar nome, CPF e dados de contato prontos economiza minutos no momento em que as vagas abrem.</li>
<li><strong>Entre pelo site oficial.</strong> Acesse <a href="https://www.saosilvestre.com.br/" target="_blank" rel="noopener noreferrer">saosilvestre.com.br</a> e siga o link para a inscrição. Desconfie de links recebidos por mensagem: todo ano aparecem páginas falsas imitando a da prova.</li>
<li><strong>Escolha o kit.</strong> São três opções — Básico, Intermediário e Premium —, com os valores da tabela abaixo.</li>
<li><strong>Pague e guarde o comprovante.</strong> A confirmação chega por e-mail; a retirada do kit acontece nos dias anteriores à prova, com data e local divulgados pela organização.</li>
</ol>

<h2>Quanto custa a inscrição da São Silvestre 2026?</h2>
<p>O valor da inscrição depende do kit escolhido:</p>
<table><thead><tr><th>Kit (2026)</th><th>Valor</th><th>O que inclui</th></tr></thead><tbody>
<tr><td>Básico</td><td>R$ 335,90</td><td>Número de peito com chip, camiseta e sacochila</td></tr>
<tr><td>Intermediário</td><td>R$ 459,90</td><td>Número com chip, camiseta e camiseta finisher</td></tr>
<tr><td>Premium</td><td>R$ 1.039,90</td><td>Número com chip, camiseta, camiseta finisher, corta-vento, boné, porta-tênis, chinelo e serviços exclusivos na Expo e na arena da prova</td></tr>
</tbody></table>
<p>A plataforma cobra uma taxa de serviço à parte; confira o total antes de pagar. Clientes do cartão Caixa Visa tiveram uma pré-venda com desconto em 28 e 29 de setembro, já encerrada.</p>
<p>Para comparar: em 2025, na edição do centenário, os kits custaram R$ 319,90 (Geral), R$ 439,90 (Centenário) e R$ 990,90 (Premium), e as 50 mil vagas foram abertas de uma vez.</p>

<h2>Quantas vagas tem a São Silvestre 2026?</h2>
<p>São <strong>55 mil vagas</strong>, vendidas por ordem de chegada, sem sorteio. Em anos de grande procura as vagas acabam no mesmo dia — por isso vale deixar o pré-cadastro pronto e entrar no horário de abertura.</p>

<h2>Percurso: quantos km e por onde passa</h2>
<p>A São Silvestre tem <strong>15 km</strong>, com largada e chegada na <strong>Avenida Paulista</strong>, em pontos diferentes, passando pela região central de São Paulo. O trecho mais conhecido — e mais temido — é a <strong>subida da Avenida Brigadeiro Luís Antônio</strong>, perto do fim, quando a perna já está cansada. É por causa dela que o treino de força faz tanta diferença nessa prova. Veja o <a href="/blog/percurso-sao-silvestre">percurso da São Silvestre trecho a trecho</a>.</p>

<h2>Horários da largada</h2>
${AVISO_HORARIO_SS}
${TABELA_LARGADAS_SS}
<p>O pelotão geral sai em ondas: olhe a cor do seu pelotão e se o seu número é par ou ímpar. O regulamento pede que o atleta chegue à largada com pelo menos <strong>45 minutos de antecedência</strong>.</p>
<p>Quem transmite, até que horas dá para terminar e a premiação estão em <a href="/blog/sao-silvestre-2026-horario-onde-assistir">horário e onde assistir à São Silvestre 2026</a>.</p>

<h2>Dá tempo de treinar até 31 de dezembro?</h2>
<p>Da abertura das inscrições até a prova são cerca de <strong>13 semanas</strong>. Para quem já corre 5 km sem parar, é tempo suficiente para chegar aos 15 km com segurança, aumentando o volume aos poucos e incluindo treino de força para as pernas — é ele que segura a subida da Brigadeiro Luís Antônio, na reta final. Para quem ainda não corre, dá para completar a prova alternando corrida e caminhada; o guia de <a href="/blog/corrida-para-iniciantes">corrida para iniciantes</a> mostra como começar sem se machucar.</p>
<p>O <a href="/blog/treino-sao-silvestre-13-semanas">plano de treino de 13 semanas para a São Silvestre</a> traz três versões — para completar, para correr os 15 km e para baixar o tempo.</p>
<p>Quer saber quanto tempo você levaria? O <a href="/ferramentas/previsor-sao-silvestre">Previsor da São Silvestre</a> parte do seu tempo em 5 km, 10 km ou meia e mostra o tempo provável nos 15 km, com a subida na conta.</p>

<h2>Quem ganhou em 2025</h2>
<p>Na 100ª edição, <strong>Muse Gizachew</strong> (Etiópia) venceu no masculino, com 44min28s, e <strong>Sisilia Panga</strong> (Tanzânia) no feminino, com 51min08s. Os melhores brasileiros foram <strong>Fábio Jesus</strong> e <strong>Núbia Oliveira</strong>, ambos em 3º lugar.</p>

<div class="yt-embed">
<p class="yt-caption">Em 1 minuto: os três momentos que decidem a São Silvestre — a descida da largada, o meio da prova e a subida da Brigadeiro.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/mgsqMgAx63c?rel=0" title="Primeira São Silvestre? Como chegar inteiro aos 15 km — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Corra a sua prova</h2>
<p>Na São Silvestre, cada um corre contra o próprio relógio. Não se compare com quem está do lado: a sua genética, a sua rotina e a sua história são só suas. O que faz diferença é um plano que você consiga seguir até dezembro — e depois dele. Se quiser montar esse plano comigo, com força e corrida no mesmo treino, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

${FONTES_SS}`,
    faq: [
      { question: "Quando abrem as inscrições da São Silvestre 2026?", answer: "Abriram na quarta-feira, 30 de setembro de 2026, às 10h (Brasília), por venda direta, sem sorteio, na plataforma Ticket Sports by Ingresse, enquanto houver vagas." },
      { question: "Qual o valor da inscrição da São Silvestre 2026?", answer: "O kit Básico custa R$ 335,90, o Intermediário R$ 459,90 e o Premium R$ 1.039,90, mais a taxa de serviço da plataforma." },
      { question: "Quantas vagas tem a São Silvestre 2026?", answer: "55 mil vagas, vendidas por ordem de chegada, sem sorteio, a partir de 30 de setembro às 10h." },
      { question: "Quando é a São Silvestre 2026?", answer: "Na quinta-feira, 31 de dezembro de 2026, pela manhã, em São Paulo, com largada e chegada na Avenida Paulista." },
      { question: "Tem sorteio para a São Silvestre?", answer: "Não. Em 2026 a inscrição foi por venda direta, enquanto houve vagas." },
      { question: "Ainda tem vaga para a São Silvestre 2026?", answer: "Em 22 de outubro de 2026, o site oficial exibia o aviso de inscrições esgotadas. Não compre vaga por fora: a organização alerta para golpes com Pix para pessoa física e vendas por WhatsApp ou Telegram." },
      { question: "Que horas larga a São Silvestre 2026?", answer: "O pelotão geral larga das 6h15 às 7h25: azul (6h15 par, 6h25 ímpar), verde (6h40 par, 6h50 ímpar) e vermelho (7h10 par, 7h25 ímpar). As largadas foram antecipadas em 28 de dezembro por causa do calor. Chegue com pelo menos 45 minutos de antecedência." },
    ],
  },
  {
    slug: "treino-sao-silvestre-13-semanas",
    title: "Treino para a São Silvestre: planilha de 13 semanas para os 15 km",
    metaTitle: "Planilha de Treino para a São Silvestre: 13 Semanas (15 km)",
    metaDescription:
      "Planilha de treino para a São Silvestre 2026 em três níveis, do iniciante a quem quer baixar o tempo nos 15 km. Quanto tempo treinar, se pode caminhar e como encarar a Brigadeiro.",
    excerpt:
      "Três planos de 13 semanas até 31 de dezembro — para completar, para sair dos 5 km e para baixar o tempo — com o treino de força que segura a subida da Brigadeiro.",
    category: "Treinamento",
    date: "2026-09-29",
    updatedAt: "2026-12-28",
    readTime: "9 min",
    author: AUTOR,
    tags: ["São Silvestre", "São Silvestre 2026", "treino de corrida", "15 km", "corrida de rua", "plano de treino"],
    content: `<img src="/blog-images/treino-sao-silvestre-13-semanas-capa.webp" alt="Capa: planilha de treino para a São Silvestre — 13 semanas em três níveis, do iniciante a quem quer baixar o tempo" width="1800" height="1013" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<p>A São Silvestre tem <strong>15 km</strong>, com largada e chegada na Avenida Paulista. Da abertura das inscrições até a largada, em <strong>31 de dezembro</strong>, são cerca de <strong>13 semanas</strong>. É tempo suficiente para chegar bem aos <strong>15 km da São Silvestre</strong> — desde que o plano respeite o ponto de onde você parte. Quem hoje não corre 20 minutos seguidos e quem já faz 10 km precisam de treinos diferentes, e é por isso que este guia traz três planilhas, uma para cada ponto de partida — incluindo uma para iniciantes.</p>
<p>Antes de escolher, vale saber quanto tempo você levaria hoje: o <a href="/ferramentas/previsor-sao-silvestre">Previsor da São Silvestre</a> parte do seu tempo em 5 km, 10 km ou meia e mostra a faixa provável nos 15 km, com a subida na conta.</p>

<h2>Qual planilha é a sua?</h2>
<table><thead><tr><th>Você hoje</th><th>Plano</th><th>Objetivo em 31/12</th></tr></thead><tbody>
<tr><td>Não corre 20 minutos sem parar</td><td><strong>Plano 1 — Completar</strong></td><td>Terminar os 15 km inteiro, alternando corrida e caminhada</td></tr>
<tr><td>Corre 5 km sem parar</td><td><strong>Plano 2 — Correr os 15 km</strong></td><td>Correr a prova toda, em ritmo confortável</td></tr>
<tr><td>Já corre 10 km</td><td><strong>Plano 3 — Baixar o tempo</strong></td><td>Chegar mais rápido, com força para a Brigadeiro</td></tr>
</tbody></table>
<p><strong>Quer imprimir?</strong> <a href="/downloads/planilha-treino-sao-silvestre-2026.pdf" download>Baixe a planilha de treino da São Silvestre em PDF</a> — as três planilhas semana a semana, com as datas de 2026, o treino de força e um espaço para marcar cada semana cumprida.</p>
<p>Na dúvida entre dois, escolha o mais leve. Começar abaixo do seu nível custa pouco; começar acima é o caminho mais comum para a lesão de novembro que tira a pessoa da prova.</p>

<h2>As regras que valem para os três planos</h2>
<ul>
<li><strong>Quase tudo em ritmo leve.</strong> A maior parte dos treinos deve ser num ritmo em que você consegue conversar. Ritmo forte entra pouco e com propósito.</li>
<li><strong>O volume sobe devagar.</strong> Aumente a distância aos poucos, semana a semana, e a cada três ou quatro semanas faça uma semana mais leve para o corpo assimilar.</li>
<li><strong>Força duas vezes por semana.</strong> Musculação para pernas e tronco reduz o risco de lesão e é o que segura a subida da Brigadeiro Luís Antônio, na reta final.</li>
<li><strong>Descanso é parte do plano.</strong> Pelo menos um dia sem treino por semana. Dormir mal e treinar forte é a combinação que mais quebra corredor iniciante.</li>
<li><strong>As duas últimas semanas são de redução.</strong> Perto da prova você diminui o volume e mantém um pouco de intensidade, para chegar descansado em 31/12.</li>
</ul>

<h2>Planilha 1 — Iniciante: completar a prova correndo e caminhando</h2>
<p>Três sessões de corrida e caminhada por semana, mais duas de força. O objetivo não é o relógio: é cruzar a linha na Paulista inteiro e com vontade de voltar no ano que vem.</p>
<table><thead><tr><th>Semanas</th><th>Sessões de corrida (3x/semana)</th><th>Treino longo (1x/semana)</th></tr></thead><tbody>
<tr><td>1 a 4 — Base</td><td>30 min alternando 1 min correndo e 2 min caminhando; aos poucos, 2 min correndo e 1 min caminhando</td><td>40 a 50 min no mesmo formato</td></tr>
<tr><td>5 a 8 — Construção</td><td>30 a 40 min com blocos de 5 min correndo e 1 min caminhando</td><td>6 a 9 km alternando corrida e caminhada</td></tr>
<tr><td>9 a 11 — Específico</td><td>35 a 45 min; em uma das sessões, inclua subidas curtas caminhando rápido</td><td>10 a 12 km alternando</td></tr>
<tr><td>12 a 13 — Redução</td><td>25 a 30 min leves</td><td>Semana 12: 7 km; semana 13: só a prova</td></tr>
</tbody></table>
<p>Na prova, use a mesma estratégia do treino: correr e caminhar em blocos. Caminhar na subida da Brigadeiro não é derrota — muita gente que caminha ali termina melhor do que quem insiste em correr e quebra.</p>

<h2>Planilha 2 — Correr os 15 km (para quem já faz 5 km)</h2>
<p>Três corridas por semana e duas sessões de força. O longo é o treino que mais importa: é ele que ensina o corpo a ficar em movimento por mais de uma hora.</p>
<table><thead><tr><th>Semanas</th><th>Corridas curtas (2x/semana)</th><th>Treino longo (1x/semana)</th></tr></thead><tbody>
<tr><td>1 a 4 — Base</td><td>5 a 6 km leves</td><td>6 → 7 → 8 km, com a semana 4 mais leve (6 km)</td></tr>
<tr><td>5 a 8 — Construção</td><td>6 a 7 km; em uma delas, 4 a 6 tiros de 1 min um pouco mais forte</td><td>9 → 10 → 11 km, com a semana 8 mais leve (8 km)</td></tr>
<tr><td>9 a 11 — Específico</td><td>6 a 8 km; em uma delas, 6 a 8 subidas curtas de 30 a 45 s</td><td>12 → 13 → 14 km, em ritmo de conversa</td></tr>
<tr><td>12 a 13 — Redução</td><td>5 km leves com 3 acelerações curtas no fim</td><td>Semana 12: 9 km; semana 13: só a prova</td></tr>
</tbody></table>
<p>Não é preciso correr os 15 km inteiros antes da prova. Chegar a 13 ou 14 km no treino longo e descansar nas duas últimas semanas costuma render mais do que forçar a distância total a poucos dias da largada.</p>

<h2>Planilha 3 — Baixar o tempo (para quem já corre 10 km)</h2>
<p>Quatro corridas por semana e duas sessões de força. Aqui entram treinos de qualidade — mas só um ou dois por semana; o resto continua leve.</p>
<table><thead><tr><th>Semanas</th><th>Treino de qualidade</th><th>Treino longo</th><th>Demais corridas</th></tr></thead><tbody>
<tr><td>1 a 4 — Base</td><td>6 a 8 tiros de 1 min forte com 1 min leve</td><td>10 → 12 km</td><td>2 corridas leves de 6 a 8 km</td></tr>
<tr><td>5 a 8 — Construção</td><td>20 a 30 min em ritmo firme, um pouco abaixo do ritmo de prova</td><td>12 → 14 km</td><td>2 leves de 7 a 8 km</td></tr>
<tr><td>9 a 11 — Específico</td><td>8 a 10 subidas de 45 s a 1 min; e, na outra semana, 3 blocos de 2 km no ritmo de prova</td><td>14 → 16 km, com os últimos 3 km no ritmo de prova</td><td>2 leves de 8 km</td></tr>
<tr><td>12 a 13 — Redução</td><td>Metade do volume de tiros, mesma intensidade</td><td>Semana 12: 10 km; semana 13: só a prova</td><td>Leves e curtas</td></tr>
</tbody></table>
<p>Para saber qual é o seu ritmo de prova, use o <a href="/ferramentas/previsor-sao-silvestre">previsor</a> com um tempo recente de 5 ou 10 km: ele mostra o pace médio provável nos 15 km.</p>

<h2>Quanto tempo de treino é preciso para correr a São Silvestre?</h2>
<p>Depende de onde você parte. Para quem já corre 5 km, de 10 a 13 semanas é um prazo confortável. Para quem está começando do zero, o mesmo período permite completar a prova alternando corrida e caminhada. Um mês só costuma bastar para quem já corre 10 km com regularidade e quer ajustar a preparação; para quem não corre, um mês é pouco para correr os 15 km sem aumentar muito o risco de lesão — nesse caso, a meta segura é completar caminhando e correndo.</p>

<h2>Pode caminhar na São Silvestre?</h2>
<p>Pode. A prova é aberta a quem corre e a quem alterna corrida e caminhada, e muita gente caminha em algum trecho, principalmente na subida da Brigadeiro. Para quem está começando, caminhar de forma planejada — e não só quando o fôlego acaba — é a estratégia da Planilha 1.</p>

<h2>O treino de força que segura a Brigadeiro</h2>
<p>A subida da Avenida Brigadeiro Luís Antônio vem perto do fim, quando a perna já está cansada. Quem chega ali com força sobe; quem não chega, arrasta. Duas sessões por semana, em dias sem treino forte de corrida:</p>
<ul>
<li><strong>Agachamento</strong> — 3 séries de 8 a 12 repetições;</li>
<li><strong>Afundo ou passada</strong> — 3 séries de 8 a 10 por perna;</li>
<li><strong>Subida no banco (step-up)</strong> — 3 séries de 8 a 10 por perna, o exercício mais parecido com a subida;</li>
<li><strong>Elevação de panturrilha</strong> — 3 séries de 12 a 15;</li>
<li><strong>Prancha</strong> — 3 séries de 30 a 45 s, para o tronco não desmontar no fim da prova.</li>
</ul>
<p>Nas duas últimas semanas, reduza a carga e as séries pela metade. O guia de <a href="/blog/corrida-e-musculacao">corrida e musculação</a> mostra como encaixar os dois na mesma semana sem um atrapalhar o outro.</p>

<h2>Sinais para parar e procurar ajuda</h2>
<p>Desconforto muscular leve depois do treino é normal. Não é normal: dor que piora durante a corrida, dor em um ponto específico do osso, dor que faz você mancar ou que continua no dia seguinte sem melhorar. Nesses casos, pare e procure um médico ou fisioterapeuta. Quem tem alguma condição de saúde, ou está parado há muito tempo, deve fazer uma avaliação médica antes de começar.</p>

<h2>A semana da prova</h2>
<ul>
<li>Não teste nada novo: nem tênis, nem roupa, nem comida.</li>
<li>Faça um ou dois treinos curtos e leves; o condicionamento já está construído.</li>
<li>Na véspera, jante o que você já está acostumado e durma cedo: em 2026, as largadas foram antecipadas por causa do calor, e o pelotão geral sai <a href="/blog/sao-silvestre-2026-horario-onde-assistir">das 6h15 às 7h25</a>. O regulamento pede chegada 45 minutos antes.</li>
<li>Na largada, comece mais devagar do que dá vontade. São 15 km, e a parte difícil é no fim.</li>
</ul>
<p>Datas de retirada do kit e horários de 2026 saem no regulamento; o <a href="/blog/inscricao-sao-silvestre-2026">guia da inscrição</a> é atualizado quando forem divulgados.</p>

<div class="yt-embed">
<p class="yt-caption">Em 1 minuto: os três momentos que decidem a São Silvestre — a descida da largada, o meio da prova e a subida da Brigadeiro.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/mgsqMgAx63c?rel=0" title="Primeira São Silvestre? Como chegar inteiro aos 15 km — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Corra a sua prova</h2>
<p>Na São Silvestre tem gente de todo tipo: quem vai buscar recorde e quem vai para completar a primeira prova da vida. Não se compare com quem está do seu lado — cada um tem a própria genética, rotina e história, com altos e baixos. O que faz diferença é um plano que você consiga seguir até dezembro e continuar depois dele. Se quiser montar esse plano comigo, ajustado ao seu nível e à sua agenda, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

${FONTES_SS}`,
    faq: [
      { question: "Dá para treinar para a São Silvestre em 13 semanas?", answer: "Sim. Para quem já corre 5 km, 13 semanas bastam para chegar aos 15 km aumentando o volume aos poucos. Para quem ainda não corre, dá para completar a prova alternando corrida e caminhada." },
      { question: "Existe planilha de treino para São Silvestre para iniciantes?", answer: "Sim. A Planilha 1 deste guia é para quem não corre 20 minutos sem parar: três sessões por semana alternando corrida e caminhada, mais duas de força, até completar os 15 km." },
      { question: "Tem planilha de treino da São Silvestre em PDF?", answer: "Tem. As três planilhas deste guia estão num PDF gratuito para imprimir, semana a semana com as datas de 2026, em /downloads/planilha-treino-sao-silvestre-2026.pdf." },
      { question: "Dá para se preparar para a São Silvestre em um mês?", answer: "Para quem já corre 10 km com regularidade, sim, ajustando o volume e descansando na última semana. Para quem não corre, um mês é pouco para correr os 15 km com segurança; a meta realista é completar alternando corrida e caminhada." },
      { question: "Quantas vezes por semana devo treinar para a São Silvestre?", answer: "Três corridas por semana para quem quer completar ou correr a prova toda, quatro para quem quer baixar o tempo, e duas sessões de musculação para pernas e tronco em todos os casos." },
      { question: "Preciso correr 15 km antes da prova?", answer: "Não. Chegar a 13 ou 14 km no treino longo e reduzir o volume nas duas últimas semanas costuma render mais do que correr a distância total perto da largada. Quem busca tempo pode ir a 16 km no longo." },
      { question: "Como treinar para a subida da Brigadeiro?", answer: "Com treino de força duas vezes por semana (agachamento, afundo, subida no banco e panturrilha) e, a partir da semana 9, subidas curtas de 30 segundos a 1 minuto em um dos treinos de corrida." },
      { question: "Posso caminhar na São Silvestre?", answer: "Pode. Muitos participantes alternam corrida e caminhada, principalmente na subida da Brigadeiro. Caminhar com estratégia costuma dar um resultado melhor do que insistir em correr e quebrar." },
    ],
  },
  {
    slug: "percurso-sao-silvestre",
    title: "Percurso da São Silvestre: os 15 km trecho a trecho",
    metaTitle: "Percurso da São Silvestre 2026: Mapa dos 15 km e Ruas",
    metaDescription:
      "Percurso da São Silvestre: 15 km da Paulista ao centro e de volta, com descida da Dr. Arnaldo, Pacaembu e a subida da Brigadeiro. Ruas em ordem e como correr cada trecho.",
    excerpt:
      "Os 15 km da São Silvestre trecho a trecho: largada na Paulista, descida para o Pacaembu, centro histórico e a subida da Brigadeiro até a chegada. E como correr cada parte.",
    category: "Treinamento",
    date: "2026-09-29",
    readTime: "6 min",
    author: AUTOR,
    tags: ["São Silvestre", "São Silvestre 2026", "percurso", "15 km", "Brigadeiro Luís Antônio", "corrida de rua"],
    content: `<img src="/blog-images/percurso-sao-silvestre-capa.webp" alt="Capa: percurso da São Silvestre trecho a trecho — Paulista, Pacaembu, centro e a subida da Brigadeiro" width="1800" height="1013" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<blockquote><p>O percurso oficial de 2026 é publicado no regulamento da prova. Esta página descreve o trajeto de 2025, usado como referência, e é atualizada se houver mudança. Última verificação: 29 de setembro de 2026.</p></blockquote>
<p>A São Silvestre tem <strong>15 km</strong> — não 42, como às vezes se pensa: 42 km é a distância da maratona. A largada e a chegada ficam na <strong>Avenida Paulista</strong>, em pontos diferentes, e no meio o trajeto desce até o Pacaembu, atravessa o centro histórico de São Paulo e volta subindo a <strong>Avenida Brigadeiro Luís Antônio</strong>.</p>

<h2>O percurso em resumo</h2>
<table><thead><tr><th>Item</th><th>Referência (edição de 2025)</th></tr></thead><tbody>
<tr><td>Distância</td><td>15 km</td></tr>
<tr><td>Largada</td><td>Avenida Paulista, entre a Rua Frei Caneca e a Rua Augusta</td></tr>
<tr><td>Chegada</td><td>Avenida Paulista, 900, em frente à Fundação Cásper Líbero</td></tr>
<tr><td>Pontos conhecidos</td><td>Estádio do Pacaembu, Praça da República, Theatro Municipal, Elevado Presidente João Goulart</td></tr>
<tr><td>Trecho mais difícil</td><td>Subida da Avenida Brigadeiro Luís Antônio, perto do fim</td></tr>
</tbody></table>

<h2>As ruas do percurso, em ordem</h2>
<ol>
<li><strong>Avenida Paulista</strong> — largada, sentido Consolação.</li>
<li><strong>Avenida Doutor Arnaldo</strong> — começa a descida.</li>
<li><strong>Avenida Pacaembu</strong> — trecho mais baixo, junto ao estádio.</li>
<li><strong>Avenida Marquês de São Vicente</strong> e <strong>Avenida Rudge</strong> — a parte plana do meio da prova.</li>
<li><strong>Avenida Rio Branco</strong>, <strong>Avenida Ipiranga</strong> e <strong>Avenida São João</strong> — o centro histórico, passando pela Praça da República e perto do Theatro Municipal.</li>
<li><strong>Avenida Duque de Caxias</strong> — a caminho da subida.</li>
<li><strong>Avenida Brigadeiro Luís Antônio</strong> — a subida famosa, de volta à Paulista.</li>
<li><strong>Avenida Paulista</strong> — os metros finais até a chegada, no número 900.</li>
</ol>

<h2>Como correr cada trecho</h2>
<h3>Largada e descida: segure o ritmo</h3>
<p>A largada é cheia, e logo depois vem a descida pela Doutor Arnaldo. É o lugar onde mais gente estraga a prova: o empurrão da multidão e a ladeira a favor fazem você correr mais rápido do que aguenta por 15 km. Desça solto, com passos curtos, e deixe passar quem quiser passar.</p>
<h3>Pacaembu e meio da prova: encontre o seu ritmo</h3>
<p>Na parte plana, perto do Pacaembu e nas avenidas até o centro, é hora de achar o ritmo que você consegue sustentar. Se o seu plano é correr e caminhar, mantenha os blocos que treinou.</p>
<h3>Centro histórico: economize</h3>
<p>O centro é bonito e barulhento, com público e pontos conhecidos. Aproveite, mas guarde energia: a parte que decide a prova ainda vem.</p>
<h3>Brigadeiro: a subida que decide a prova</h3>
<p>A Brigadeiro Luís Antônio sobe até a Paulista quando a perna já tem mais de 12 km. Encurte a passada, use os braços e mantenha o esforço, não a velocidade. Caminhar em algum momento da subida é normal e, para muita gente, é a estratégia certa. Quem treinou força e subidas sente a diferença exatamente aqui — é por isso que o <a href="/blog/treino-sao-silvestre-13-semanas">plano de treino de 13 semanas</a> tem subidas e step-up.</p>
<h3>Paulista: os metros finais</h3>
<p>Depois da subida, a chegada está perto. Se sobrou energia, é aqui que você acelera.</p>

<h2>Quanto tempo você levaria nesse percurso?</h2>
<p>O percurso não é plano, então a conta simples de ritmo engana. O <a href="/ferramentas/previsor-sao-silvestre">Previsor da São Silvestre</a> parte do seu tempo em 5 km, 10 km ou meia e soma uma margem para a descida cheia da largada e para a subida da Brigadeiro.</p>

<h2>Serviços no percurso</h2>
<p>A organização monta pontos de hidratação, banheiros e atendimento médico ao longo dos 15 km. O mapa com a posição de cada serviço é publicado no site oficial da prova antes da largada; confira na semana da corrida.</p>

<div class="yt-embed">
<p class="yt-caption">Em 1 minuto: os três momentos que decidem a São Silvestre — a descida da largada, o meio da prova e a subida da Brigadeiro.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/mgsqMgAx63c?rel=0" title="Primeira São Silvestre? Como chegar inteiro aos 15 km — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Corra a sua prova</h2>
<p>Ninguém corre a São Silvestre do mesmo jeito: tem quem desça voando e quem caminhe a Brigadeiro inteira. Não se compare com quem está do seu lado — cada um tem a própria genética, rotina e história. O que importa é conhecer o seu percurso e o seu ritmo. Se quiser se preparar comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
<li><a href="https://www.saosilvestre.com.br/" target="_blank" rel="noopener noreferrer">São Silvestre — site oficial</a></li>
<li>Veículos consultados para o trajeto de 2025 (largada, chegada, ruas e pontos de passagem): CNN Brasil, Olympics.com, InfoMoney, Veja São Paulo.</li>
</ul>`,
    faq: [
      { question: "Quantos km tem a São Silvestre?", answer: "15 km, com largada e chegada na Avenida Paulista, em pontos diferentes." },
      { question: "A São Silvestre tem 42 km?", answer: "Não. A São Silvestre tem 15 km. 42 km (42,195 km) é a distância da maratona." },
      { question: "Qual é o percurso da São Silvestre?", answer: "Pela referência de 2025: largada na Paulista, descida pela Doutor Arnaldo até o Pacaembu, avenidas Marquês de São Vicente e Rudge, centro histórico pelas avenidas Rio Branco, Ipiranga e São João, Duque de Caxias, subida da Brigadeiro Luís Antônio e chegada na Paulista, 900." },
      { question: "Onde é a largada e a chegada da São Silvestre?", answer: "A largada é na Avenida Paulista, entre as ruas Frei Caneca e Augusta; a chegada é na Paulista, 900, em frente à Fundação Cásper Líbero." },
      { question: "Qual a parte mais difícil do percurso?", answer: "A subida da Avenida Brigadeiro Luís Antônio, perto do fim, quando o corredor já passou dos 12 km." },
    ],
  },
  {
    slug: "vencedores-sao-silvestre",
    title: "Vencedores da São Silvestre: campeões, recordes e brasileiros",
    metaTitle: "Vencedores da São Silvestre: Campeões, Recordes e Brasileiros",
    metaDescription:
      "Quem venceu a São Silvestre 2025, o recorde masculino e feminino dos 15 km, os maiores campeões da história e os brasileiros que já ganharam a prova.",
    excerpt:
      "Os campeões de 2026 e de 2025, os recordes do percurso, Paul Tergat e Rosa Mota, e o último brasileiro a vencer a São Silvestre — tudo o que se pergunta sobre os vencedores.",
    category: "Treinamento",
    date: "2026-09-29",
    updatedAt: "2026-12-31",
    readTime: "5 min",
    author: AUTOR,
    tags: ["São Silvestre", "vencedores São Silvestre", "recorde São Silvestre", "corrida de rua", "atletismo"],
    content: `<img src="/blog-images/vencedores-sao-silvestre-capa.webp" alt="Capa: vencedores da São Silvestre — recorde de 42min59s, Rosa Mota com seis títulos e Marílson, único brasileiro tricampeão" width="1800" height="1013" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<p>A <strong>São Silvestre</strong> é disputada desde 1925 e, desde que virou internacional, é dominada por corredores do leste da África. Aqui estão os <strong>vencedores de 2026 e de 2025</strong>, os <strong>recordes</strong> dos 15 km, os <strong>maiores campeões</strong> da história e os <strong>brasileiros</strong> que já venceram.</p>

<h2>Vencedores da São Silvestre 2026</h2>
<p>Na 101ª edição, em 31 de dezembro de 2026, com largada antecipada por causa do calor:</p>
<table><thead><tr><th>Categoria</th><th>Campeão(ã)</th><th>Tempo</th><th>Melhor brasileiro(a)</th></tr></thead><tbody>
<tr><td>Masculino</td><td><strong>Samwel Mailu</strong> (Quênia)</td><td>44min22s</td><td>Wendell Jerônimo Souza, 6º</td></tr>
<tr><td>Feminino</td><td><strong>Sheila Chepkirui</strong> (Quênia)</td><td>50min40s</td><td>Núbia de Oliveira, 3ª</td></tr>
</tbody></table>
<p>Os cinco primeiros de cada prova estão em <a href="/blog/resultado-sao-silvestre-2026">resultado da São Silvestre 2026</a>.</p>

<h2>Vencedores da São Silvestre 2025</h2>
<p>Na 100ª edição, em 31 de dezembro de 2025:</p>
<table><thead><tr><th>Categoria</th><th>Campeão(ã)</th><th>Tempo</th><th>Melhor brasileiro(a)</th></tr></thead><tbody>
<tr><td>Masculino</td><td><strong>Muse Gizachew</strong> (Etiópia)</td><td>44min28s</td><td>Fábio Jesus, 3º</td></tr>
<tr><td>Feminino</td><td><strong>Sisilia Panga</strong> (Tanzânia)</td><td>51min08s</td><td>Núbia Oliveira, 3ª</td></tr>
</tbody></table>

<h2>Recorde da São Silvestre</h2>
<table><thead><tr><th>Categoria</th><th>Recorde</th><th>Atleta</th><th>Ano</th></tr></thead><tbody>
<tr><td>Masculino</td><td><strong>42min59s</strong></td><td>Kibiwott Kandie (Quênia)</td><td>2019</td></tr>
<tr><td>Feminino</td><td><strong>48min35s</strong></td><td>Jemima Sumgong (Quênia)</td><td>2016</td></tr>
</tbody></table>
<p>Kandie foi o primeiro a correr os 15 km abaixo de 43 minutos, numa chegada decidida no último passo, e quebrou a marca que era de Paul Tergat desde 1995. A marca feminina de Sumgong, campeã olímpica da maratona naquele ano, superou os 48min48s de Priscah Jeptoo, de 2011. Em 2017, Sumgong foi suspensa por doping.</p>
<p>Para ter ideia do ritmo: 42min59s em 15 km é menos de 2min52s por quilômetro, sustentado por uma prova com a subida da Brigadeiro no fim.</p>

<h2>Quem é o maior vencedor da São Silvestre?</h2>
<ul>
<li><strong>Masculino:</strong> o queniano <strong>Paul Tergat</strong>, com cinco vitórias (1995, 1996, 1998, 1999 e 2000).</li>
<li><strong>Feminino e geral:</strong> a portuguesa <strong>Rosa Mota</strong>, com seis vitórias seguidas, de 1981 a 1986 — a maior vencedora da história da prova.</li>
</ul>

<h2>Qual brasileiro já ganhou a São Silvestre?</h2>
<p>O Brasil tem campeões nas duas categorias. Os mais lembrados:</p>
<ul>
<li><strong>Marílson Gomes dos Santos</strong> — único brasileiro tricampeão (2003, 2005 e 2010) e o último homem do país a vencer, em 2010.</li>
<li><strong>Franck Caldeira</strong> — campeão em 2006.</li>
<li><strong>Lucélia Peres</strong> — campeã em 2006, a última brasileira a vencer a prova feminina.</li>
</ul>
<p>Desde então, quenianos, etíopes, ugandenses e tanzanianos dividem as vitórias. Em 2025, Fábio Jesus e Núbia Oliveira colocaram o Brasil no pódio, os dois em 3º lugar; em 2026, Núbia repetiu a posição pelo terceiro ano seguido.</p>

<h2>E o seu tempo?</h2>
<p>O recorde é de 42min59s; a maior parte dos participantes leva bem mais de uma hora — e isso não diz nada sobre quem é melhor. Cada um corre contra o próprio relógio. Para saber o seu tempo provável, use o <a href="/ferramentas/previsor-sao-silvestre">Previsor da São Silvestre</a>; para se preparar, o <a href="/blog/treino-sao-silvestre-13-semanas">plano de treino de 13 semanas</a>; e, para conhecer o trajeto, o <a href="/blog/percurso-sao-silvestre">percurso trecho a trecho</a>.</p>

<h2>Corra a sua prova</h2>
<p>Os campeões treinam a vida inteira para disputar segundos. Você não precisa disso para viver a São Silvestre: não se compare com ninguém — cada um tem a própria genética, rotina e história. O que importa é um plano que você consiga seguir. Se quiser montar o seu comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
<li><a href="https://www.saosilvestre.com.br/" target="_blank" rel="noopener noreferrer">São Silvestre — site oficial</a></li>
<li>Resultado de 2026: <a href="https://agenciabrasil.ebc.com.br/esportes/noticia/2026-12/queniano-samwel-nyamai-mailu-vence-sao-silvestre" target="_blank" rel="noopener noreferrer">Agência Brasil</a> e <a href="https://www.gazetaesportiva.com/sao-silvestre-conteudo/queniano-ganha-a-101a-sao-silvestre-e-brasileiros-ficam-fora-do-podio/" target="_blank" rel="noopener noreferrer">Gazeta Esportiva</a>.</li>
<li>Veículos consultados: Gazeta Esportiva, Band, Jornal Cruzeiro, CBAt, Olympics.com, Metrópoles, Lance!, CNN Brasil.</li>
</ul>`,
    faq: [
      { question: "Quem venceu a São Silvestre 2026?", answer: "Os quenianos Samwel Mailu, no masculino (44min22s), e Sheila Chepkirui, no feminino (50min40s). Núbia de Oliveira foi a 3ª e Wendell Jerônimo Souza, o 6º." },
      { question: "Quem venceu a São Silvestre 2025?", answer: "Muse Gizachew, da Etiópia, no masculino (44min28s), e Sisilia Panga, da Tanzânia, no feminino (51min08s). Fábio Jesus e Núbia Oliveira foram 3º e 3ª." },
      { question: "Qual o recorde da São Silvestre?", answer: "No masculino, 42min59s, do queniano Kibiwott Kandie, em 2019. No feminino, 48min35s, da queniana Jemima Sumgong, em 2016." },
      { question: "Quem é o maior vencedor da São Silvestre?", answer: "Rosa Mota, de Portugal, com seis vitórias seguidas (1981 a 1986). No masculino, o queniano Paul Tergat, com cinco." },
      { question: "Qual brasileiro já ganhou a São Silvestre?", answer: "Vários. Marílson Gomes dos Santos é o único tricampeão (2003, 2005 e 2010) e o último homem brasileiro a vencer. Lucélia Peres, em 2006, foi a última brasileira campeã." },
      { question: "Quando um brasileiro venceu a São Silvestre pela última vez?", answer: "No masculino, Marílson Gomes dos Santos, em 2010. No feminino, Lucélia Peres, em 2006." },
    ],
  },
  {
    slug: "primeira-sao-silvestre-dicas",
    title: "Primeira São Silvestre: dicas para estrear nos 15 km",
    metaTitle: "Primeira São Silvestre: Dicas para Iniciantes (Guia 2026)",
    metaDescription:
      "Vai correr a São Silvestre pela primeira vez? O que fazer na véspera, o que levar, como largar no pelotão, segurar a descida e encarar a Brigadeiro. Guia para iniciantes.",
    excerpt:
      "Guia para quem vai estrear na São Silvestre: preparação, véspera, o que levar, largada no pelotão, descida, Brigadeiro e o pós-prova.",
    category: "Treinamento",
    date: "2026-09-29",
    updatedAt: "2026-12-28",
    readTime: "7 min",
    author: AUTOR,
    tags: ["São Silvestre", "São Silvestre 2026", "primeira corrida", "iniciante", "dicas de corrida", "15 km"],
    content: `<img src="/blog-images/primeira-sao-silvestre-dicas-capa.webp" alt="Capa: primeira São Silvestre — dicas para estrear nos 15 km, da véspera à chegada na Paulista" width="1800" height="1013" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<p>A primeira <strong>São Silvestre</strong> tem um clima que nenhuma outra prova tem: dezenas de milhares de pessoas na Paulista, fantasia, música e o último dia do ano. Também tem armadilhas que pegam quase todo estreante — a descida forte logo depois da largada, o pelotão apertado e a subida da Brigadeiro no fim. Este guia é para você chegar à chegada inteiro e com vontade de voltar.</p>

<h2>Quanto tempo antes começar a treinar?</h2>
<p>Quanto antes, melhor. Para quem já corre 5 km, de 10 a 13 semanas bastam para chegar aos 15 km com segurança. Para quem está começando do zero, o mesmo prazo permite completar a prova alternando corrida e caminhada — e três a seis meses deixam tudo mais tranquilo. O <a href="/blog/treino-sao-silvestre-13-semanas">plano de treino de 13 semanas</a> traz uma planilha só para iniciantes, também em PDF para imprimir. Se você ainda não corre nem 5 km, comece pelo guia de <a href="/blog/corrida-para-iniciantes">corrida para iniciantes</a>.</p>

<h2>Como se preparar: o básico que resolve</h2>
<ul>
<li><strong>Aumente o volume aos poucos.</strong> Suba a distância semana a semana, com uma semana mais leve a cada três ou quatro.</li>
<li><strong>Corra quase sempre leve.</strong> Uma regra usada por treinadores é a do <strong>80/20</strong>: cerca de 80% do treino em ritmo fácil, em que dá para conversar, e só 20% em ritmo forte. Para quem está começando, é o que evita lesão e cansaço acumulado.</li>
<li><strong>Faça musculação duas vezes por semana.</strong> Pernas e tronco fortes protegem as articulações e seguram a Brigadeiro.</li>
<li><strong>Treine subidas.</strong> A partir da metade da preparação, inclua subidas curtas em um treino por semana.</li>
</ul>

<h2>O que fazer um dia antes da prova</h2>
<ul>
<li>Descanse ou faça só uma caminhada ou um trote bem leve.</li>
<li>Coma o que você está acostumado; nada de testar comida nova. O jantar, o café da manhã e a água pelo seu peso estão em <a href="/blog/o-que-comer-antes-da-sao-silvestre">o que comer antes da São Silvestre</a>.</li>
<li>Beba água ao longo do dia.</li>
<li>Separe tudo à noite: número de peito com chip, roupa, tênis, documento.</li>
<li>Durma cedo. Em 2026, as largadas foram antecipadas por causa do calor: o pelotão geral sai <a href="/blog/sao-silvestre-2026-horario-onde-assistir">das 6h15 às 7h25</a>, conforme a cor e o número, e o regulamento pede chegada 45 minutos antes.</li>
</ul>

<h2>O que levar e o que vestir</h2>
<ul>
<li><strong>Tênis já amaciado</strong>, usado em treinos longos. Tênis novo na prova é a receita de bolha.</li>
<li><strong>Roupa leve</strong>, que você já testou. Dezembro em São Paulo costuma ser quente; boné e protetor solar ajudam.</li>
<li><strong>Número de peito preso na frente</strong>, com o chip, sem dobrar.</li>
<li>Pouca coisa nos bolsos: <strong>documento de identificação</strong> e cartão ou celular bastam.</li>
<li><strong>Hidratação:</strong> use os postos de água do percurso. Gel ou isotônico só se você já testou no treino — prova não é lugar de novidade.</li>
<li>Se for fantasiado, teste a fantasia num treino antes — 15 km é bastante tempo para algo apertar ou esquentar.</li>
</ul>

<h2>Chegue cedo</h2>
<p>A região da Paulista fica fechada e cheia. Planeje chegar com folga, de preferência de transporte público, e deixe tempo para banheiro e para entrar no seu pelotão com calma. Chegar em cima da hora é o jeito mais fácil de começar a prova ansioso.</p>

<h2>Na largada: paciência com o pelotão</h2>
<p>No pelotão geral, os primeiros minutos são de gente parada, andando e se esbarrando. Não gaste energia costurando entre as pessoas: o ritmo abre sozinho depois dos primeiros quilômetros. O seu tempo é marcado pelo chip a partir do momento em que você cruza o tapete da largada, não do tiro.</p>

<h2>A descida: o erro número um do estreante</h2>
<p>Logo depois da largada o percurso desce forte em direção ao Pacaembu. Com a empolgação e a ladeira a favor, dá vontade de voar — e é aí que muita gente queima a perna que vai faltar no fim. Desça solto, com passos curtos, num ritmo que pareça fácil demais. Veja o <a href="/blog/percurso-sao-silvestre">percurso trecho a trecho</a>.</p>

<h2>A Brigadeiro: esforço, não velocidade</h2>
<p>A subida da Avenida Brigadeiro Luís Antônio vem no fim. Diminua o ritmo, encurte a passada, incline levemente o corpo para a frente e use os braços. Caminhar em algum momento é normal e pode ser a melhor estratégia. O que não pode é chegar ali sem energia porque você correu rápido demais na descida.</p>

<h2>Dor: quando parar</h2>
<p>Cansaço e desconforto muscular fazem parte. Dor forte, dor que piora a cada passo, dor em um ponto do osso, tontura ou mal-estar não fazem: pare, caminhe e procure o atendimento médico da prova. Nenhuma medalha vale uma lesão.</p>

<h2>Depois da chegada</h2>
<p>Continue andando alguns minutos, beba água e coma algo. Nos dias seguintes, é normal ter dor muscular; caminhadas leves ajudam. Volte a correr quando as pernas estiverem sem dor.</p>

<h2>Quanto tempo você vai levar?</h2>
<p>Na primeira São Silvestre, a meta é terminar bem — mas é natural querer ter uma ideia. O <a href="/ferramentas/previsor-sao-silvestre">Previsor da São Silvestre</a> parte do seu tempo em 5 km, 10 km ou meia e mostra a faixa provável nos 15 km, já com a subida na conta.</p>

<div class="yt-embed">
<p class="yt-caption">Em 1 minuto: os três momentos que decidem a São Silvestre — a descida da largada, o meio da prova e a subida da Brigadeiro.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/mgsqMgAx63c?rel=0" title="Primeira São Silvestre? Como chegar inteiro aos 15 km — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Corra a sua prova</h2>
<p>Na primeira São Silvestre você vai ver gente mais rápida, mais lenta, fantasiada, caminhando e correndo. Não se compare com ninguém: cada um tem a própria genética, rotina e história, com altos e baixos. A sua prova é contra o seu relógio — e o objetivo é voltar no ano que vem. Se quiser se preparar comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

${FONTES_SS}`,
    faq: [
      { question: "Iniciante pode correr a São Silvestre?", answer: "Pode. A prova é aberta a quem corre e a quem alterna corrida e caminhada. Com algumas semanas de preparação gradual, é possível completar os 15 km com segurança." },
      { question: "Quanto tempo antes devo começar a treinar para a primeira São Silvestre?", answer: "Para quem já corre 5 km, 10 a 13 semanas bastam. Para quem está começando do zero, o ideal é ter de três a seis meses, ou fazer a prova alternando corrida e caminhada." },
      { question: "O que é a regra 80/20 na corrida?", answer: "É a orientação de fazer cerca de 80% do treino em ritmo fácil, em que dá para conversar, e só 20% em ritmo forte. Ajuda a evoluir sem acumular cansaço nem se lesionar." },
      { question: "O que fazer um dia antes de correr a São Silvestre?", answer: "Descansar ou fazer só um trote leve, comer o que já está acostumado, beber água, separar número, chip, roupa e tênis e dormir cedo." },
      { question: "O que levar no dia da São Silvestre?", answer: "Número de peito com chip preso na frente da camiseta, documento de identificação, tênis já amaciado, roupa leve testada, boné e protetor solar. Gel ou isotônico só se já testou no treino." },
      { question: "O que tomar para ter mais fôlego na São Silvestre?", answer: "Fôlego vem do treino, não de um produto. No dia, beba água nos postos do percurso e use gel ou isotônico apenas se já tiver testado em treinos longos." },
      { question: "Qual o maior erro de quem corre a São Silvestre pela primeira vez?", answer: "Correr rápido demais na descida logo depois da largada. A energia gasta ali faz falta na subida da Brigadeiro, no fim da prova." },
    ],
  },
  {
    slug: "tenis-para-sao-silvestre",
    title: "Tênis para a São Silvestre: os oficiais e como escolher o seu",
    metaTitle: "Tênis para São Silvestre: Oficiais e Como Escolher (15 km)",
    metaDescription:
      "Tênis para a São Silvestre: o que são os ASICS oficiais da prova, como escolher o melhor tênis para 15 km de asfalto, opções para iniciantes e o erro que estraga a corrida.",
    excerpt:
      "Os tênis oficiais da São Silvestre, o que importa num tênis para 15 km, o que serve para iniciante e por que o melhor tênis para 31/12 é o que você já usa.",
    category: "Treinamento",
    date: "2026-09-29",
    readTime: "6 min",
    author: AUTOR,
    tags: ["São Silvestre", "tênis de corrida", "tênis para iniciantes", "15 km", "corrida de rua"],
    content: `<img src="/blog-images/tenis-para-sao-silvestre-capa.webp" alt="Capa: tênis para a São Silvestre — os modelos oficiais e como escolher o tênis certo para os 15 km de asfalto" width="1800" height="1013" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<p>Todo ano, quem se inscreve na <strong>São Silvestre</strong> faz a mesma pergunta: qual tênis usar? A resposta curta, que vale para iniciante e para quem já corre: <strong>o melhor tênis para 31 de dezembro é um tênis de corrida confortável que você já usou nos treinos longos</strong>. O resto deste guia explica como chegar nele — e o que são os tênis oficiais da prova.</p>

<h2>Os tênis oficiais da São Silvestre</h2>
<p>Na 100ª edição, em 2025, a prova ganhou pela primeira vez tênis oficiais: a ASICS lançou dois modelos com as cores da São Silvestre, dentro de uma coleção com roupas e acessórios.</p>
<table><thead><tr><th>Modelo</th><th>Proposta</th><th>Preço de lançamento (2025)</th></tr></thead><tbody>
<tr><td><strong>Novablast 5 São Silvestre</strong></td><td>O mais amortecido da coleção, na cor escura que lembra as antigas provas noturnas</td><td>R$ 1.099,99</td></tr>
<tr><td><strong>Versablast 4 São Silvestre</strong></td><td>Mais simples e versátil, na cor clara das edições diurnas</td><td>R$ 549,99</td></tr>
</tbody></table>
<p>Preços e disponibilidade mudam; confira na loja. Se a organização anunciar uma coleção para 2026, esta página é atualizada.</p>
<p><strong>Precisa do tênis oficial para correr?</strong> Não. Ele é uma edição comemorativa: bom para quem gosta de ter a lembrança da prova, mas qualquer tênis de corrida confortável faz o mesmo trabalho nos 15 km. Se for comprar o oficial, compre agora e treine com ele — não estreie no dia.</p>

<h2>O erro que estraga a prova: tênis novo em 31/12</h2>
<p>Tênis novo no dia da prova é a causa mais comum de bolha, unha roxa e dor que ninguém treinou. O calçado precisa de algumas semanas de uso — incluindo pelo menos um ou dois treinos longos — para você saber se ele aperta, esquenta ou machuca em algum ponto. Regra prática: o tênis da prova deve estar com você <strong>pelo menos um mês antes</strong>.</p>

<h2>Como escolher o melhor tênis para 15 km</h2>
<ul>
<li><strong>Conforto acima de tudo.</strong> Na loja, corra alguns metros com ele. Se incomodou em cinco minutos, vai incomodar em uma hora e meia.</li>
<li><strong>Amortecimento.</strong> Para 15 km de asfalto, um tênis de corrida com amortecimento moderado a alto costuma ser o mais confortável para a maioria das pessoas, principalmente para quem é mais pesado ou está começando.</li>
<li><strong>Tamanho.</strong> Deixe cerca de um dedo de espaço à frente do dedão: o pé incha durante a corrida, e na descida da largada ele vai para a frente.</li>
<li><strong>Aderência.</strong> A prova é no asfalto, com trechos de paralelepípedo e pintura no chão; solado de borracha que não escorrega faz diferença se chover.</li>
<li><strong>Nada de "tênis de academia".</strong> Tênis de musculação ou casual não foram feitos para impacto repetido por 15 km. O guia de <a href="/blog/como-escolher-tenis-para-treinar">como escolher o tênis para treinar</a> explica por que o mesmo tênis não serve para tudo.</li>
</ul>

<h2>Tênis de corrida para iniciantes</h2>
<p>Quem está começando não precisa de tênis de placa de carbono nem do modelo mais caro. Precisa de um tênis de corrida de treino diário, confortável e com bom amortecimento — as marcas nacionais e as linhas de entrada das grandes marcas têm boas opções com preço acessível. Mais importante que o modelo é usar o tênis para correr, não para o dia a dia, para ele durar e manter o amortecimento.</p>
<p><strong>Dá para começar com tênis barato?</strong> Dá, desde que seja um tênis de corrida de verdade, confortável e do tamanho certo. <strong>Feminino ou masculino?</strong> Os critérios são os mesmos; o que muda é a forma do calçado, então prove as duas versões se o seu pé for mais largo ou mais estreito.</p>

<h2>Tênis de placa de carbono vale a pena?</h2>
<p>Os tênis de placa, feitos para velocidade, ajudam atletas rápidos a ganhar segundos. Para quem vai completar a São Silvestre ou está no primeiro ano de corrida, raramente compensam: são caros, duram menos e podem ser menos estáveis. Se quiser um, use como segundo tênis, depois de construir a base.</p>

<h2>Existe tênis proibido em corrida?</h2>
<p>Nas competições de elite, sim: as regras da World Athletics limitam a espessura do solado dos tênis de rua a 40 mm e permitem no máximo uma placa rígida, entre outras exigências. Essas regras valem para quem disputa resultado oficial na elite. Para o corredor amador do pelotão geral, o que importa é o tênis ser seguro e confortável.</p>

<h2>Quanto tempo você vai fazer?</h2>
<p>Nenhum tênis substitui o treino — mas é natural querer saber quanto tempo você levaria. O <a href="/ferramentas/previsor-sao-silvestre">Previsor da São Silvestre</a> faz a conta a partir do seu tempo em 5 km, 10 km ou meia. E o <a href="/blog/treino-sao-silvestre-13-semanas">plano de treino de 13 semanas</a> mostra como chegar lá.</p>

<div class="yt-embed">
<p class="yt-caption">Em 1 minuto: os três momentos que decidem a São Silvestre — a descida da largada, o meio da prova e a subida da Brigadeiro.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/mgsqMgAx63c?rel=0" title="Primeira São Silvestre? Como chegar inteiro aos 15 km — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Corra a sua prova</h2>
<p>Na largada você vai ver de tudo: tênis de mil reais, tênis gasto e tênis oficial. Não se compare com ninguém — nem com o tênis do lado. O que faz a sua prova é o treino que você conseguiu manter. Se quiser montar o seu comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
<li>Coleção oficial ASICS da São Silvestre (modelos e preços de lançamento em 2025): Seu Dinheiro, Gazeta Esportiva, Máquina do Esporte, Sua Corrida.</li>
<li>Regras de calçados da World Athletics para provas de rua (limite de 40 mm de solado).</li>
</ul>`,
    faq: [
      { question: "Qual o melhor tênis para correr a São Silvestre?", answer: "Um tênis de corrida confortável, com bom amortecimento, que você já usou em treinos longos. Não existe um modelo único ideal; o erro é estrear tênis novo no dia da prova." },
      { question: "Qual é o tênis oficial da São Silvestre?", answer: "Em 2025, na 100ª edição, a ASICS lançou os modelos Novablast 5 São Silvestre (R$ 1.099,99 no lançamento) e Versablast 4 São Silvestre (R$ 549,99). Não é obrigatório usá-los." },
      { question: "Qual tênis de corrida é bom para iniciante?", answer: "Um tênis de treino diário, confortável e com bom amortecimento. Iniciante não precisa de tênis de placa de carbono nem do modelo mais caro." },
      { question: "Posso correr a São Silvestre com tênis novo?", answer: "Não é recomendado. O ideal é ter o tênis da prova pelo menos um mês antes e usá-lo em treinos longos, para evitar bolhas e dores." },
      { question: "Quais tênis são proibidos nas corridas?", answer: "Nas competições de elite, a World Athletics limita o solado de tênis de rua a 40 mm e permite no máximo uma placa rígida. Para corredores amadores, o importante é o tênis ser seguro e confortável." },
    ],
  },
  {
    slug: "retirada-kit-sao-silvestre-2026",
    title: "Retirada do kit da São Silvestre 2026: datas, local e o que levar",
    metaTitle: "Retirada do Kit São Silvestre 2026: Datas, Local e Horários",
    metaDescription:
      "Retirada do kit da São Silvestre 2026: datas e horários divulgados, local na Bienal do Ibirapuera, o que vem em cada kit, o que levar e se outra pessoa pode retirar.",
    excerpt:
      "Quando e onde retirar o kit da 101ª São Silvestre, o que vem em cada kit e o que levar para não perder a viagem.",
    category: "Treinamento",
    date: "2026-10-05",
    updatedAt: "2026-12-28",
    readTime: "4 min",
    author: AUTOR,
    tags: ["São Silvestre", "São Silvestre 2026", "kit", "retirada do kit", "corrida de rua"],
    content: `<img src="/blog-images/retirada-kit-sao-silvestre-2026-capa.webp" alt="Capa: retirada do kit da São Silvestre 2026" title="Retirada do kit da São Silvestre 2026 — Montinho Personal Trainer" width="1536" height="1024" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:8px;margin:0 0 2rem" />
<blockquote><p><strong>Datas, horários e local confirmados no regulamento oficial da 101ª edição.</strong> Última verificação: 28 de dezembro de 2026.</p></blockquote>
<p>Quem se inscreveu na <strong>101ª São Silvestre</strong> precisa retirar o kit antes da prova: é nele que vem o número de peito com o chip, sem o qual não dá para correr. A prova é na quinta-feira, <strong>31 de dezembro de 2026</strong>.</p>

<h2>Datas e horários da retirada do kit</h2>
<table><thead><tr><th>Dia</th><th>Horário</th></tr></thead><tbody>
<tr><td>26, 27, 28 e 29 de dezembro</td><td>9h às 20h</td></tr>
<tr><td>30 de dezembro</td><td>9h às 18h</td></tr>
</tbody></table>
<p>O que mudou foi a largada, <a href="/blog/sao-silvestre-2026-horario-onde-assistir">antecipada por causa do calor</a>: o pelotão geral sai das 6h15 às 7h25. Não há retirada no dia da prova. Quem deixar para 30/12 pega o dia mais curto e, normalmente, a fila maior.</p>

<h2>Onde retirar o kit</h2>
<p>No prédio da <strong>Fundação Bienal de São Paulo</strong> (Pavilhão Ciccillo Matarazzo), dentro do Parque Ibirapuera, onde acontece a Expo São Silvestre.</p>

<h2>O que vem em cada kit</h2>
<ul>
<li><strong>Básico (R$ 335,90):</strong> número de peito com chip, camiseta e sacochila. A medalha é entregue a quem conclui a prova.</li>
<li><strong>Intermediário (R$ 459,90):</strong> o do básico mais uma camiseta finisher.</li>
<li><strong>Premium (R$ 1.039,90):</strong> camiseta, camiseta finisher, corta-vento, porta-tênis, chinelo, boné e número de peito, além de serviços na feira e na arena da prova.</li>
</ul>
<p><strong>A medalha de 2026</strong> foi divulgada pela organização em 12 de novembro: pela primeira vez combina detalhes dourados e prateados, traz a frase "A primeira dos próximos cem anos" na fita e o percurso de 15 km em alto-relevo no verso, sobre o mapa de São Paulo (<a href="https://www.gazetaesportiva.com/sao-silvestre-conteudo/sao-silvestre-revela-medalha-da-101a-edicao-e-aposta-em-novo-visual/" target="_blank" rel="noopener noreferrer">Gazeta Esportiva</a>). Ela não vem no kit: é entregue depois da chegada.</p>
<p>Detalhes da inscrição no <a href="/blog/inscricao-sao-silvestre-2026">guia da inscrição da São Silvestre 2026</a>.</p>

<h2>O que levar na retirada</h2>
<p>Leve a <strong>confirmação de inscrição</strong> que chega por e-mail, exigida na retirada, e um documento oficial com foto.</p>
<ul>
<li><strong>Outra pessoa vai retirar?</strong> Ela leva o documento de identidade original com foto dela e uma cópia simples do documento do atleta, que pode ser uma foto no celular.</li>
<li><strong>Vai passar a inscrição para outra pessoa?</strong> A troca de titularidade só é feita no dia da retirada do kit, com taxa de R$ 100.</li>
</ul>
<p>A lista completa fica no regulamento, em <a href="https://www.saosilvestre.com.br/" target="_blank" rel="noopener noreferrer">saosilvestre.com.br</a>.</p>

<h2>Experimente a camiseta, mas corra com a sua roupa</h2>
<p>Camiseta e tênis novos no dia da prova são a receita de assadura e bolha. Se quiser correr com a camiseta oficial, use num treino antes. O mesmo vale para o tênis: veja <a href="/blog/tenis-para-sao-silvestre">tênis para a São Silvestre</a>.</p>

<h2>Quanto tempo você vai levar nos 15 km?</h2>
<p>Já com o kit em mãos, vale ter uma ideia de ritmo para não sair rápido demais na descida da largada. O previsor abaixo parte do seu tempo em outra distância. E, se é sua primeira vez, leia as <a href="/blog/primeira-sao-silvestre-dicas">dicas para a primeira São Silvestre</a>.</p>

<div class="yt-embed">
<p class="yt-caption">Em 1 minuto: os três momentos que decidem a São Silvestre — a descida da largada, o meio da prova e a subida da Brigadeiro.</p>
<div class="yt-wrapper yt-wrapper--vertical"><iframe src="https://www.youtube.com/embed/mgsqMgAx63c?rel=0" title="Primeira São Silvestre? Como chegar inteiro aos 15 km — Montinho Personal Trainer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
</div>

<h2>Não se compare</h2>
<p>Cada um tem a própria genética, rotina e história. Na São Silvestre tem gente que corre para ganhar e gente que caminha boa parte do trajeto, e as duas terminam a prova. Se quiser ajuda para chegar bem em 31/12, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>
<p><small>Fontes: regulamento oficial da 101ª São Silvestre (datas, horários, local, retirada por terceiros e troca de titularidade), FAQ oficial (confirmação de inscrição) e Esportividade (itens de cada kit) e Gazeta Esportiva, da Fundação Cásper Líbero, organizadora da prova (medalha).</small></p>
`,
    faq: [
      { question: "Quando é a retirada do kit da São Silvestre 2026?", answer: "Pelo regulamento, de 26 a 29 de dezembro, das 9h às 20h, e em 30 de dezembro, das 9h às 18h." },
      { question: "Onde retirar o kit da São Silvestre?", answer: "No prédio da Fundação Bienal (Pavilhão Ciccillo Matarazzo), dentro do Parque Ibirapuera, em São Paulo." },
      { question: "Dá para retirar o kit no dia da prova?", answer: "Não. O regulamento proíbe a entrega no dia da prova; o último dia é 30 de dezembro, das 9h às 18h." },
      { question: "Outra pessoa pode retirar meu kit?", answer: "Pode. Ela leva o documento original com foto dela e uma cópia simples do seu documento, que pode ser foto no celular." },
      { question: "Como é a medalha da São Silvestre 2026?", answer: "Divulgada em 12 de novembro, combina pela primeira vez detalhes dourados e prateados, tem a frase \"A primeira dos próximos cem anos\" na fita e o percurso de 15 km em alto-relevo no verso. É entregue a quem conclui a prova, não na retirada do kit." },
      { question: "Dá para trocar o titular da inscrição?", answer: "Sim, só no dia da retirada do kit, com taxa de R$ 100." },
    ],
  },
  {
    slug: "resultado-sao-silvestre-2026",
    updatedAt: "2026-12-31",
    title: "Resultado da São Silvestre 2026: vencedores e tempos",
    metaTitle: "Resultado São Silvestre 2026: Vencedores e Tempos",
    metaDescription:
      "Resultado da São Silvestre 2026 (31/12): quem venceu no masculino e no feminino, tempos, melhores brasileiros e onde consultar o seu resultado.",
    excerpt:
      "Os quenianos Samwel Mailu e Sheila Chepkirui venceram a 101ª São Silvestre. Veja os cinco primeiros, os tempos, os brasileiros e onde consultar o seu resultado.",
    category: "Corrida",
    tipo: "noticia",
    date: "2026-11-25",
    readTime: "3 min",
    author: AUTOR,
    tags: ["São Silvestre", "resultado São Silvestre", "São Silvestre 2026", "corrida de rua"],
    content: `<img src="/blog-images/resultado-sao-silvestre-2026-capa.webp" alt="Capa: resultado da São Silvestre 2026, vencedores e tempos, com um pódio e um troféu" width="1536" height="1024" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<blockquote><p><strong>Deu Quênia nas duas provas.</strong> Samwel Mailu e Sheila Chepkirui venceram a 101ª São Silvestre nesta quinta-feira, 31 de dezembro de 2026. Núbia de Oliveira foi a 3ª e levou o Brasil ao pódio pelo terceiro ano seguido.</p></blockquote>

<h2>Quem ganhou a São Silvestre 2026?</h2>
<p>No masculino, o queniano <strong>Samwel Nyamai Mailu</strong>, em 44min22s. No feminino, a queniana <strong>Sheila Chepkirui</strong>, em 50min40s.</p>
${RESULTADO_SS_2026}

<h2>Como foram os brasileiros na São Silvestre 2026?</h2>
<ul>
<li><strong>Núbia de Oliveira</strong> foi a 3ª colocada, em 52min32s, repetindo a posição de 2024 e 2025.</li>
<li><strong>Wendell Jerônimo Souza</strong> foi o melhor brasileiro no masculino, em 6º lugar. Ele cruzou a linha em 7º e ganhou uma posição porque o queniano Allan Biwott foi desclassificado por receber água de outro corredor, o que a regra proíbe. Por isso alguns veículos ainda mostram o 7º lugar.</li>
<li><strong>Giovani dos Santos</strong> ficou em 7º. <strong>Fábio Jesus Correia</strong>, 3º em 2025, terminou fora do pódio.</li>
<li><strong>Givaldo Augusto dos Santos</strong>, de Alagoas, venceu entre os cadeirantes.</li>
</ul>
<p>O Brasil segue sem vencer desde 2010 no masculino, com Marílson Gomes dos Santos, e desde 2006 no feminino, com Lucélia Peres.</p>

<h2>Por que a prova largou mais cedo?</h2>
<p>Por causa do calor. As largadas foram antecipadas em cerca de duas horas, com a elite feminina às 6h e a masculina às 6h10. Mesmo assim, fazia 25 °C na capital paulista às 6h, segundo a Agência Brasil. Foram 46 mil inscritos, de acordo com a organização.</p>

<h2>Quanto tempo fez o ganhador da São Silvestre?</h2>
<p>Em 2026, <strong>44min22s</strong> no masculino e <strong>50min40s</strong> no feminino, os dois mais rápidos que em 2025, quando o etíope Muse Gizachew venceu em 44min28s e a tanzaniana Sisilia Panga em 51min08s. Nenhum recorde caiu: a marca dos 15 km segue em 42min59s no masculino (Kibiwott Kandie, 2019) e 48min35s no feminino (Jemima Sumgong, 2016). A lista completa de campeões, recordes e brasileiros que já venceram está em <a href="/blog/vencedores-sao-silvestre">vencedores da São Silvestre</a>.</p>

<h2>Quanto ganha o campeão da São Silvestre 2026?</h2>
${PREMIACAO_SS}

<h2>Como consultar o seu resultado</h2>
<p>O resultado individual, com o tempo líquido do chip (contado a partir do momento em que você cruza o tapete da largada, não do tiro), sai no site oficial da prova depois da chegada. Tenha à mão o número de peito ou o nome usado na inscrição.</p>
<p>Não achou o seu nome? Espere algumas horas e tente de novo: a lista completa pode demorar mais que a da elite. O tempo máximo era de 3 horas depois da última largada, com a chegada fechando às 10h25.</p>

<h2>Quando e onde foi a São Silvestre 2026?</h2>
<p>Na <strong>quinta-feira, 31 de dezembro de 2026</strong>, pela manhã, em São Paulo: 15 km com largada e chegada na Avenida Paulista. O trajeto trecho a trecho está em <a href="/blog/percurso-sao-silvestre">percurso da São Silvestre</a>. Já pensando na próxima? Use o previsor abaixo para saber o seu tempo provável.</p>

<h2>Não se compare</h2>
<p>Os campeões disputam segundos; a maior parte de quem corre leva bem mais de uma hora, e isso não diz nada sobre quem é melhor. Cada um tem a própria genética, rotina e história, com altos e baixos. O que importa é um treino que você consiga seguir o ano inteiro, com aderência e progressão. Se quiser montar o seu comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
<li>Gazeta Esportiva: <a href="https://www.gazetaesportiva.com/sao-silvestre-conteudo/queniano-ganha-a-101a-sao-silvestre-e-brasileiros-ficam-fora-do-podio/" target="_blank" rel="noopener noreferrer">prova masculina</a>, <a href="https://www.gazetaesportiva.com/sao-silvestre-conteudo/sheila-chepkirui-campea-feminina-sao-silvestre-2026/" target="_blank" rel="noopener noreferrer">prova feminina</a> e <a href="https://www.gazetaesportiva.com/sao-silvestre-conteudo/givaldo-augusto-vence-sao-silvestre-cadeirantes/" target="_blank" rel="noopener noreferrer">cadeirantes</a></li>
<li><a href="https://agenciabrasil.ebc.com.br/esportes/noticia/2026-12/queniano-samwel-nyamai-mailu-vence-sao-silvestre" target="_blank" rel="noopener noreferrer">Agência Brasil: prova masculina</a></li>
<li><a href="https://agenciabrasil.ebc.com.br/esportes/noticia/2026-12/sao-silvestre-nubia-de-oliveira-repete-3deg-lugar-dos-ultimos-anos" target="_blank" rel="noopener noreferrer">Agência Brasil: prova feminina</a></li>
<li><a href="https://agenciabrasil.ebc.com.br/esportes/noticia/2026-12/corredores-amadores-temem-calor-mas-celebram-sao-silvestre" target="_blank" rel="noopener noreferrer">Agência Brasil: calor e inscritos</a></li>
<li><a href="https://www.metropoles.com/esportes/sao-silvestre-chepkirui-vence-prova-feminina-nubia-de-oliveira-fica-em-3o" target="_blank" rel="noopener noreferrer">Metrópoles: prova feminina e horários</a></li>
<li>Também consultados: Midiamax, TMC, Hora de S. Paulo e World-Track.</li>
<li><a href="https://www.saosilvestre.com.br/" target="_blank" rel="noopener noreferrer">São Silvestre: site oficial</a> (premiação e consulta individual)</li>
</ul>`,
    faq: [
      { question: "Quem ganhou a São Silvestre 2026?", answer: "Os quenianos Samwel Mailu, no masculino (44min22s), e Sheila Chepkirui, no feminino (50min40s). Núbia de Oliveira foi a 3ª e a melhor brasileira; no masculino, Wendell Jerônimo Souza foi o 6º. Entre os cadeirantes, venceu Givaldo Augusto dos Santos (48min30s)." },
      { question: "Quanto tempo fez o ganhador da São Silvestre?", answer: "Em 2026, Samwel Mailu venceu em 44min22s e Sheila Chepkirui em 50min40s. Em 2025, foram 44min28s e 51min08s. O recorde é de 42min59s no masculino e 48min35s no feminino." },
      { question: "Como ver o meu resultado da São Silvestre?", answer: "O resultado individual, com o tempo líquido do chip, sai no site oficial da prova depois da chegada. Use o número de peito ou o nome da inscrição." },
      { question: "Qual o tempo máximo da São Silvestre 2026?", answer: "3 horas depois da última largada. Com a antecipação por causa do calor, o último pelotão saiu às 7h25 e a chegada fechava às 10h25." },
    ],
  },
];
