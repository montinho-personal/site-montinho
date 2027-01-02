import type { BlogPost } from "./blog";

/**
 * Cobertura de eventos de 2027 (pedido do Montinho em 02/01/2027): cada evento
 * ganha o guia (horário, card ou percurso, onde assistir) e a página de
 * resultado, publicada antes e preenchida no dia. Só fato de fonte oficial
 * (ufc.com.br, site e regulamento da prova) ou de dois veículos independentes.
 */
const AGUARDA_UFC = "Aguardando o evento (16/01)";
const AGUARDA_MEIA = "Aguardando a prova (24/01)";
const LUTAS_DALLAS: Array<[string, string]> = [
  ["Yair Rodriguez x Steve Garcia", "Peso-pena (luta principal)"],
  ["Daniel Rodriguez x Roberto Soldić", "Meio-médio"],
  ["Chidi Njokuani x Ignacio Bahamondes", "Meio-médio"],
  ["Geoff Neal x Chris Curtis", "Meio-médio"],
  ["<strong>Diego Ferreira</strong> x MarQuel Mederos", "Peso-leve"],
  ["Magomed Zaynukov x Piero Guaylupo", "Peso-leve"],
];
const PRELIMINARES_DALLAS: Array<[string, string]> = [
  ["Steven Asplund x Gokhan Saricam", "Peso-pesado"],
  ["Gilbert Urbina x Robert Valentin", "Peso-médio"],
  ["Ryan Spann x Louie Sutherland", "Peso-pesado"],
  ["Alden Coria x Michael Aljarouj", "Peso-mosca"],
  ["Kennedy Nzechukwu x Elisha Ellison", "Peso-pesado"],
  ["Sam Hughes x Karolina Kowalkiewicz", "Peso-palha feminino"],
  ["John Garza x Toshiomi Kazama", "Peso-galo"],
];
const linhas = (l: Array<[string, string]>, resultado?: string) =>
  l.map(([luta, cat]) => `<tr><td>${luta}</td><td>${cat}</td>${resultado ? `<td>${resultado}</td>` : ""}</tr>`).join("\n");

const FONTES_UFC = `<li><a href="https://www.ufc.com.br/event/ufc-fight-night-january-16-2027" target="_blank" rel="noopener noreferrer">UFC — UFC Dallas: Rodriguez x Garcia (página oficial, card e horários, conferida em 02/01/2027)</a></li>`;
const FONTES_MEIA = `<li><a href="https://www.yescom.com.br/meiasp/2027/index.asp" target="_blank" rel="noopener noreferrer">Yescom — 20ª Meia Maratona Internacional de São Paulo 2027 (site oficial, conferido em 02/01/2027)</a></li>
<li><a href="https://www.yescom.com.br/meiasp/2027/img/Regulamento_20aMeiaMaratonaIntldeSP2027_atualizadoem_23-12-2026.pdf" target="_blank" rel="noopener noreferrer">Regulamento oficial da prova, atualizado em 23/12/2026 (PDF)</a></li>
<li><a href="https://www.yescom.com.br/meiasp/2027/campeoes.asp" target="_blank" rel="noopener noreferrer">Yescom — Galeria dos campeões da Meia Maratona Internacional de São Paulo</a></li>`;

