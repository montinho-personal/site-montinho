/**
 * Vídeos do canal do Montinho: o registro que alimenta as páginas
 * /videos/<slug> e o dado estruturado (VideoObject).
 *
 * SÓ VÍDEO DO PRÓPRIO MONTINHO
 *
 * Marcar como "nosso" o vídeo de outro canal seria mentir sobre a autoria.
 * Vídeo de terceiros pode continuar embutido num artigo, mas não entra aqui.
 *
 * UMA PÁGINA POR TEMA
 *
 * Quando dois vídeos falam da mesma coisa (dois sobre a balança, dois sobre
 * "melhor exercício"), só um ganha página. Duas páginas para a mesma busca
 * competem entre si e nenhuma ranqueia.
 *
 * A DATA DE PUBLICAÇÃO
 *
 * O Google exige nome, miniatura e data no VideoObject. A data só existe no
 * YouTube, e inventá-la seria dado estruturado falso. Então `publicadoEm`
 * fica vazio até ser conferido no YouTube Studio: a página existe e o vídeo
 * aparece normalmente, só sem a marcação.
 */

export interface VideoCanal {
  /** O id de 11 caracteres da URL do YouTube. */
  id: string;
  /** Endereço da página em /videos/<slug>. */
  slug: string;
  titulo: string;
  /** Título da aba e do Google (até ~60 caracteres). */
  metaTitle: string;
  descricao: string;
  /** Chamada curta do cartão na lista /videos: o motivo para dar o play. */
  chamada: string;
  /** Texto da página, em parágrafos, a partir da descrição do Montinho. */
  texto: string[];
  artigos: { href: string; nome: string }[];
  ferramenta?: { href: string; nome: string };
  /** Data de publicação no YouTube, AAAA-MM-DD. Conferida, nunca estimada. */
  publicadoEm?: string;
  /**
   * Capa própria, quando o vídeo tem uma desenhada (a mesma do YouTube).
   * Sem ela, a página usa a miniatura do YouTube, que num Short costuma ser
   * um quadro qualquer recortado. Caminhos em /public.
   *  - vertical: 9:16, capa do player;
   *  - horizontal: 16:9, para compartilhar (Open Graph) e o dado estruturado;
   *  - cartao: 4:3, o cartão da lista /videos.
   */
  capa?: { vertical: string; horizontal: string; cartao: string };
}

export const VIDEOS_CANAL: VideoCanal[] = [
  {
    /* Campanha "A próxima história pode ser a sua" (link enviado pelo Montinho em 08/12/2026, que confirmou a publicação no mesmo dia). As cinco transformações da página de resultados, com os números de lib/resultados.ts. */
    id: "ni_T3rLFRKg",
    slug: "a-proxima-historia-pode-ser-a-sua",
    titulo: "Quantas vezes você já recomeçou? 5 histórias reais de transformação",
    metaTitle: "Quantas Vezes Você Já Recomeçou? 5 Histórias Reais (Vídeo)",
    descricao:
      "Em 59 segundos, cinco histórias reais de quem já tinha recomeçado muitas vezes: Montinho, Adriana, Natália, Elisa e Bruna. O que elas têm em comum é alguém acompanhando cada etapa.",
    chamada: "Quantas vezes você já achou que dessa vez seria diferente? Cinco histórias reais em 59 segundos.",
    texto: [
      "Quantas vezes você já achou que dessa vez seria diferente? Eu sei como é tentar, desistir e começar de novo. Vivi isso por muitos anos: foram 40 kg, efeito sanfona e mais tentativas frustradas do que eu gostaria de contar.",
      "A Adriana já treinava havia anos; o que faltava era uma estratégia. A Natália descobriu que não precisava tentar mais, e sim de um novo caminho. A Elisa encontrou uma estratégia que finalmente fazia sentido dentro da rotina dela. A Bruna aprendeu que um recomeço não apaga tudo o que você já construiu.",
      "Histórias diferentes, dificuldades diferentes, e algo em comum: alguém acompanhando cada etapa do caminho. O ponto não é o peso. É continuar, mesmo quando o caminho não é perfeito.",
      "Os resultados são individuais: cada pessoa tem a própria genética, rotina e história, com altos e baixos. Não se compare com nenhuma delas. Se você se viu em alguma dessas histórias, a próxima pode ser a sua.",
    ],
    artigos: [
      { href: "/resultados", nome: "Resultados: as histórias completas" },
      { href: "/minha-historia", nome: "A minha história: 40 kg e muitos recomeços" },
      { href: "/blog/como-evitar-efeito-sanfona", nome: "Como evitar o efeito sanfona" },
      { href: "/blog/metas-de-treino-para-2027", nome: "Metas de treino para 2027: como definir e não largar" },
    ],
    publicadoEm: "2026-12-08",
    capa: {
      vertical: "/videos/a-proxima-historia-pode-ser-a-sua/capa-vertical.jpg",
      horizontal: "/videos/a-proxima-historia-pode-ser-a-sua/capa-horizontal.jpg",
      cartao: "/videos/a-proxima-historia-pode-ser-a-sua/capa-cartao.jpg",
    },
  },
  {
    /* Tutorial da Troca Certa (link enviado pelo Montinho em 18/11/2026). Gravação da própria ferramenta no celular, com legendas; sem narração. Números da TACO, pela ferramenta. */
    id: "-43ur6B_NZU",
    slug: "como-trocar-um-alimento-por-outro",
    titulo: "Como trocar um alimento por outro sem errar a conta",
    metaTitle: "Como Trocar um Alimento por Outro: Troca Certa (Vídeo)",
    descricao:
      "Como usar a Troca Certa, a calculadora de substituição de alimentos: escreva o que sai do prato, diga a quantidade e escolha o que manter (carboidrato, proteína ou calorias). O exemplo troca 150 g de arroz branco cozido.",
    chamada: "Vai trocar o arroz pela batata-doce? Em 1 minuto, veja quanto colocar no lugar para a conta fechar.",
    texto: [
      "Trocar um alimento por outro parece simples, até a hora de decidir a quantidade. 150 g de arroz não viram 150 g de batata-doce: cada alimento tem uma quantidade diferente de carboidrato, proteína e calorias no mesmo peso.",
      "Na Troca Certa são três passos. Primeiro, você escreve o que vai sair do prato. Depois, diz a quantidade, em gramas ou em medida caseira. Por fim, escolhe o que quer manter parecido: carboidrato, proteína ou calorias.",
      "No exemplo do vídeo, 150 g de arroz branco cozido têm cerca de 42 g de carboidrato. Para manter esse carboidrato, a ferramenta mostra cerca de 230 g de batata-doce cozida ou 140 g de mandioca cozida. Com um toque, a comparação passa a ser pelas calorias. E a mesma conta serve para proteína, como no exemplo do peito de frango.",
      "Os números vêm da TACO, a Tabela Brasileira de Composição de Alimentos. A ferramenta mostra a equivalência entre alimentos; a quantidade do seu plano é com o nutricionista.",
    ],
    artigos: [
      { href: "/blog/arroz-engorda", nome: "Arroz engorda?" },
      { href: "/blog/batata-doce-emagrece", nome: "Batata-doce emagrece?" },
      { href: "/blog/alimentos-ricos-em-proteina", nome: "Alimentos ricos em proteína" },
    ],
    ferramenta: { href: "/ferramentas/substituicao-de-alimentos", nome: "Troca Certa: Substituição de Alimentos" },
    publicadoEm: "2026-11-18",
    capa: {
      vertical: "/videos/como-trocar-um-alimento-por-outro/capa-vertical.jpg",
      horizontal: "/videos/como-trocar-um-alimento-por-outro/capa-horizontal.jpg",
      cartao: "/videos/como-trocar-um-alimento-por-outro/capa-cartao.jpg",
    },
  },
  {
    /* Short do HYROX (link enviado pelo Montinho em 18/11/2026). Sem o Montinho em cena; narração de locutor e imagens ilustrativas geradas por IA. Fatos só os do site: 8 × 1 km, 8 estações na ordem oficial, corrida como mais da metade do tempo. */
    id: "A-sB4wESQBY",
    slug: "hyrox-em-1-minuto",
    titulo: "HYROX em 1 minuto: qual é a parte mais longa da prova?",
    metaTitle: "HYROX em 1 Minuto: Qual é a Parte Mais Longa da Prova? (Vídeo)",
    descricao:
      "O HYROX são 8 trechos de 1 km de corrida, cada um seguido de uma estação: SkiErg, sled push, sled pull, burpee broad jump, remo, farmers carry, sandbag lunges e wall balls. A parte mais longa não é nenhuma estação: é a corrida.",
    chamada: "8 estações, 8 km e uma pergunta: qual é a parte mais longa do HYROX? A resposta passa o vídeo inteiro escondida.",
    texto: [
      "A parte mais longa do HYROX não é nenhuma das estações. A prova é sempre a mesma conta: você corre 1 km e para numa estação. Oito vezes.",
      "As estações vêm nesta ordem: 1.000 metros de SkiErg, sled push, sled pull, 80 metros de burpee broad jump, 1.000 metros de remo, farmers carry, sandbag lunges e, para fechar, 100 wall balls.",
      "Mas repara no que vem entre uma estação e outra: a corrida. São 8 km no total, e ela ocupa mais da metade do tempo de prova. Por isso, treinar para HYROX é força e corrida juntas, no mesmo treino.",
      "E o primeiro HYROX não é contra o relógio nem contra ninguém. É para terminar inteiro.",
    ],
    artigos: [
      { href: "/blog/hyrox-o-que-e", nome: "HYROX: o que é" },
      { href: "/blog/estacoes-do-hyrox", nome: "Estações do HYROX" },
      { href: "/blog/treino-de-hyrox", nome: "Treino de HYROX" },
      { href: "/preparacao-para-hyrox", nome: "Preparação para HYROX em Alphaville e Barueri" },
    ],
    ferramenta: { href: "/ferramentas/calculadora-tempo-hyrox", nome: "Calculadora de Tempo do HYROX" },
    publicadoEm: "2026-11-18",
    capa: {
      vertical: "/videos/hyrox-em-1-minuto/capa-vertical.jpg",
      horizontal: "/videos/hyrox-em-1-minuto/capa-horizontal.jpg",
      cartao: "/videos/hyrox-em-1-minuto/capa-cartao.jpg",
    },
  },
  {
    /* Short da São Silvestre (link enviado pelo Montinho em 12/11/2026). Narração com a voz dele; imagens ilustrativas geradas por IA. */
    id: "mgsqMgAx63c",
    slug: "primeira-sao-silvestre-como-chegar-inteiro",
    titulo: "Primeira São Silvestre? Como chegar inteiro aos 15 km",
    metaTitle: "Primeira São Silvestre: Como Chegar Inteiro aos 15 km (Vídeo)",
    descricao:
      "A São Silvestre se decide em três momentos: a descida logo depois da largada, o meio da prova e a subida da Brigadeiro, depois do km 12. Como correr cada um e o que não mudar no dia da prova.",
    chamada: "15 km, a Paulista lotada e uma pergunta: será que eu chego inteiro? Os três momentos que decidem a prova.",
    texto: [
      "Quinze quilômetros, a Paulista lotada, o último dia do ano. E uma pergunta só na cabeça: será que eu chego inteiro? Chega. Mas a São Silvestre não se vence na força, se vence na cabeça.",
      "Primeiro, a largada. A multidão empurra, a rua desce e dá vontade de voar. Não voa: desce solto, passo curto, num ritmo que pareça fácil demais. Quem dispara aqui paga lá na frente.",
      "Segundo, o meio da prova. O centro de São Paulo, gente na calçada, música, festa. Aproveita, mas guarda energia, porque a prova de verdade ainda não começou.",
      "Terceiro, a Brigadeiro. Ela chega depois do quilômetro 12, quando a perna já está pesada. Aqui não é velocidade, é esforço: encurta a passada, usa os braços. E se precisar caminhar, caminha. Isso é estratégia, não é derrota.",
      "No dia, nada de novidade: tênis já usado, comida que você conhece, água nos postos. E não se compara com quem está do lado. Corre a sua prova.",
    ],
    artigos: [
      { href: "/blog/primeira-sao-silvestre-dicas", nome: "Primeira São Silvestre: dicas" },
      { href: "/blog/percurso-sao-silvestre", nome: "Percurso da São Silvestre" },
      { href: "/blog/treino-sao-silvestre-13-semanas", nome: "Treino para a São Silvestre em 13 semanas" },
      { href: "/blog/o-que-comer-antes-da-sao-silvestre", nome: "O que comer antes da São Silvestre" },
    ],
    ferramenta: { href: "/ferramentas/previsor-sao-silvestre", nome: "Previsor da São Silvestre" },
    publicadoEm: "2026-11-12",
    capa: {
      vertical: "/videos/primeira-sao-silvestre-como-chegar-inteiro/capa-vertical.jpg",
      horizontal: "/videos/primeira-sao-silvestre-como-chegar-inteiro/capa-horizontal.jpg",
      cartao: "/videos/primeira-sao-silvestre-como-chegar-inteiro/capa-cartao.jpg",
    },
  },
  {
    /* Short do álcool no emagrecimento (link enviado pelo Montinho em 10/11/2026). Números da conta: TACO/Unicamp. */
    id: "pxstc1eDnJU",
    slug: "alcool-atrapalha-o-emagrecimento",
    titulo: "Eu emagreci 40 kg sem parar de beber cerveja",
    metaTitle: "Álcool Atrapalha o Emagrecimento? Eu Emagreci Bebendo (Vídeo)",
    descricao:
      "O problema quase nunca é a caloria do copo: uma lata tem cerca de 140 kcal. O que pesa é a porção que vem junto e a conta do dia seguinte. Como eu emagreci bebendo uma vez por semana, e por que o álcool só atrapalha.",
    chamada: "Perdi mais de 40 kg sem parar de tomar cerveja. Em 1 minuto, a conta que quase ninguém faz.",
    texto: [
      "Eu perdi mais de 40 quilos e não parei de tomar cerveja. O problema quase nunca é a caloria que tem no copo: uma lata tem umas 140 calorias. O problema maior é o que vem junto com ela: a porção, o petisco, o \"só mais uma\". A porção que chega junto pesa mais que várias latas.",
      "E tem a conta que ninguém faz: a do dia seguinte. Você acorda mal, não treina ou treina fraco, pula o cardio, bate aquela vontade de comer besteira e larga a dieta. Aí volta todo aquele ciclo.",
      "O que eu fiz foi beber uma vez por semana, normalmente no sábado, porque no domingo eu não tinha treino e dava para descansar. De segunda a sexta era 100%: musculação, cardio e comida na balança. E no sábado eu garantia o cardio, uma comida boa e não ficava petiscando.",
      "Mas o álcool não vai te ajudar em nada, ele só atrapalha. Só que tem gente que, se corta tudo de uma vez, chuta o balde e larga tudo. Para essa pessoa, ficar sem atrapalha mais ainda. Por isso o que funciona é o equilíbrio: você decide quando, quanto e o que vai junto. É um jeito de viver que você consegue manter.",
    ],
    artigos: [
      { href: "/blog/alcool-e-emagrecimento", nome: "Álcool e emagrecimento" },
      { href: "/blog/cerveja-engorda", nome: "Cerveja engorda?" },
      { href: "/blog/vinho-engorda", nome: "Vinho engorda?" },
      { href: "/blog/alcool-atrapalha-o-treino", nome: "Álcool atrapalha o treino?" },
    ],
    ferramenta: { href: "/ferramentas/calculadora-deficit-calorico", nome: "Calculadora de Déficit Calórico" },
    publicadoEm: "2026-11-10",
  },
  {
    /* Guia de filmagem para a revisão de execução (link enviado pelo Montinho em 04/11/2026). */
    id: "L5w4DBU2la8",
    slug: "como-filmar-seu-exercicio",
    titulo: "Como filmar o seu exercício para eu corrigir a execução",
    metaTitle: "Como Filmar o Seu Exercício na Academia (Vídeo)",
    descricao:
      "Quatro regras para gravar uma série que dá para avaliar: de lado, com a câmera na altura da articulação, o corpo inteiro no quadro e a série completa. E o que fazer sem tripé e com vergonha.",
    chamada: "Sem tripé, sem câmera boa, sem vergonha: em 2 minutos você aprende a gravar uma série que dá para corrigir.",
    texto: [
      "Quer que eu olhe a sua execução? O vídeo precisa mostrar o movimento, e isso não depende de câmera boa: depende de onde o celular fica. São quatro regras.",
      "Primeira: filme de lado. É o ângulo que mostra profundidade, coluna, tronco e o caminho da barra. Na dúvida, de lado. Segunda: a câmera na altura da articulação que mais trabalha. Exercício de perna, na altura do quadril; de tronco, na altura do ombro. Nem do chão, nem de cima.",
      "Terceira: o corpo inteiro no quadro, com a carga e os pés dentro da imagem, a uns 2 a 3 metros de distância. Quarta: grave a série inteira. A técnica aparece nas primeiras e, principalmente, nas últimas repetições, quando a fadiga chega.",
      "Sem tripé, apoie o celular numa garrafa, mochila, anilha, banco ou na própria máquina. Se pedir ajuda ao instrutor ou a um amigo, ele fica parado, na altura certa, sem seguir o movimento. E vergonha todo mundo sente: escolha um horário mais vazio e deixe a câmera virada para a parede. O vídeo fica só entre nós dois.",
      "No vídeo eu olho cinco coisas: amplitude, coluna, joelho entrando, cotovelo saindo do lugar e tronco balançando. Não precisa estar perfeito. Gravou, me manda pelo WhatsApp.",
    ],
    artigos: [
      { href: "/revisao-de-execucao", nome: "Revisão gratuita de execução: grave e me mande" },
      { href: "/blog/prancha-lateral", nome: "Prancha lateral: como fazer" },
      { href: "/blog/triceps-no-banco", nome: "Tríceps no banco: como fazer" },
    ],
    publicadoEm: "2026-11-04",
    capa: {
      vertical: "/videos/como-filmar-seu-exercicio/capa-vertical.jpg",
      horizontal: "/videos/como-filmar-seu-exercicio/capa-horizontal.jpg",
      cartao: "/videos/como-filmar-seu-exercicio/capa-cartao.jpg",
    },
  },
  {
    /* Short do convite de 30 dias grátis (link enviado pelo Montinho em 24/10/2026). */
    id: "EwvRdG917fY",
    slug: "app-de-treino-30-dias-gratis",
    titulo: "App de treino para academia: 30 dias grátis no app do Montinho",
    metaTitle: "App de Treino para Academia: 30 Dias Grátis (Vídeo)",
    descricao:
      "Treino pronto com nome e tudo, carga e repetições registradas em cada série, a evolução semana a semana, medalhas e ranking: o app dos alunos do Montinho, liberado por 30 dias para você testar.",
    chamada: "Você sabe o que fazer na academia hoje? Em menos de dois minutos você vê o app por dentro.",
    texto: [
      "Você sabe o que fazer na academia hoje? Se a resposta é \"mais ou menos\", no app do Montinho já tem treino pronto, com nome e tudo: escolhe o seu, toca em Começar e já sabe o que fazer. Se você já tem um treino, coloca ele no app, exercício por exercício.",
      "A cada treino você anota carga e repetições. A carga da última vez já vem preenchida, o descanso conta sozinho e, se bater recorde, o app avisa na hora. Na Evolução você vê a constância da semana e das últimas 12 semanas e as cargas que subiram desde o começo.",
      "Cada treino concluído vira medalha na Jornada do Chalalá, e você entra no ranking de troféus da turma do Montinho. A partir do quarto treino, cada amigo que você convida e cria a conta te dá mais 10 dias grátis.",
      "Este é o app que os alunos do Montinho usam no dia a dia. Os 30 dias liberam só o aplicativo, sem consultoria, para você usar e ver o que achou. Porque não é só sobre começar: é sobre conseguir continuar.",
    ],
    artigos: [
      { href: "/app-de-treino", nome: "App de treino: o que está incluído nos 30 dias grátis" },
      { href: "/blog/app-de-treino-funciona", nome: "App de treino funciona?" },
      { href: "/blog/progressao-de-carga", nome: "Progressão de carga" },
    ],
  },
  {
    id: "DPAQDPVffCg",
    slug: "app-do-montinho",
    titulo: "O app do Montinho: seu treino na palma da mão",
    metaTitle: "O App do Montinho: Seu Treino na Palma da Mão (Vídeo)",
    descricao:
      "Como funciona o app do Montinho: o treino do dia com a carga da última vez, descanso e vídeo de cada exercício, os recados do Montinho durante a série, o treino possível no dia corrido, o Chalalá e a Jornada do Chalalá.",
    chamada: "Começar todo mundo começa. Veja como o app do Montinho ajuda você a continuar.",
    texto: [
      "Quantas vezes você começou a treinar com tudo e, lá pela terceira semana, a rotina engoliu o treino? O app do Montinho foi feito para isso: não é mais uma ficha no WhatsApp, é o treino na palma da mão, feito para você continuar.",
      "No treino do dia, o app já mostra quanto você pegou da última vez, o descanso conta sozinho, o vídeo mostra o movimento e a nota do Montinho fica no exercício certo. Durante o treino ele também aparece: dá o recado na hora de começar, comemora quando você faz mais repetições do que nunca e, antes da última série, se as séries saíram fáceis, provoca: vai que tá fácil!",
      "Dia corrido? Você diz quanto tempo tem e o app monta a versão possível de hoje, porque treino curto feito vale mais que treino perfeito que não aconteceu. Terminou, Chalalá: cada treino é celebrado, com medalhas e um card pronto para os Stories.",
      "Na Jornada do Chalalá você vê o caminho que já percorreu, as medalhas e onde está agora, capítulo por capítulo. O Montinho é o guia; o Colombo celebra as descobertas, o Mestre Oogway lembra que cada um tem o seu ritmo e a Fênix recebe você de volta depois de uma pausa, porque uma pausa não apaga a sua história. As telas do vídeo usam dados de demonstração.",
    ],
    artigos: [
      { href: "/consultoria-online", nome: "Consultoria online com o Montinho" },
      { href: "/personal-trainer-alphaville", nome: "Personal trainer em Alphaville" },
      { href: "/blog/app-de-treino-funciona", nome: "App de treino funciona?" },
      { href: "/blog/consultoria-online-musculacao", nome: "Consultoria online de musculação: como funciona" },
    ],
    publicadoEm: "2026-10-22",
  },
  {
    id: "iGStCDRk0Zg",
    slug: "quantas-calorias-voce-gasta-por-dia",
    titulo: "Quantas calorias você gasta por dia? TMB e TDEE em 30 segundos",
    metaTitle: "Quantas Calorias Você Gasta por Dia? TMB e TDEE (Vídeo)",
    descricao:
      "Como usar a Calculadora de TMB e TDEE: coloque peso, altura, idade e sexo, escolha o seu nível de atividade e veja a sua taxa metabólica basal, o seu gasto diário total e quanto comer para emagrecer, manter ou ganhar massa.",
    chamada: "Quantas calorias o seu corpo gasta por dia? Em 1 minuto você vê como calcular o seu número.",
    texto: [
      "Quase toda dúvida de dieta começa na mesma conta: quanto o seu corpo gasta por dia. Sem esse número, o déficit para emagrecer e o superávit para ganhar massa são chute.",
      "Na Calculadora de TMB e TDEE você coloca peso, altura, idade e sexo e escolhe o seu nível de atividade. Ela mostra a TMB, que é o gasto em repouso, e o TDEE, que é o gasto do dia com a sua rotina, pela equação de Mifflin-St Jeor. Dá para comparar os níveis de atividade e seguir direto para o déficit, os macros ou o cardápio.",
      "O resultado é uma estimativa, não uma medida exata. O que faz diferença é usar o número como ponto de partida e ajustar conforme o peso e o desempenho respondem nas semanas seguintes.",
    ],
    artigos: [
      { href: "/blog/quantas-calorias-eu-gasto-por-dia", nome: "Quantas calorias eu gasto por dia" },
      { href: "/blog/como-calcular-tmb-tdee-calorias", nome: "Como calcular TMB e TDEE" },
      { href: "/blog/metabolismo-lento-existe", nome: "Metabolismo lento existe?" },
    ],
    ferramenta: { href: "/ferramentas/calculadora-tmb-tdee", nome: "Calculadora de TMB e TDEE" },
    publicadoEm: "2026-10-22",
  },
  {
    id: "FjvYaKx05x0",
    slug: "monte-seu-cardapio-em-3-passos",
    titulo: "Monte seu cardápio em 3 passos com o Montinho FitChef",
    metaTitle: "Monte Seu Cardápio em 3 Passos: Montinho FitChef (Vídeo)",
    descricao:
      "Como usar o Montinho FitChef: diga o objetivo, as calorias por dia e o peso; escolha quantas refeições, como é a sua alimentação e o que você evita; marque o que você já come. O cardápio sai com porções caseiras, calorias e proteína de cada refeição.",
    chamada: "Sabe quantas calorias comer, mas não sabe o que colocar no prato? Em 53 segundos você vê como montar o seu cardápio.",
    texto: [
      "Saber a meta de calorias não resolve o jantar de hoje. O Montinho FitChef transforma esse número em comida de verdade, usando só os alimentos que você já come.",
      "São três passos: o objetivo, a meta de calorias e o peso; quantas refeições você quer fazer, como é a sua alimentação e o que você evita; e os alimentos que já fazem parte de cada refeição. No exemplo do vídeo, com meta de 1.800 kcal e 72 kg em 4 refeições, o cardápio fecha em 1.797 kcal e 121 g de proteína, com porções caseiras. Se um item não agradar, é só tocar em trocar e escolher outro; o quadro do dia mostra na hora como ficaram as calorias e a proteína.",
      "É uma sugestão de organização alimentar com finalidade educativa, não uma prescrição de dieta. Gestação, menos de 18 anos ou uma condição de saúde que exige dieta específica pedem acompanhamento de nutricionista ou médico.",
    ],
    artigos: [
      { href: "/blog/cardapio-semanal-emagrecer-com-musculo", nome: "Cardápio semanal para emagrecer sem perder músculo" },
      { href: "/blog/cardapio-semanal-ganho-de-massa-muscular", nome: "Cardápio semanal para ganho de massa muscular" },
      { href: "/blog/deficit-calorico-como-calcular", nome: "Déficit calórico: como calcular" },
    ],
    ferramenta: { href: "/ferramentas/monte-seu-cardapio", nome: "Montinho FitChef (Monte seu Cardápio)" },
    publicadoEm: "2026-10-22",
  },
  {
    id: "2NkNKAhku9A",
    slug: "quanto-tempo-para-emagrecer-simulador",
    titulo: "Quanto tempo para emagrecer? Simule a sua meta",
    metaTitle: "Quanto Tempo para Emagrecer? Simule a Sua Meta (Vídeo)",
    descricao:
      "Como usar o Simulador de Emagrecimento: coloque seu peso, sua meta e sua rotina de treino e passos, e veja em quantas semanas a meta pode chegar. A projeção sai em faixa, não em data exata.",
    chamada: "Quanto tempo falta para a sua meta? Veja como simular o seu ritmo de emagrecimento.",
    texto: [
      "Quanto tempo para emagrecer 5, 10 ou 15 kg? Não existe um prazo igual para todo mundo: depende do seu peso, da sua meta e do que você consegue manter na rotina.",
      "No Simulador de Emagrecimento você coloca seu peso e sua meta e mexe em treino, passos e consistência. A projeção mostra uma faixa de semanas, e você compara cenários para ver o que mais muda o seu prazo. No exemplo do vídeo, com 3 treinos por semana, 4.000 passos e 75% de consistência, a meta fica além de 12 meses; mantendo os 3 treinos e subindo para 7.500 passos e 90% de consistência, cai para cerca de 7 meses.",
      "O resultado é uma estimativa, não uma promessa. O que faz a meta chegar é constância: comer perto do planejado na maior parte dos dias, treinar e ajustar conforme o corpo responde. E não compare o seu ritmo com o de outra pessoa: cada um tem a própria genética, rotina e história.",
    ],
    artigos: [
      { href: "/blog/quanto-tempo-para-emagrecer", nome: "Quanto tempo para emagrecer" },
      { href: "/blog/deficit-calorico-como-calcular", nome: "Déficit calórico: como calcular" },
      { href: "/blog/habitos-que-sabotam-seu-emagrecimento", nome: "Hábitos que sabotam seu emagrecimento" },
    ],
    ferramenta: { href: "/ferramentas/simulador-emagrecimento", nome: "Simulador de emagrecimento" },
    publicadoEm: "2026-10-19",
  },
  {
    id: "KtmKJkZqkyw",
    slug: "quanto-comer-para-emagrecer",
    titulo: "Quanto comer pra emagrecer? Calcule suas calorias",
    metaTitle: "Quanto Comer pra Emagrecer? Calcule Suas Calorias (Vídeo)",
    descricao:
      "Como usar a Calculadora de Déficit Calórico: coloque seus dados e sua rotina, veja seu gasto calórico do dia e quantas calorias comer para emagrecer, em faixas de déficit leve, moderado e agressivo.",
    chamada: "Você sabe quantas calorias comer por dia para emagrecer? Veja como calcular o seu número.",
    texto: [
      "Quanto comer por dia para emagrecer? A resposta não é uma dieta pronta de 1.200 calorias: depende do quanto o seu corpo gasta no dia.",
      "Na Calculadora de Déficit Calórico você coloca seus dados e sua rotina. Ela estima o seu gasto calórico diário e mostra quantas calorias comer em três faixas de déficit, para você escolher o ritmo que consegue manter. No exemplo do vídeo, uma TMB de 1.400 kcal com rotina levemente ativa (fator 1,375) dá um gasto de cerca de 1.920 kcal por dia: é a partir desse número que o déficit é calculado.",
      "O número é um ponto de partida. O que faz o resultado acontecer é constância: comer perto da meta na maior parte dos dias, treinar e ajustar conforme o corpo responde.",
    ],
    artigos: [
      { href: "/blog/deficit-calorico-como-calcular", nome: "Déficit calórico: como calcular" },
      { href: "/blog/como-calcular-tmb-tdee-calorias", nome: "Como calcular TMB e TDEE" },
      { href: "/blog/quanto-tempo-para-emagrecer", nome: "Quanto tempo para emagrecer" },
      { href: "/blog/abdominal-bicicleta", nome: "Abdominal bicicleta emagrece?" },
    ],
    ferramenta: { href: "/ferramentas/calculadora-deficit-calorico", nome: "Calculadora de déficit calórico" },
    publicadoEm: "2026-10-17",
  },
  {
    id: "es4IiOkVqsg",
    slug: "quanto-whey-tomar-por-dia",
    titulo: "Quanto whey tomar por dia? Calcule o seu em 3 passos",
    metaTitle: "Quanto Whey Tomar por Dia? Calcule o Seu (Vídeo)",
    descricao:
      "Como usar a Calculadora de Whey: coloque peso, objetivo e se treina; informe quanta proteína já come; digite a porção e a proteína do rótulo do seu whey. A conta mostra quantos gramas completam a sua meta.",
    chamada: "Um scoop por dia serve pra você? Em 46 segundos você vê como calcular quanto do seu whey completa a sua proteína.",
    texto: [
      "\"Um scoop por dia\" não serve para todo mundo. A quantidade de whey depende do seu peso, do seu objetivo, de quanta proteína você já come e do rótulo do seu produto.",
      "Na Calculadora de Whey são três passos: peso, objetivo e se você treina; quanta proteína você já come por dia; e a porção e a proteína do rótulo do seu whey. No exemplo do vídeo, 80 kg ganhando massa dá uma meta de 160 g; comendo 120 g, faltam 40 g, o que dá cerca de 52 g de um whey com 23 g de proteína em 30 g.",
      "Whey é complemento: a comida vem primeiro. Cada whey tem uma concentração diferente, por isso a conta muda de um produto para outro.",
    ],
    artigos: [
      { href: "/blog/whey-protein-como-tomar", nome: "Whey protein: como tomar" },
      { href: "/blog/quanto-de-proteina-consumir", nome: "Quanto de proteína consumir" },
      { href: "/blog/whey-concentrado-vs-isolado-vs-hidrolisado", nome: "Whey concentrado, isolado ou hidrolisado" },
    ],
    ferramenta: { href: "/ferramentas/calculadora-whey", nome: "Calculadora de Whey" },
    publicadoEm: "2026-10-15",
  },
  {
    id: "Mck7dwGz0as",
    slug: "o-aparelho-esta-ocupado",
    titulo: "O aparelho está ocupado? Descubra o que fazer no lugar em 3 passos",
    metaTitle: "O Aparelho Está Ocupado? O Que Fazer no Lugar (Vídeo)",
    descricao:
      "Como usar o Substituidor de Exercícios: digite o exercício que ia fazer, escolha o motivo da troca e marque o que você tem. A ferramenta mostra as opções mais parecidas e explica o que se mantém e o que muda.",
    chamada: "Chegou no aparelho e ele está ocupado? Em 45 segundos você vê como achar a troca mais parecida, com o que você tem.",
    texto: [
      "Chegou no aparelho e ele está ocupado, ou a sua academia nem tem? Em vez de pular o exercício ou trocar por qualquer outro, dá para achar o que mais se aproxima do que você ia fazer.",
      "No Substituidor de Exercícios são três passos: digite o exercício, escolha o motivo da troca (sem aparelho, treino em casa, desconforto, quer variar) e marque o que você tem, de halteres e elástico a só o peso do corpo.",
      "O resultado mostra primeiro as opções que mantêm o músculo e o movimento, e explica em cada uma o que continua igual e o que muda. A carga do exercício novo não é a mesma do anterior: comece mais leve e ajuste pelas repetições.",
    ],
    artigos: [
      { href: "/blog/como-fazer-hip-thrust", nome: "Como fazer hip thrust" },
      { href: "/blog/treino-de-gluteos-em-casa", nome: "Treino de glúteos em casa" },
      { href: "/blog/quando-trocar-o-treino", nome: "Quando trocar o treino" },
      { href: "/blog/supino-declinado", nome: "Supino declinado: como fazer" },
      { href: "/blog/triceps-coice", nome: "Tríceps coice com halter e na polia" },
    ],
    ferramenta: { href: "/ferramentas/substituidor-de-exercicios", nome: "Substituidor de Exercícios" },
    publicadoEm: "2026-10-14",
  },
  {
    id: "ul6Xi60zPeY",
    slug: "melhor-treino-para-quem-usa-mounjaro",
    titulo: "Usa Mounjaro e o peso está caindo? O melhor treino para não perder músculo",
    metaTitle: "Melhor Treino Para Quem Usa Mounjaro (Vídeo)",
    descricao:
      "O Mounjaro tira o apetite e cria um déficit forte. Sem o estímulo certo, o corpo perde gordura e músculo junto. Treino de força três vezes por semana, 10 a 16 séries por músculo e caminhada no lugar do HIIT pesado.",
    chamada: "Está usando Mounjaro e o peso está caindo? Em menos de 1 minuto: o treino para o músculo não ir embora junto com a gordura.",
    texto: [
      "Você está usando Mounjaro e o peso está caindo. Mas o que você está perdendo? O remédio tira o apetite e cria um déficit forte, e sem o estímulo certo o corpo queima gordura e músculo junto. Caminhada sozinha não segura músculo.",
      "O melhor treino para quem usa Mounjaro é o treino de força: três vezes por semana já faz o músculo entender que ele tem que ficar. Com menos comida você recupera menos, então nada de treino gigante: 10 a 16 séries por músculo na semana já resolve. Treine pesado de verdade, chegando na falha ou perto dela.",
      "Cardio? Caminhada de 30 a 45 minutos; HIIT pesado, não. Se bater enjoo, treine 2 a 3 horas depois de comer e pegue mais leve naquele dia. E não se compare com ninguém: o que funciona é um treino que você consegue manter. Uso de medicamento, sempre com acompanhamento médico.",
    ],
    artigos: [
      { href: "/blog/melhor-treino-para-quem-usa-mounjaro", nome: "Melhor treino para quem usa Mounjaro" },
      { href: "/blog/mounjaro-faz-perder-musculos", nome: "Mounjaro faz perder músculos?" },
      { href: "/blog/musculacao-durante-uso-de-mounjaro", nome: "Musculação durante o uso de Mounjaro" },
    ],
    publicadoEm: "2026-10-01",
  },
  {
    id: "9X968Kqa2-Y",
    slug: "a-balanca-mente",
    titulo: "A balança mente? Por que o peso sobe mesmo emagrecendo",
    metaTitle: "A Balança Mente? Por Que o Peso Sobe Mesmo Emagrecendo",
    descricao:
      "O peso muda todo dia: sal, sono ruim e treino pesado fazem o corpo segurar água. Com musculação você perde gordura e ganha músculo ao mesmo tempo. O que medir de verdade: cintura toda semana, foto a cada 15 dias e a roupa.",
    chamada: "Fez tudo certo e o peso subiu? Em 41 segundos você entende por que isso não é gordura e o que medir no lugar da balança.",
    texto: [
      "Você pode estar emagrecendo e a balança não mostrar. O peso muda todo dia: sal, sono ruim e treino pesado fazem o corpo segurar água e o número subir. Não é gordura, é água.",
      "E com musculação você perde gordura e ganha músculo ao mesmo tempo. A balança para, mas o corpo continua mudando.",
      "O que medir de verdade: a cintura, toda semana; uma foto, a cada 15 dias; e a roupa, que folga antes do número cair. A balança é só um dado. O seu placar é a constância.",
    ],
    artigos: [
      { href: "/blog/balanca-nao-muda-mas-o-corpo-muda", nome: "A balança não muda, mas o corpo muda" },
      { href: "/blog/retencao-de-liquido-como-desinchar", nome: "Retenção de líquido: como desinchar" },
      { href: "/blog/como-tirar-medidas-corporais", nome: "Como tirar medidas corporais" },
    ],
    ferramenta: { href: "/ferramentas/simulador-emagrecimento", nome: "Simulador de emagrecimento" },
    publicadoEm: "2026-09-30",
  },
  {
    id: "nEhysMtPPVw",
    slug: "engordei-2-kg-no-feriado",
    titulo: "Você não engordou 2 kg no feriado",
    metaTitle: "Engordei 2 kg no Feriado? Por Que Não É Gordura",
    descricao:
      "Voltou do feriado com 2 kg a mais na balança? Boa parte é água, glicogênio e comida no intestino, não gordura. Volte à rotina e dê alguns dias para o peso estabilizar.",
    chamada: "Voltou do feriado com 2 kg a mais? Antes de cortar comida ou se matar no cardio, assista isto.",
    texto: [
      "Você voltou do feriado, subiu na balança e apareceu 2 kg a mais? Calma: isso não significa necessariamente que você engordou 2 kg de gordura.",
      "Depois de alguns dias com mais comida, carboidrato, sal, bebida alcoólica e uma rotina diferente, o peso pode aumentar por retenção de líquido, maior armazenamento de glicogênio e até pelo próprio volume de comida no sistema digestivo. Para ganhar 2 kg de gordura em poucos dias, seria necessário um excedente calórico muito maior do que muita gente imagina.",
      "O maior erro depois do feriado é entrar em pânico, cortar comida demais ou tentar compensar tudo com horas de cardio. Volte para a sua alimentação normal, retome os treinos, mantenha a hidratação e dê alguns dias para o peso estabilizar.",
      "A balança mostra o seu peso. Ela não mostra, sozinha, quanto você ganhou de gordura. Acompanhe o processo por semanas, não pelo peso de uma única manhã.",
    ],
    artigos: [
      { href: "/blog/fim-de-semana-estraga-a-dieta", nome: "O fim de semana estraga a dieta?" },
      { href: "/blog/retencao-de-liquido-como-desinchar", nome: "Retenção de líquido: como desinchar" },
      { href: "/blog/balanca-nao-muda-mas-o-corpo-muda", nome: "A balança não muda, mas o corpo muda" },
    ],
    publicadoEm: "2026-09-07",
  },
  {
    id: "nrT-Fan_Nbg",
    slug: "efeito-sanfona",
    titulo: "Efeito sanfona: por que você volta a engordar",
    metaTitle: "Efeito Sanfona: Por Que Você Volta a Engordar",
    descricao:
      "Você não voltou a engordar por falta de força de vontade. Muitas vezes ensinaram você a perder peso, mas ninguém ensinou a manter o resultado.",
    chamada: "Emagreceu e engordou tudo de novo? O problema não é força de vontade. Veja o que ninguém te ensinou sobre manter.",
    texto: [
      "Você não voltou a engordar porque é fraco ou porque não tem força de vontade. Muitas vezes, o efeito sanfona acontece porque ensinaram você a perder peso, mas ninguém ensinou como manter o resultado depois do emagrecimento.",
      "Dietas extremamente restritivas, fome, abandono completo dos alimentos que você gosta e uma rotina de treinos impossível de sustentar podem até gerar resultados rápidos. O problema é que, quando essa fase termina, os hábitos antigos costumam voltar.",
      "Neste vídeo, o Montinho explica por que preservar a massa muscular, construir hábitos que cabem na sua vida e planejar a fase de manutenção reduzem as chances de recuperar o peso perdido. Ele também já viveu o efeito sanfona.",
      "O objetivo não deve ser só encontrar uma maneira rápida de emagrecer. Deve ser construir uma maneira possível de viver.",
    ],
    artigos: [{ href: "/blog/como-evitar-efeito-sanfona", nome: "Como evitar o efeito sanfona" }],
    ferramenta: { href: "/ferramentas/calculadora-de-proteina", nome: "Calculadora de proteína" },
    publicadoEm: "2026-08-02",
  },
  {
    id: "DiH1OzIR6Yk",
    slug: "proteja-seu-objetivo",
    titulo: "Proteja o seu objetivo: a brecha que te faz recomeçar",
    metaTitle: "Proteja o Seu Objetivo: a Brecha Que Te Faz Recomeçar",
    descricao:
      "Quem chegou lá protege o objetivo. Uma exceção vira duas, duas viram hábito, e você volta ao ponto de onde queria sair.",
    chamada: "\"É só hoje\", \"segunda eu volto\"... Descubra a brecha que faz você recomeçar do zero toda vez.",
    texto: [
      "Quando o assunto é melhorar o shape, existe uma verdade que muita gente não quer aceitar: quem faz o trabalho não tem como dar errado.",
      "Por experiência própria, e observando centenas de pessoas que chegaram lá, todas têm uma coisa em comum: elas protegem o objetivo delas. Não significa nunca sair, nunca comer algo diferente ou viver preso. Significa não abrir brechas o tempo todo.",
      "Porque uma exceção vira duas. Duas viram um hábito. E, quando você percebe, está de volta ao ponto de onde tanto queria sair. Foi o que aconteceu com o Montinho por muito tempo: \"é só hoje\", \"segunda eu volto\", \"essa semana foi puxada\".",
      "O shape não é construído pelos dias em que você está animado. É construído principalmente nos dias em que seria muito mais fácil desistir.",
    ],
    artigos: [
      { href: "/blog/fim-de-semana-estraga-a-dieta", nome: "O fim de semana estraga a dieta?" },
      { href: "/blog/como-nao-desistir-da-dieta", nome: "Como não desistir da dieta" },
    ],
  },
  {
    id: "GPuqJs_DRoY",
    slug: "sensacao-de-dever-feito",
    titulo: "O poder da disciplina: a sensação de dever feito",
    metaTitle: "O Poder da Disciplina: a Sensação de Dever Feito",
    descricao:
      "Esse é o poder da disciplina: a sensação de dever feito e a confiança de ter feito tudo o que só você poderia fazer.",
    chamada: "22 segundos sobre a sensação que nenhum atalho te dá: a de ter feito a sua parte.",
    texto: [
      "Esse é o poder da disciplina: aquela sensação de dever feito.",
      "É uma sensação de confiança, porque você fez tudo aquilo que só você poderia ter feito. Ninguém treina por você, ninguém come por você.",
    ],
    artigos: [
      { href: "/blog/como-continuar-emagrecendo-sem-perder-motivacao", nome: "Como continuar emagrecendo sem perder a motivação" },
    ],
    publicadoEm: "2026-07-17",
  },
  {
    id: "yndKE1GrnUQ",
    slug: "toda-transformacao-comeca-com-uma-decisao",
    titulo: "Toda transformação começa com uma decisão",
    metaTitle: "Toda Transformação Começa Com Uma Decisão",
    descricao:
      "Quem conseguiu emagrecer ou ganhar massa aprendeu a dizer não para o que afastava do objetivo. Não existe fórmula mágica: existe disciplina e constância.",
    chamada: "Não teve pílula mágica. Veja a decisão que toda pessoa que mudou o corpo precisou tomar.",
    texto: [
      "Toda transformação começa com uma decisão.",
      "Quem conseguiu emagrecer, ganhar massa muscular ou mudar de vida aprendeu a dizer não para aquilo que afastava do objetivo.",
      "Não existe fórmula mágica. Existe disciplina, constância e a capacidade de escolher o que realmente importa todos os dias. E você: quantos \"nãos\" já disse hoje para ficar mais perto do seu objetivo?",
    ],
    artigos: [{ href: "/blog/como-nao-desistir-da-dieta", nome: "Como não desistir da dieta" }],
  },
  {
    id: "RvapDDClRXY",
    slug: "melhor-exercicio-e-o-que-voce-mantem",
    titulo: "Qual o melhor exercício para ganhar músculo? A pergunta está errada",
    metaTitle: "Melhor Exercício Para Ganhar Músculo? A Pergunta Está Errada",
    descricao:
      "O melhor exercício no estudo não é necessariamente o melhor para você. Execução, objetivo, volume e segurança importam, mas aderência é o que mais importa.",
    chamada: "Procurando o melhor exercício para ganhar músculo? A resposta vai mudar a forma como você monta o seu treino.",
    texto: [
      "Qual o melhor exercício para ganhar músculo? Talvez essa seja uma das perguntas mais erradas da musculação. O melhor exercício no estudo não necessariamente é o melhor exercício para você.",
      "Estudo importa. Execução, objetivo, volume, segurança e intensidade também. Mas tem uma coisa que muita gente esquece: aderência é o que mais importa. Não adianta um treino teoricamente perfeito se você odeia fazer aquele treino.",
      "Treino não é feito para um estudo científico. É feito para uma pessoa com rotina, preferências, limitações e tempo disponível. A pergunta certa é: qual o melhor exercício para essa pessoa, nesse momento, para esse objetivo? Prescrever treino é tomar decisões.",
    ],
    artigos: [{ href: "/blog/melhor-exercicio-para-ganhar-musculo", nome: "Melhor exercício para ganhar músculo" }],
    ferramenta: { href: "/ferramentas/calculadora-volume-treino", nome: "Calculadora de volume de treino" },
  },
  {
    id: "Dg8Sbv6_V8w",
    slug: "aprenda-a-recomecar-rapido",
    titulo: "O maior conselho para emagrecer: aprenda a recomeçar rápido",
    metaTitle: "O Maior Conselho Para Emagrecer: Recomece Rápido",
    descricao:
      "Perdeu um treino? Volta no próximo. O que mais atrapalha o emagrecimento não é errar uma vez, é transformar um erro pequeno em semanas longe do objetivo.",
    chamada: "Errou na dieta ou faltou no treino? Este é o conselho que mais separa quem emagrece de quem desiste.",
    texto: [
      "O maior conselho para quem quer emagrecer é simples: aprenda a recomeçar rápido.",
      "Perdeu um treino? Volta no próximo. Saiu da dieta em uma refeição? Volta na próxima. Comeu demais no fim de semana? Continua. Ficou alguns dias sem treinar? Recomeça.",
      "O que mais atrapalha o emagrecimento não é errar uma vez. É transformar um erro pequeno em vários dias ou semanas longe do objetivo. Você não precisa fazer tudo perfeito para mudar o seu corpo: precisa aprender a voltar para o caminho cada vez mais rápido.",
      "Consistência não é nunca errar. É não desistir quando errar.",
    ],
    artigos: [
      { href: "/blog/fim-de-semana-estraga-a-dieta", nome: "O fim de semana estraga a dieta?" },
      { href: "/blog/como-nao-desistir-da-dieta", nome: "Como não desistir da dieta" },
    ],
    ferramenta: { href: "/ferramentas/simulador-emagrecimento", nome: "Simulador de emagrecimento" },
    publicadoEm: "2026-09-25",
  },
  {
    id: "xb1sP6z01-s",
    slug: "nao-sentiu-o-musculo",
    titulo: "Não sentiu o músculo? Pump não é sinônimo de hipertrofia",
    metaTitle: "Não Sentiu o Músculo? Pump Não É Hipertrofia",
    descricao:
      "Não sentir o músculo não significa que você treinou errado. Execução, esforço, proximidade da falha e progressão importam mais do que sentir queimar.",
    chamada: "Terminou o treino sem sentir o músculo e achou que foi perdido? Assista antes de mudar tudo.",
    texto: [
      "Não sentiu o músculo durante o exercício? Isso não significa automaticamente que você treinou errado.",
      "Pump não é sinônimo de hipertrofia. Sentir queimar não significa crescer mais. Conexão mente-músculo pode ajudar, mas não é a única medida de um bom treino.",
      "Execução, esforço, proximidade da falha e progressão ao longo do tempo importam muito mais. Músculo não cresce porque você sentiu. Músculo cresce porque você deu estímulo.",
    ],
    artigos: [{ href: "/blog/conexao-mente-musculo", nome: "Conexão mente-músculo" }, { href: "/blog/rosca-21", nome: "Rosca 21: como fazer" }],
    ferramenta: { href: "/ferramentas/calculadora-volume-treino", nome: "Calculadora de volume de treino" },
  },
  {
    id: "0uzpCxIJkBg",
    slug: "caneta-emagrecedora-perda-de-musculo",
    titulo: "Caneta emagrecedora: um a cada três quilos pode não ser gordura",
    metaTitle: "Caneta Emagrecedora: Como Não Perder Músculo Junto",
    descricao:
      "Sem treino de força, parte relevante do peso perdido com as canetas vem de massa magra. Não é para parar o remédio: é para não entregar o músculo junto.",
    chamada: "Está usando caneta para emagrecer? Veja por que um a cada três quilos perdidos pode ser músculo, e como evitar.",
    texto: [
      "Um a cada três quilos que você perde na caneta pode não ser gordura. Nos estudos dessa classe de medicamento, sem treino de força, 30 a 40% do peso perdido vem de massa magra. Na semaglutida, perto de 39%.",
      "Músculo é o motor que gasta energia 24 horas por dia. Perder músculo é o que facilita o peso voltar depois.",
      "Não é para parar o remédio: isso é com o seu médico. É para não entregar o músculo junto: musculação 3 a 4 vezes por semana e 1,6 a 2 g de proteína por quilo. Perda muscular na caneta não é inevitável. É evitável.",
    ],
    artigos: [
      { href: "/blog/mounjaro-faz-perder-musculos", nome: "Mounjaro faz perder músculos?" },
      { href: "/blog/ozempic-faz-perder-musculo", nome: "Ozempic faz perder músculo?" },
      { href: "/blog/ozempic-e-treino", nome: "Ozempic e treino" },
    ],
    ferramenta: { href: "/ferramentas/calculadora-de-proteina", nome: "Calculadora de proteína" },
    publicadoEm: "2026-09-08",
  },
  {
    id: "yqPAYRVTe0E",
    slug: "pare-de-copiar-treino-de-influencer",
    titulo: "Pare de copiar o treino do influencer",
    metaTitle: "Pare de Copiar o Treino do Influencer",
    descricao:
      "Não existe segredo nem um único caminho. O treino perfeito é aquele que você consegue seguir por mais tempo e que cabe na sua rotina.",
    chamada: "Copiando o treino do influencer e não vendo resultado? Em menos de um minuto você entende o porquê.",
    texto: [
      "Parem de tentar copiar o treino da blogueirinha ou do influencer que você gosta. Não existe segredo, não existe apenas um caminho.",
      "O treino perfeito é aquele que você consegue seguir por mais tempo. É aquele que se encaixa na sua rotina e nas suas individualidades.",
      "Seguindo o plano com consistência, é impossível dar errado.",
    ],
    artigos: [{ href: "/blog/melhor-exercicio-para-ganhar-musculo", nome: "Melhor exercício para ganhar músculo" }],
    ferramenta: { href: "/treino-para-minha-rotina", nome: "Treino para a minha rotina" },
    publicadoEm: "2026-08-19",
  },
  {
    id: "izMrrSoJGBw",
    slug: "raiva-e-sangue-no-olho",
    titulo: "O que todo mundo que evoluiu no shape tem em comum",
    metaTitle: "O Que Todo Mundo Que Evoluiu no Shape Tem em Comum",
    descricao:
      "Um dia você vai errar. Sem raiva e sangue no olho para continuar, você desiste como sempre fez. Quem faz o trabalho não tem como dar errado.",
    chamada: "Você vai errar, isso é certo. O que decide se você chega lá é o que faz no dia seguinte.",
    texto: [
      "Existe uma característica em comum em todas as pessoas que conseguiram evoluir no shape, emagrecer e ganhar massa muscular.",
      "Um dia, com certeza, você vai errar. Se você não tiver raiva e sangue no olho para continuar, vai desistir como sempre fez.",
      "E uma coisa é certa: quem fez o trabalho não tem como dar errado. É só fazer.",
    ],
    artigos: [
      { href: "/blog/como-continuar-emagrecendo-sem-perder-motivacao", nome: "Como continuar emagrecendo sem perder a motivação" },
    ],
    publicadoEm: "2026-08-13",
  },
  {
    id: "XCSizVFG3d0",
    slug: "caminho-da-dieta-em-4-passos",
    titulo: "Como montar sua dieta para emagrecer em 4 passos",
    metaTitle: "Como Montar Sua Dieta para Emagrecer em 4 Passos (Vídeo)",
    descricao:
      "O Caminho da Dieta do Montinho em 4 passos gratuitos e sem cadastro: quanto você gasta por dia, quantas calorias comer para emagrecer, como dividir em proteína, carboidrato e gordura, e o cardápio com porções caseiras e lista de compras.",
    chamada: "Não falta informação sobre dieta. Falta a ordem: gasto, meta, macros e cardápio, em 1 minuto e meio.",
    texto: [
      "Um vídeo diz uma coisa, outro diz o contrário, e você continua sem saber quanto comer. O que muda o jogo não é mais informação, é a ordem das peças. O Caminho da Dieta são quatro ferramentas gratuitas, sem cadastro, em sequência, e o número que sai de um passo já entra sozinho no próximo.",
      "Passo um: quanto você gasta por dia. Peso, altura, idade e o quanto você se mexe na semana dão a sua TMB e o seu gasto diário. Passo dois: quanto comer para emagrecer, com os seus dados já preenchidos e três faixas de déficit, de 10%, 15 a 20% e 25%. Passo três: como dividir essas calorias em proteína, carboidrato e gordura, em gramas. Passo quatro: o cardápio, montado com os alimentos que você já come, com porções de casa, trocas e a lista de compras da semana.",
      "E não se compare com ninguém: cada um tem a sua genética, a sua rotina e a sua história. Os números das ferramentas são estimativas e um ponto de partida; o que importa é achar um jeito de comer que dê para seguir pelo resto da vida. As telas do vídeo usam números de exemplo.",
    ],
    artigos: [
      { href: "/comece/dieta", nome: "O Caminho da Dieta, passo a passo" },
      { href: "/blog/deficit-calorico-como-calcular", nome: "Déficit calórico: como calcular" },
      { href: "/blog/cardapio-semanal-emagrecer-com-musculo", nome: "Cardápio semanal para emagrecer sem perder músculo" },
    ],
    ferramenta: { href: "/ferramentas/calculadora-tmb-tdee", nome: "Começar pelo passo 1: Calculadora de TMB e TDEE" },
    publicadoEm: "2026-10-22",
  },
  {
    id: "BoXag2fY0u0",
    slug: "caminho-do-treino-em-5-passos",
    titulo: "Como montar seu treino de musculação em 5 passos",
    metaTitle: "Como Montar Seu Treino de Musculação em 5 Passos (Vídeo)",
    descricao:
      "O Caminho do Treino do Montinho em 5 passos gratuitos e sem cadastro: o diagnóstico do seu perfil, a divisão que cabe na sua semana, o volume por músculo, a carga certa na barra e a revisão da sua execução em vídeo.",
    chamada: "Não falta informação sobre treino. Falta a ordem: diagnóstico, rotina, volume, carga e execução, em menos de 2 minutos.",
    texto: [
      "Um vídeo diz uma coisa, outro diz o contrário, e você continua sem saber como treinar. O que muda não é mais informação, é a ordem das peças. O Caminho do Treino são cinco passos gratuitos, sem cadastro, em sequência.",
      "Passo um: o diagnóstico, nove perguntas sobre a sua rotina e o seu objetivo que mostram o seu perfil de treino. Passo dois: a divisão que cabe na sua semana, pelos dias e pelo tempo que você realmente tem, seja Full Body, Upper/Lower ou ABC. Passo três: o volume, quantas séries cada músculo recebe na semana. Passo quatro: a carga, com o 1RM estimado a partir do peso e das repetições que você já faz, as porcentagens e as anilhas de cada lado da barra. Passo cinco: a execução, uma série gravada e enviada pelo WhatsApp, que o Montinho assiste pessoalmente e devolve com os principais pontos.",
      "E não se compare com ninguém: cada um tem a sua genética, a sua rotina e a sua história. As ferramentas dão uma orientação inicial; o que importa é achar um jeito de treinar que dê para seguir pelo resto da vida. As telas do vídeo usam números de exemplo.",
    ],
    artigos: [
      { href: "/comece/treino", nome: "O Caminho do Treino, passo a passo" },
      { href: "/blog/melhor-treino-para-iniciantes-academia", nome: "Melhor treino para iniciantes na academia" },
      { href: "/blog/quantas-series-para-hipertrofia", nome: "Quantas séries para hipertrofia" },
    ],
    ferramenta: { href: "/diagnostico", nome: "Começar pelo passo 1: Diagnóstico Montinho" },
    publicadoEm: "2026-10-22",
  },
  {
    /* Short da mobilidade de inferiores (link enviado pelo Montinho em 29/10/2026). */
    id: "ILCXLmG2ucQ",
    slug: "mobilidade-de-inferiores",
    titulo: "Mobilidade de inferiores: quadril, lombar e joelho soltos em casa",
    metaTitle: "Mobilidade de Inferiores: Quadril, Lombar e Joelho (Vídeo)",
    descricao:
      "Protocolo de mobilidade de inferiores para fazer junto, em casa ou na academia: rolo, glúteo em 4, posterior, 90/90, pombo, tornozelo, flexor do quadril, prancha, cachorro olhando para baixo e cócoras.",
    chamada: "Quadril, lombar ou joelho travados? Um protocolo para fazer junto, com tapete, rolo e uma parede.",
    texto: [
      "Quadril, lombar ou joelho travados? Antes de começar, dê uma nota de 0 a 10 para o seu desconforto e guarde esse número. Você vai precisar de um tapete, um rolo e uma parede ou apoio.",
      "O protocolo vai em blocos. Soltar: rolo de liberação, 40 segundos cada lado. Alongar: glúteo em 4 deitado, posterior deitado e posterior sentado. Quadril: 90/90 com troca, 90/90 com inclinação e pombo. Ajoelhado: mobilidade de tornozelo e alongamento do quadríceps e do flexor do quadril. Firmar: prancha isométrica. Finalizar: cachorro olhando para baixo e cócoras.",
      "Desconforto leve é normal; dor aguda, choque ou formigamento, pare. Respire devagar, sem prender o ar. No fim, dê a nota de novo e compare com a do começo. Dor forte, que piora ou não passa, é caso para médico ou fisioterapeuta.",
      "E não se compare com ninguém: parte da amplitude é anatomia, e cada um tem a sua. O que conta é fazer com constância e ver a sua própria nota mudar.",
    ],
    artigos: [
      { href: "/blog/mobilidade-de-quadril", nome: "Mobilidade de quadril: como testar e o que melhora" },
      { href: "/blog/mobilidade-de-tornozelo", nome: "Mobilidade de tornozelo" },
      { href: "/blog/alongamento-antes-ou-depois-do-treino", nome: "Alongamento antes ou depois do treino?" },
      { href: "/blog/levantamento-terra-sumo", nome: "Levantamento terra sumô" },
    ],
    ferramenta: { href: "/ferramentas/teste-mobilidade", nome: "Teste de Mobilidade: descubra qual região pede trabalho" },
  },
];