export const EVENTOS_2027_POSTS: BlogPost[] = [
  {
    slug: "ufc-dallas-rodriguez-garcia",
    title: "UFC Dallas: Rodriguez x Garcia, horário, card e onde assistir",
    metaTitle: "UFC Dallas 2027: Horário, Card e Onde Assistir",
    metaDescription:
      "UFC Dallas, sábado 16/01: Yair Rodriguez x Steve Garcia na luta principal e o brasileiro Diego Ferreira no card principal. Veja o horário de Brasília e o card.",
    excerpt:
      "Data, horário de Brasília, onde assistir e card completo do UFC Dallas de 16 de janeiro de 2027, com Yair Rodriguez x Steve Garcia e o brasileiro Diego Ferreira.",
    category: "Treinamento",
    tipo: "noticia",
    date: "2027-01-02",
    readTime: "5 min",
    author: "Montinho Personal Trainer",
    tags: ["UFC", "UFC Dallas", "Yair Rodriguez", "Steve Garcia", "Diego Ferreira"],
    content: `<img src="/blog-images/ufc-dallas-rodriguez-garcia-capa.webp" alt="Capa: UFC Dallas, sábado 16/01, card principal às 22h, com uma luva de boxe" width="1536" height="1024" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<blockquote><p>Informações verificadas na página oficial do UFC em 2 de janeiro de 2027. Esta página é atualizada até a luta, e o resultado sai em <a href="/blog/resultado-ufc-dallas-2027">resultado do UFC Dallas</a> na noite do evento.</p></blockquote>
<p>O <strong>UFC Dallas</strong> é no <strong>sábado, 16 de janeiro de 2027</strong>, no American Airlines Center, em Dallas, nos Estados Unidos. É o primeiro evento do UFC no ano. A luta principal é <strong>Yair Rodriguez x Steve Garcia</strong>, no peso-pena, e o Brasil tem um representante: <strong>Diego Ferreira</strong>, que enfrenta MarQuel Mederos no card principal.</p>

<h2>Que horas é o UFC Dallas?</h2>
<p>Pela página oficial, no horário de Brasília:</p>
<ul>
<li><strong>Card preliminar:</strong> 19h;</li>
<li><strong>Card principal:</strong> 22h.</li>
</ul>
<p>A luta principal é a última do card principal. Ela costuma começar perto da meia-noite, mas a hora exata depende de quanto duram as lutas anteriores.</p>

<h2>Onde assistir ao UFC Dallas ao vivo</h2>
<p>No <strong>Paramount+</strong>, que exibe o UFC no Brasil, com o card preliminar e o principal.</p>

<h2>Card do UFC Dallas</h2>
<p>O brasileiro está em negrito. A ordem das lutas pode mudar até o dia do evento.</p>
<h3>Card principal (22h)</h3>
<table><thead><tr><th>Luta</th><th>Categoria</th></tr></thead><tbody>
${linhas(LUTAS_DALLAS)}
</tbody></table>
<h3>Card preliminar (19h)</h3>
<table><thead><tr><th>Luta</th><th>Categoria</th></tr></thead><tbody>
${linhas(PRELIMINARES_DALLAS)}
</tbody></table>

<h2>Luta principal: Yair Rodriguez x Steve Garcia</h2>
<p>É um duelo de dois nomes do top 10 do peso-pena (até 65,8 kg), pelos dados oficiais do UFC:</p>
<table><thead><tr><th></th><th>Yair Rodriguez</th><th>Steve Garcia</th></tr></thead><tbody>
<tr><td>Apelido</td><td>El Pantera</td><td>Mean Machine</td></tr>
<tr><td>País</td><td>México</td><td>Estados Unidos</td></tr>
<tr><td>Ranking do peso-pena</td><td>8º</td><td>10º</td></tr>
<tr><td>Cartel</td><td>21 vitórias e 5 derrotas</td><td>19 vitórias e 6 derrotas</td></tr>
<tr><td>Idade</td><td>34 anos</td><td>34 anos</td></tr>
</tbody></table>
<p>Como luta principal, o combate é de cinco rounds de cinco minutos.</p>

<h2>Quem é o brasileiro no UFC Dallas?</h2>
<p><strong>Diego Ferreira</strong> (Carlos Diego Ferreira) luta no peso-leve (até 70,3 kg), na quinta luta do card principal, contra o norte-americano <strong>MarQuel Mederos</strong>.</p>
<table><thead><tr><th></th><th>Diego Ferreira</th><th>MarQuel Mederos</th></tr></thead><tbody>
<tr><td>País</td><td>Brasil</td><td>Estados Unidos</td></tr>
<tr><td>Cartel</td><td>20 vitórias e 7 derrotas</td><td>12 vitórias, 1 derrota e 1 empate</td></tr>
<tr><td>Idade</td><td>41 anos</td><td>29 anos</td></tr>
<tr><td>Equipe</td><td>Fortis MMA</td><td>MMA Lab</td></tr>
<tr><td>Estreia no UFC</td><td>junho de 2014</td><td>fevereiro de 2024</td></tr>
</tbody></table>
<p>Ferreira vem de vitória: em <strong>8 de agosto de 2026</strong>, no UFC Vegas 120, ele venceu Billy Quarantillo por decisão unânime, com 30-27 nos três cartões. Foi a 11ª vitória dele no UFC e a 20ª da carreira, depois de mais de dois anos sem vencer, e rendeu o bônus de Luta da Noite, de US$ 100 mil. Ele não aparece no ranking do peso-leve.</p>

<h2>Tem UFC neste sábado? O calendário de janeiro</h2>
<ul>
<li><strong>16 de janeiro:</strong> UFC Dallas, Rodriguez x Garcia.</li>
<li><strong>23 de janeiro:</strong> UFC em Las Vegas, com <a href="/blog/ufc-vegas-124-gabriel-bonfim-sean-brady">Sean Brady x Gabriel Bonfim</a> na luta principal.</li>
<li><strong>30 de janeiro:</strong> UFC 336, em Toronto, com Joshua Van x Manel Kape.</li>
</ul>
<p>Nos três, o card principal começa às 22h de Brasília, pela página oficial de cada evento.</p>

<h2>Quem ganhou?</h2>
<p>O resultado de todas as lutas entra em <a href="/blog/resultado-ufc-dallas-2027">resultado do UFC Dallas</a> na noite de 16 de janeiro.</p>

<h2>Quanto se gasta numa aula de luta</h2>
<p>Quem treina artes marciais costuma perguntar quanto gasta por aula. A conta depende do peso e de quanto da aula é luta de verdade: faça a sua na calculadora abaixo. Para entender como os lutadores chegam ao peso da categoria, veja <a href="/blog/corte-de-peso-ufc">corte de peso no UFC</a>.</p>

<h2>Não se compare</h2>
<p>Cada lutador tem a sua genética, a sua rotina e a sua história, e você tem a sua. Diego Ferreira está no UFC desde 2014 e segue lutando aos 41 anos: o que sustenta isso é treino que cabe na vida por muito tempo. Se quiser montar o seu comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
${FONTES_UFC}
<li><a href="https://www.ufc.com.br/athlete/diego-ferreira" target="_blank" rel="noopener noreferrer">UFC — Diego Ferreira (perfil oficial)</a></li>
<li><a href="https://www.ufc.com.br/news/diego-ferreira-leva-bonus-luta-noite-ufc-vegas-120" target="_blank" rel="noopener noreferrer">UFC — Diego Ferreira leva bônus de Luta da Noite no UFC Vegas 120</a></li>
<li><a href="https://www.ufc.com.br/athlete/yair-rodriguez" target="_blank" rel="noopener noreferrer">UFC — Yair Rodriguez (perfil oficial)</a> e <a href="https://www.ufc.com.br/athlete/steve-garcia" target="_blank" rel="noopener noreferrer">Steve Garcia (perfil oficial)</a></li>
<li><a href="https://www.ufc.com.br/rankings" target="_blank" rel="noopener noreferrer">UFC — Rankings oficiais (conferidos em 02/01/2027)</a></li>
</ul>`,
    faq: [
      { question: "Que horas é o UFC Dallas?", answer: "No sábado, 16 de janeiro de 2027: card preliminar às 19h e card principal às 22h, no horário de Brasília, pela página oficial do UFC." },
      { question: "Onde assistir ao UFC Dallas?", answer: "No Paramount+, que exibe o UFC no Brasil, com o card preliminar e o principal." },
      { question: "Qual é a luta principal do UFC Dallas?", answer: "Yair Rodriguez x Steve Garcia, no peso-pena. Rodriguez é o 8º do ranking e Garcia, o 10º." },
      { question: "Tem brasileiro no UFC Dallas?", answer: "Sim, um: Diego Ferreira, que enfrenta MarQuel Mederos no peso-leve, no card principal." },
      { question: "Quem é Diego Ferreira?", answer: "Carlos Diego Ferreira é um lutador brasileiro do peso-leve do UFC, de 41 anos, da equipe Fortis MMA. Está no UFC desde junho de 2014 e tem 20 vitórias e 7 derrotas." },
      { question: "Qual foi a última luta de Diego Ferreira?", answer: "Vitória por decisão unânime sobre Billy Quarantillo, em 8 de agosto de 2026, no UFC Vegas 120, com bônus de Luta da Noite." },
      { question: "Onde é o UFC Dallas?", answer: "No American Airlines Center, em Dallas, no Texas, Estados Unidos." },
      { question: "Qual é o próximo UFC depois de Dallas?", answer: "O UFC de 23 de janeiro, em Las Vegas, com Sean Brady x Gabriel Bonfim, e o UFC 336, em 30 de janeiro, em Toronto." },
    ],
  },
  {
    slug: "resultado-ufc-dallas-2027",
    title: "Resultado do UFC Dallas: quem ganhou Rodriguez x Garcia",
    metaTitle: "Resultado UFC Dallas: Quem Ganhou Rodriguez x Garcia",
    metaDescription:
      "Resultado do UFC Dallas de 16/01/2027: quem ganhou Yair Rodriguez x Steve Garcia, como foi a luta do brasileiro Diego Ferreira e todas as lutas do card.",
    excerpt:
      "Resultado de todas as lutas do UFC Dallas de 16 de janeiro de 2027, com o brasileiro Diego Ferreira. Atualizado na noite do evento.",
    category: "Treinamento",
    tipo: "noticia",
    date: "2027-01-02",
    readTime: "3 min",
    author: "Montinho Personal Trainer",
    tags: ["UFC", "UFC Dallas", "resultado UFC", "Yair Rodriguez", "Diego Ferreira"],
    content: `<img src="/blog-images/resultado-ufc-dallas-2027-capa.webp" alt="Capa: resultado do UFC Dallas, sábado 16/01, com um cinturão" width="1536" height="1024" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<blockquote><p><strong>O UFC Dallas ainda não aconteceu.</strong> É no sábado, 16 de janeiro de 2027, com card principal às 22h de Brasília. Esta página será atualizada assim que sair o resultado de cada luta, com fonte oficial.</p></blockquote>

<h2>Quem ganhou Yair Rodriguez x Steve Garcia?</h2>
<p>${AGUARDA_UFC}. A luta principal, no peso-pena, fecha o card principal e deve começar perto da meia-noite de sábado para domingo, no horário de Brasília.</p>

<h2>Diego Ferreira ganhou?</h2>
<p>${AGUARDA_UFC}. O brasileiro enfrenta MarQuel Mederos, no peso-leve, na quinta luta do card principal.</p>

<h2>Resultado de todas as lutas</h2>
<h3>Card principal</h3>
<table><thead><tr><th>Luta</th><th>Categoria</th><th>Resultado</th></tr></thead><tbody>
${linhas(LUTAS_DALLAS, AGUARDA_UFC)}
</tbody></table>
<h3>Card preliminar</h3>
<table><thead><tr><th>Luta</th><th>Categoria</th><th>Resultado</th></tr></thead><tbody>
${linhas(PRELIMINARES_DALLAS, AGUARDA_UFC)}
</tbody></table>
<p>O card pode mudar até o dia do evento. Horário, onde assistir e o perfil dos lutadores estão em <a href="/blog/ufc-dallas-rodriguez-garcia">UFC Dallas: horário, card e onde assistir</a>.</p>

<h2>Como os dois chegam à luta principal</h2>
<p>Pelo ranking oficial do peso-pena, Yair Rodriguez é o 8º e Steve Garcia, o 10º. O cartel de Rodriguez é de 21 vitórias e 5 derrotas; o de Garcia, de 19 vitórias e 6 derrotas.</p>

<h2>Qual é o próximo UFC?</h2>
<p>No sábado seguinte, 23 de janeiro, em Las Vegas, com <a href="/blog/ufc-vegas-124-gabriel-bonfim-sean-brady">Sean Brady x Gabriel Bonfim</a> na luta principal. Depois, o UFC 336, em 30 de janeiro, em Toronto.</p>

<h2>Não se compare</h2>
<p>Quem sobe no octógono tem a própria genética, rotina e história, com altos e baixos. O que importa para você é um treino que dê para seguir pelo resto da vida, com aderência e progressão. Se quiser montar o seu comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
${FONTES_UFC}
<li><a href="https://www.ufc.com.br/rankings" target="_blank" rel="noopener noreferrer">UFC — Rankings oficiais (conferidos em 02/01/2027)</a></li>
</ul>`,
    faq: [
      { question: "Quem ganhou o UFC Dallas?", answer: "O evento é no sábado, 16 de janeiro de 2027, e ainda não aconteceu. O resultado de Yair Rodriguez x Steve Garcia entra nesta página na noite da luta." },
      { question: "Diego Ferreira ganhou no UFC Dallas?", answer: "A luta contra MarQuel Mederos é em 16 de janeiro de 2027, no card principal. O resultado entra nesta página assim que sair." },
      { question: "Que horas sai o resultado do UFC Dallas?", answer: "O card principal começa às 22h de Brasília e a luta principal é a última, perto da meia-noite. O resultado é publicado logo depois de cada luta." },
    ],
  },
  {
    slug: "meia-maratona-internacional-de-sao-paulo-2027",
    title: "Meia Maratona Internacional de São Paulo 2027: data, horário, percurso e kit",
    metaTitle: "Meia Maratona Internacional de São Paulo 2027: Data e Percurso",
    metaDescription:
      "A 20ª Meia Maratona Internacional de São Paulo é no domingo, 24/01/2027, com largada em Itaquera. Veja horários, percurso, valor, kit e o pace para a sua meta.",
    excerpt:
      "Domingo, 24 de janeiro, largada no Shopping Metrô Itaquera: horários de cada pelotão, percurso dos 21 km, inscrição, kit, como chegar e pace para cada meta.",
    category: "Corrida",
    date: "2027-01-02",
    readTime: "8 min",
    author: "Montinho Personal Trainer",
    tags: ["Meia Maratona de São Paulo", "Meia Maratona Internacional de São Paulo 2027", "corrida de rua", "meia maratona", "21 km"],
    content: `<img src="/blog-images/meia-maratona-internacional-de-sao-paulo-2027-capa.webp" alt="Capa: Meia Maratona de São Paulo, domingo 24/01/2027, 21 km com largada em Itaquera, com um tênis de corrida" width="1536" height="1024" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<blockquote><p>Informações verificadas em 2 de janeiro de 2027 no site oficial e no regulamento da prova (versão de 23/12/2026). A data e o local da entrega do kit ainda não saíram; esta página é atualizada até a prova, e o resultado sai em <a href="/blog/resultado-meia-maratona-de-sao-paulo-2027">resultado da Meia Maratona de São Paulo 2027</a>.</p></blockquote>
<p>A <strong>20ª Meia Maratona Internacional de São Paulo</strong> é no <strong>domingo, 24 de janeiro de 2027</strong>, com largada e chegada no estacionamento do <strong>Shopping Metrô Itaquera</strong>, na zona leste. São três distâncias, <strong>21 km, 10 km e 5 km</strong>, e a meia maratona larga às <strong>6h45</strong>.</p>

<h2>Resumo da prova</h2>
<ul>
<li><strong>Data:</strong> domingo, 24 de janeiro de 2027, com qualquer tempo;</li>
<li><strong>Largada e chegada:</strong> estacionamento do Shopping Metrô Itaquera, Av. José Pinheiro Borges;</li>
<li><strong>Distâncias:</strong> 21,097 km, 10 km e 5 km;</li>
<li><strong>Tempo limite:</strong> 3h nos 21 km, 1h30 nos 10 km e 1h nos 5 km;</li>
<li><strong>Idade mínima:</strong> 18 anos completos, em todas as distâncias;</li>
<li><strong>Organização:</strong> Yescom, a mesma da São Silvestre.</li>
</ul>

<h2>Cuidado: são duas meias maratonas com nome parecido</h2>
<p>São Paulo tem duas provas que muita gente confunde:</p>
<table><thead><tr><th></th><th>Meia Maratona Internacional de São Paulo</th><th>Meia Maratona Internacional da Cidade de São Paulo</th></tr></thead><tbody>
<tr><td>Edição</td><td>20ª</td><td>27ª</td></tr>
<tr><td>Data em 2027</td><td>24 de janeiro</td><td>25 de abril</td></tr>
<tr><td>Largada</td><td>Shopping Metrô Itaquera</td><td>Região do Ibirapuera</td></tr>
<tr><td>Distâncias</td><td>21, 10 e 5 km</td><td>Confira no site da prova</td></tr>
</tbody></table>
<p>Esta página trata da prova de <strong>janeiro</strong>. Antes de pagar a inscrição ou procurar o seu resultado, confira a data e o nome da organização.</p>

<h2>Horário da largada</h2>
<table><thead><tr><th>Horário</th><th>Quem larga</th></tr></thead><tbody>
<tr><td>6h35</td><td>Cadeirantes, 21 km</td></tr>
<tr><td>6h40 ou 6h45</td><td>Elite, 21 km (o regulamento diz 6h40 e o site, 6h45)</td></tr>
<tr><td>6h45</td><td>Pelotão premium, atletas com deficiência e pelotão geral, 21 km</td></tr>
<tr><td>6h55</td><td>10 km</td></tr>
<tr><td>7h</td><td>5 km</td></tr>
</tbody></table>
<p>A organização pede que o atleta confirme os horários na semana da prova, porque eles podem mudar. Pela tabela oficial de passagem, a largada dos 21 km fecha às 6h54.</p>

<h2>Percurso dos 21 km</h2>
<p>O percurso é de ida e volta em duas pernas, sempre saindo e voltando ao shopping:</p>
<ol>
<li><strong>Do km 0 ao km 9:</strong> largada no estacionamento do Shopping Metrô Itaquera e ida pela Av. José Pinheiro Borges, passando pela Av. Jacu-Pêssego, com retorno entre o km 4 e o km 5;</li>
<li><strong>Do km 9 ao km 12:</strong> Túnel Jornalista Odon Pereira e Radial Leste, em frente à Arena Corinthians (km 10), e Av. do Contorno, ao lado do shopping;</li>
<li><strong>Do km 13 ao km 20:</strong> Rua Jurici, Viaduto Milton Leão, Rua Praia de Mucuripe e Av. Calim Eid, com retorno entre o km 16 e o km 17, e volta pelo mesmo caminho;</li>
<li><strong>Km 21:</strong> entrada do estacionamento do shopping e chegada.</li>
</ol>
<p>Há postos de apoio nos km 2,9, 6,1, 8,9, 12,4, 14,6 e 18,1, além da chegada. O mapa, a altimetria e a tabela de passagem de cada distância ficam na aba "Percurso" do site oficial. A organização pode alterar o trajeto.</p>

<h2>Como chegar à largada</h2>
<ul>
<li><strong>Metrô e trem:</strong> Estação Corinthians-Itaquera, que fica na arena de largada. No dia da prova, a operação começa às 4h40;</li>
<li><strong>Ônibus:</strong> Terminal Corinthians-Itaquera, também a partir das 4h40;</li>
<li><strong>Entrada da arena:</strong> só pelo portão 2 do shopping, na Av. Prof. Eng. Ardevan Machado;</li>
<li><strong>Carro:</strong> o estacionamento do shopping é pago, tem cerca de 500 vagas e abre às 5h.</li>
</ul>

<h2>Inscrição e valor</h2>
<p>Valores do 3º lote, que começou em 10 de novembro de 2026 e vale até as vagas acabarem:</p>
<table><thead><tr><th>Tipo</th><th>O que vem</th><th>Valor</th><th>Com a taxa de 12%</th></tr></thead><tbody>
<tr><td>Promo</td><td>Número de peito com chip e medalha</td><td>R$ 120,00</td><td>R$ 134,40</td></tr>
<tr><td>Básica</td><td>O mesmo, mais a camiseta</td><td>R$ 156,00</td><td>R$ 174,72</td></tr>
<tr><td>Premium (só 21 km)</td><td>O mesmo, mais a garrafa térmica e o pelotão premium</td><td>R$ 465,00</td><td>R$ 520,80</td></tr>
</tbody></table>
<p>Quem tem 60 anos ou mais paga metade do valor da inscrição. A inscrição é pessoal e não pode ser transferida. O regulamento dá 20 de novembro de 2026 como data final, com possibilidade de prorrogação; em 2 de janeiro de 2027 o site oficial ainda mostrava o botão de inscrição. Confira lá se ainda há vagas, e desconfie de cupom de desconto que não venha da organização.</p>

<h2>Entrega do kit</h2>
<p>O kit é retirado no local escolhido na inscrição:</p>
<ul>
<li><strong>Zona leste:</strong> Shopping Metrô Itaquera, Av. José Pinheiro Borges, s/n;</li>
<li><strong>Zona sul/oeste:</strong> local ainda não divulgado.</li>
</ul>
<p>As datas e os horários serão informados pela organização <strong>até 11 de janeiro de 2027</strong>. Leve documento original com foto. <strong>Não há entrega de kit no dia da prova nem depois dela.</strong> O chip vem colado no número de peito: não dobre, não tire a espuma e use no peito, à vista.</p>

<h2>Qual pace para cada meta de tempo?</h2>
<table>
<thead><tr><th>Meta nos 21 km</th><th>Pace médio</th></tr></thead>
<tbody>
<tr><td>1h30</td><td>4:16 por km</td></tr>
<tr><td>1h45</td><td>4:59 por km</td></tr>
<tr><td>2h00</td><td>5:41 por km</td></tr>
<tr><td>2h15</td><td>6:24 por km</td></tr>
<tr><td>2h30</td><td>7:07 por km</td></tr>
<tr><td>3h00 (tempo limite)</td><td>8:32 por km</td></tr>
</tbody>
</table>
<p>Pace calculado sobre a distância oficial de 21,097 km. Para outros tempos, use a calculadora abaixo. Quem não estiver dentro do tempo previsto em algum ponto do percurso é convidado a sair da prova.</p>

<h2>Como correr a prova no calor de janeiro</h2>
<p>A prova é no auge do verão e larga cedo justamente por isso. Três cuidados simples:</p>
<ul>
<li><strong>Comece mais devagar do que a meta.</strong> Os primeiros 9 km são de ida e volta numa avenida larga, e é fácil sair rápido demais. Guarde energia para a segunda perna;</li>
<li><strong>Beba em todos os postos</strong>, mesmo sem sede, em goles pequenos;</li>
<li><strong>Não estreie nada no dia:</strong> tênis, meia, café da manhã e gel são os que você já testou no treino longo.</li>
</ul>
<p>Se bater tontura, calafrio ou confusão, pare e procure o apoio médico do percurso. Está começando agora? Veja <a href="/blog/corrida-para-iniciantes">corrida para iniciantes</a> e como encaixar <a href="/blog/corrida-e-musculacao">corrida e musculação</a> na mesma semana.</p>

<h2>Premiação</h2>
<p>Todo atleta que completa a prova no tempo limite recebe medalha. Na elite dos 21 km, os cinco primeiros de cada sexo recebem troféu e prêmio em dinheiro, em valor líquido:</p>
<table><thead><tr><th>Colocação</th><th>Masculino e feminino</th></tr></thead><tbody>
<tr><td>1º</td><td>R$ 2.500</td></tr>
<tr><td>2º</td><td>R$ 2.000</td></tr>
<tr><td>3º</td><td>R$ 1.500</td></tr>
<tr><td>4º</td><td>R$ 1.000</td></tr>
<tr><td>5º</td><td>R$ 500</td></tr>
</tbody></table>
<p>O melhor brasileiro e a melhor brasileira da elite também recebem troféu, assim como os três primeiros dos 10 km e dos 5 km. Não há premiação por faixa etária.</p>

<h2>Quem ganhou no ano passado e qual é o recorde?</h2>
<p>Em 2026, venceram o queniano <strong>Vestus Cheboi</strong>, em 1h06min38s, e <strong>Vivian Kiplagat</strong>, em 1h16min00s. O recorde masculino é de <strong>1h01min38s</strong>, do queniano Joseph Aperumoi, em 2012. No feminino, a melhor marca também é de 2012, da queniana Pasalia Chepkorir: a galeria oficial traz 1h12min29s na lista de campeãs e 1h12min39s no destaque. A lista completa de campeões está na página de <a href="/blog/resultado-meia-maratona-de-sao-paulo-2027">resultado</a>.</p>

<h2>Onde ver o resultado</h2>
<p>No site oficial da prova. Pelo regulamento, os tempos extraoficiais podem ser publicados a partir de 72 horas depois do fim do evento, em tempo bruto e líquido. Os vencedores entram em <a href="/blog/resultado-meia-maratona-de-sao-paulo-2027">resultado da Meia Maratona de São Paulo 2027</a> no dia da prova.</p>

<h2>Não se compare</h2>
<p>Quem larga ao seu lado tem outra genética, outra rotina e outra história. O seu tempo só faz sentido comparado com o seu treino. O que dá certo é um plano que você consiga seguir por anos, com aderência e progressão. Se quiser montar o seu comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
${FONTES_MEIA}
<li>Prova de abril (27ª Meia Maratona Internacional da Cidade de São Paulo, 25/04/2027): <a href="https://www.meiamaratonasaopaulo.com.br/" target="_blank" rel="noopener noreferrer">site da prova</a>, O2 Corre e Esportividade.</li>
</ul>`,
    faq: [
      { question: "Quando é a Meia Maratona Internacional de São Paulo 2027?", answer: "No domingo, 24 de janeiro de 2027. É a 20ª edição, organizada pela Yescom, com provas de 21 km, 10 km e 5 km." },
      { question: "Que horas é a largada da Meia Maratona de São Paulo?", answer: "Cadeirantes às 6h35, elite às 6h40 pelo regulamento (6h45 no site), pelotões premium e geral dos 21 km às 6h45, 10 km às 6h55 e 5 km às 7h." },
      { question: "Onde é a largada da Meia Maratona Internacional de São Paulo?", answer: "No estacionamento do Shopping Metrô Itaquera, na Av. José Pinheiro Borges, zona leste de São Paulo, ao lado da Estação Corinthians-Itaquera. A chegada é no mesmo lugar." },
      { question: "Quanto custa a inscrição da Meia Maratona de São Paulo 2027?", answer: "No 3º lote: R$ 120,00 na inscrição Promo, R$ 156,00 na Básica e R$ 465,00 na Premium (só 21 km), mais 12% de taxa de serviço. Quem tem 60 anos ou mais paga metade." },
      { question: "Onde retirar o kit da Meia Maratona de São Paulo?", answer: "No local escolhido na inscrição: Shopping Metrô Itaquera (zona leste) ou um ponto na zona sul/oeste ainda não divulgado. As datas saem até 11 de janeiro de 2027. Não há entrega no dia da prova." },
      { question: "Qual é o tempo limite da meia maratona?", answer: "3 horas nos 21 km, 1h30 nos 10 km e 1 hora nos 5 km, pelo regulamento." },
      { question: "A Meia Maratona Internacional de São Paulo é a mesma da Meia da Cidade de São Paulo?", answer: "Não. A Meia Maratona Internacional de São Paulo (20ª edição) é em 24 de janeiro de 2027, em Itaquera. A Meia Maratona Internacional da Cidade de São Paulo (27ª edição) é em 25 de abril de 2027, na região do Ibirapuera." },
      { question: "Qual a idade mínima para correr?", answer: "18 anos completos na data da inscrição, em qualquer distância." },
    ],
  },
  {
    slug: "resultado-meia-maratona-de-sao-paulo-2027",
    title: "Resultado da Meia Maratona de São Paulo 2027: vencedores e tempos",
    metaTitle: "Resultado Meia Maratona de São Paulo 2027: Vencedores",
    metaDescription:
      "Resultado da 20ª Meia Maratona Internacional de São Paulo (24/01/2027): quem ganhou os 21 km, os tempos, o recorde e onde consultar o seu resultado.",
    excerpt:
      "Vencedores e tempos da Meia Maratona Internacional de São Paulo 2027, todos os campeões desde 2007 e onde consultar o seu resultado. Atualizado no dia da prova.",
    category: "Corrida",
    tipo: "noticia",
    date: "2027-01-02",
    readTime: "4 min",
    author: "Montinho Personal Trainer",
    tags: ["Meia Maratona de São Paulo", "resultado meia maratona", "corrida de rua", "21 km"],
    content: `<img src="/blog-images/resultado-meia-maratona-de-sao-paulo-2027-capa.webp" alt="Capa: resultado da Meia Maratona de São Paulo, domingo 24/01/2027, com um pódio" width="1536" height="1024" loading="eager" style="width:100%;height:auto;border-radius:12px;margin:0 0 1.5rem;" />
<blockquote><p><strong>A prova ainda não aconteceu.</strong> A 20ª Meia Maratona Internacional de São Paulo é no domingo, 24 de janeiro de 2027, com largada às 6h45 em Itaquera. Esta página será atualizada assim que sair o resultado, com fonte oficial.</p></blockquote>

<h2>Quem ganhou a Meia Maratona de São Paulo 2027?</h2>
<table>
<thead><tr><th>Prova</th><th>Masculino</th><th>Feminino</th></tr></thead>
<tbody>
<tr><td>21 km (elite)</td><td>${AGUARDA_MEIA}</td><td>${AGUARDA_MEIA}</td></tr>
<tr><td>Melhor brasileiro nos 21 km</td><td>${AGUARDA_MEIA}</td><td>${AGUARDA_MEIA}</td></tr>
<tr><td>10 km</td><td>${AGUARDA_MEIA}</td><td>${AGUARDA_MEIA}</td></tr>
<tr><td>5 km</td><td>${AGUARDA_MEIA}</td><td>${AGUARDA_MEIA}</td></tr>
</tbody>
</table>
<p>Pelo horário oficial de passagem, os primeiros colocados dos 21 km devem cruzar a chegada entre 7h50 e 8h.</p>

<h2>Como consultar o seu resultado</h2>
<p>O resultado individual sai no <a href="https://www.yescom.com.br/meiasp/2027/index.asp" target="_blank" rel="noopener noreferrer">site oficial da prova</a>, na aba "Resultados". Pelo regulamento, os tempos extraoficiais podem ser publicados a partir de <strong>72 horas</strong> depois do fim do evento, em tempo bruto e tempo líquido. Reclamações sobre o resultado devem ser feitas por escrito à organização em até 30 dias.</p>
<p>Atenção ao nome: existe outra prova, a Meia Maratona Internacional da <strong>Cidade</strong> de São Paulo, em 25 de abril de 2027, com outro site de resultados. As diferenças estão em <a href="/blog/meia-maratona-internacional-de-sao-paulo-2027">Meia Maratona Internacional de São Paulo 2027</a>.</p>

<h2>Resultado de 2026 e recorde da prova</h2>
<p>Em 2026, os campeões foram o queniano <strong>Vestus Cheboi</strong> (1h06min38s) e <strong>Vivian Kiplagat</strong> (1h16min00s). O recorde masculino é de <strong>1h01min38s</strong>, de Joseph Aperumoi (Quênia), em 2012. A melhor marca feminina também é de 2012, de Pasalia Chepkorir (Quênia): a galeria oficial traz 1h12min29s na lista e 1h12min39s no destaque.</p>

<h2>Todos os campeões da Meia Maratona Internacional de São Paulo</h2>
<table>
<thead><tr><th>Ano</th><th>Masculino</th><th>Feminino</th></tr></thead>
<tbody>
<tr><td>2026</td><td>Vestus Cheboi (Quênia), 1h06min38s</td><td>Vivian Kiplagat, 1h16min00s</td></tr>
<tr><td>2025</td><td>Nicolas Kosgei (Quênia), 1h05min33s</td><td>Amanda Ap. Oliveira (Brasil), 1h18min09s</td></tr>
<tr><td>2024</td><td>Nicolas Kosgei (Quênia), 1h09min00s</td><td>Patricia Martins (Brasil), 1h22min34s</td></tr>
<tr><td>2023</td><td>Maxwell Rotich (Uganda), 1h06min56s</td><td>Vivian Kiplagat (Quênia), 1h20min15s</td></tr>
<tr><td>2022</td><td>Samuel Nascimento (Brasil), 1h05min58s</td><td>Andreia Hessel (Brasil), 1h18min14s</td></tr>
<tr><td>2020</td><td>Daniel Nascimento (Brasil), 1h04min34s</td><td>Janet Cheruto Masai (Quênia), 1h16min55s</td></tr>
<tr><td>2019</td><td>Geofry Kipchumba (Quênia), 1h04min37s</td><td>Sharon Arusho (Quênia), 1h17min03s</td></tr>
<tr><td>2018</td><td>Dennis Kemboi (Quênia), 1h05min21s</td><td>Joziane Cardoso (Brasil), 1h16min54s</td></tr>
<tr><td>2017</td><td>Daniel Kiprotich (Quênia), 1h04min56s</td><td>Caroline Kimosop (Quênia), 1h18min29s</td></tr>
<tr><td>2016</td><td>Giovani dos Santos (Brasil), 1h06min21s</td><td>Sylvia Kibiego (Quênia), 1h18min03s</td></tr>
<tr><td>2015</td><td>Solonei Rocha Silva (Brasil), 1h04min36s</td><td>Joziane Cardoso (Brasil), 1h17min45s</td></tr>
<tr><td>2014</td><td>Stanley Koech (Quênia), 1h03min52s</td><td>Joziane Cardoso (Brasil), 1h17min29s</td></tr>
<tr><td>2013</td><td>Giovani dos Santos (Brasil), 1h03min37s</td><td>Sara Makera (Tanzânia), 1h13min19s</td></tr>
<tr><td>2012</td><td>Joseph Aperumoi (Quênia), 1h01min38s, recorde</td><td>Pasalia Chepkorir (Quênia), 1h12min29s, recorde</td></tr>
<tr><td>2011</td><td>Marilson Gomes (Brasil), 1h03min10s</td><td>Agnes Cheserek (Quênia), 1h16min21s</td></tr>
<tr><td>2010</td><td>Giomar P. da Silva (Brasil), 1h04min31s</td><td>Rumokol Chepkanan (Quênia), 1h14min35s</td></tr>
<tr><td>2009</td><td>Damião Ancelmo (Brasil), 1h05min18s</td><td>Angelina Mutuka (Quênia), 1h14min14s</td></tr>
<tr><td>2008</td><td>Kipromo Mutai (Quênia), 1h04min02s</td><td>Eunice Kirwa (Quênia), 1h15min08s</td></tr>
<tr><td>2007</td><td>Mathew Cheboi (Quênia), 1h06min15s</td><td>Ednalva Laureano (Brasil), 1h15min13s</td></tr>
</tbody>
</table>
<p>A galeria oficial não lista campeões em 2021. Em 2026, ela registra Vivian Kiplagat como etíope e, em 2023, como queniana; por isso o país fica de fora na linha de 2026.</p>

<h2>Quando foi o último brasileiro campeão?</h2>
<p>No masculino, <strong>Samuel Nascimento</strong>, em 2022. No feminino, <strong>Amanda Ap. Oliveira</strong>, em 2025. Joziane Cardoso é a maior vencedora brasileira da prova, com três títulos (2014, 2015 e 2018), e Giovani dos Santos venceu duas vezes (2013 e 2016).</p>

<h2>Não se compare</h2>
<p>Quem sobe ao pódio tem a própria genética, rotina e história, com altos e baixos. O que importa para você é encontrar um treino que dê para seguir pelo resto da vida, com aderência e progressão. Se quiser montar o seu comigo, <a href="/consultoria-online">conheça o acompanhamento</a> ou fale comigo pelo WhatsApp no fim da página.</p>

<h2>Fontes</h2>
<ul>
${FONTES_MEIA}
</ul>`,
    faq: [
      { question: "Quem ganhou a Meia Maratona de São Paulo 2027?", answer: "A prova é no domingo, 24 de janeiro de 2027, e ainda não aconteceu. Os vencedores e os tempos entram nesta página no dia da prova." },
      { question: "Onde vejo meu resultado da Meia Maratona Internacional de São Paulo?", answer: "No site oficial da prova, na aba Resultados. Pelo regulamento, os tempos extraoficiais podem sair a partir de 72 horas depois do evento, em tempo bruto e líquido." },
      { question: "Quem ganhou a Meia Maratona Internacional de São Paulo em 2026?", answer: "O queniano Vestus Cheboi, em 1h06min38s, e Vivian Kiplagat, em 1h16min00s, segundo a galeria oficial de campeões." },
      { question: "Qual é o recorde da Meia Maratona Internacional de São Paulo?", answer: "No masculino, 1h01min38s, de Joseph Aperumoi (Quênia), em 2012. No feminino, a marca é de Pasalia Chepkorir (Quênia), também em 2012: 1h12min29s na lista oficial de campeãs." },
      { question: "Quando foi o último brasileiro a vencer a prova?", answer: "Samuel Nascimento venceu no masculino em 2022, e Amanda Ap. Oliveira, no feminino em 2025." },
    ],
  },
];