const porId = new Map(VIDEOS_CANAL.map((v) => [v.id, v]));

export function videoPorSlug(slug: string): VideoCanal | undefined {
  return VIDEOS_CANAL.find((v) => v.slug === slug);
}

/** Ids de YouTube embutidos num HTML, na ordem em que aparecem, sem repetir. */
export function videosEmbutidos(html: string): string[] {
  const ids = [...html.matchAll(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})/g)].map((m) => m[1]);
  return [...new Set(ids)];
}

/** VideoObject de um vídeo, ou null se a data ainda não foi conferida. */
export function videoSchema(v: VideoCanal, siteUrl: string) {
  if (!v.publicadoEm) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.titulo,
    description: v.descricao,
    thumbnailUrl: v.capa ? [`${siteUrl}${v.capa.horizontal}`, `${siteUrl}${v.capa.vertical}`] : [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
    uploadDate: v.publicadoEm,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/shorts/${v.id}`,
    author: { "@type": "Person", name: "Montinho", url: `${siteUrl}/minha-historia` },
  };
}

/**
 * VideoObject para cada vídeo registrado, com data, que aparece no HTML.
 * Vídeo de terceiros ou sem data conferida fica de fora.
 */
export function videoSchemas(html: string, siteUrl: string) {
  return videosEmbutidos(html)
    .map((id) => porId.get(id))
    .filter((v): v is VideoCanal => Boolean(v))
    .map((v) => videoSchema(v, siteUrl))
    .filter((s): s is NonNullable<typeof s> => s !== null);
}
