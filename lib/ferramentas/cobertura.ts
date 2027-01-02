/**
 * A regra de cobertura: todo artigo novo passa por uma decisão de ferramenta.
 *
 * O problema que isto resolve apareceu na prática. Sete artigos foram
 * publicados em dois dias e nenhum recebeu ferramenta — não porque alguém
 * decidiu que não cabia, mas porque ninguém lembrou de perguntar. E o mesmo
 * já tinha acontecido antes com o artigo mais linkado do site inteiro, que
 * ficou anos sem nada.
 *
 * A regra NÃO é "todo artigo precisa de ferramenta". Seria falsa: existe
 * artigo cuja pergunta não termina em conta nenhuma, e enfiar calculadora
 * nele piora a leitura e dilui a ferramenta. A regra é que a decisão precisa
 * ser EXPLÍCITA — ou o artigo está num registro de ferramenta, ou está
 * listado aqui com o motivo de não estar.
 *
 * Vale a partir de DATA_DA_REGRA. O acervo anterior é grande demais para
 * classificar de uma vez, e forçar isso agora transformaria a regra numa
 * dívida impagável que o teste reprovaria para sempre. O passado entra aos
 * poucos, quando alguém mexer no artigo.
 *
 * Como cumprir, ao publicar um artigo novo:
 *
 *   1. Pergunte: o leitor termina este texto com uma conta na cabeça?
 *   2. Se sim, registre no registro da ferramenta que responde essa conta.
 *      Cuidado com os tetos — vários registros são limitados a oito por um
 *      teste de seletividade, e nesses casos existe a variante de LINK.
 *   3. Se não, acrescente o slug aqui embaixo com uma frase dizendo por quê.
 *
 * O teste de cobertura reprova qualquer artigo novo que não esteja nem num
 * lugar nem no outro.
 */

/** A regra só vale para artigos publicados a partir desta data. */
export const DATA_DA_REGRA = "2026-08-29";

/**
 * Artigos que ficam sem ferramenta por decisão, com o motivo.
 *
 * O motivo não é burocracia: é o que impede a lista de virar depósito de
 * "não deu tempo". Se você não consegue escrever a frase, provavelmente o
 * artigo cabe numa ferramenta.
 */
export const ARTIGOS_SEM_FERRAMENTA: Record<string, string> = {
  "sao-silvestre-2026-horario-onde-assistir": "Horário, transmissão e premiação da prova: o leitor quer um fato, não uma conta. O registro do Previsor está no teto de oito, então o texto leva um link para ele.",
  "cansaco-depois-do-treino": "Triagem de cansaço pós-treino: o leitor sai sabendo o que é normal, o que ajustar e quando procurar um médico, sem número a calcular.",
  "treinar-de-ressaca": "Decisão de treinar ou descansar no dia seguinte à bebida: o leitor sai com um critério por sintoma, não com um número a calcular.",
  "metas-de-treino-para-2027": "Guia de como escrever a meta de treino do ano: frequência, plano mínimo e o que acompanhar; os prazos de resultado já são linkados para os simuladores.",
  // Fim de ano 2026 (08/12/2026).
  "academia-abre-no-natal-e-ano-novo-2026": "Guia de horário de academia no Natal e no Ano Novo: o leitor sai sabendo se a unidade abre e em que horário, sem conta a fazer.",
  "presente-de-natal-para-quem-treina": "Lista de ideias de presente para quem treina: a dúvida é o que comprar, não um número; não há conta a fazer no fim do texto.",
  // Rosca 21 e tríceps coice (08/12/2026).
  "rosca-21": "Técnica de série com carga leve: o leitor sai sabendo o 7+7+7 e quanta carga usar em relação à rosca comum, sem conta a fazer.",
  "triceps-coice": "Exercício de isolamento com carga leve: o leitor sai sabendo a execução com halter e na polia e o que combina com ele, sem nenhuma conta a fazer.",
  // Tríceps no banco e abdominal bicicleta (08/12/2026).
  "triceps-no-banco": "Exercício com o peso do corpo: o leitor sai sabendo a execução, como facilitar ou dificultar e o que substitui, sem conta de carga.",
  "abdominal-bicicleta": "Exercício com o peso do corpo: o leitor sai sabendo a execução e as versões; a dúvida de emagrecer é respondida no texto, sem número a calcular.",
  // Prancha lateral (08/12/2026).
  "prancha-lateral": "Isometria com o peso do corpo: o leitor sai sabendo a posição, a variação e quanto tempo segurar, sem conta de carga nem de calorias.",
  // Guia de nomes de aparelhos (16/11/2026).
  "aparelhos-de-academia-nomes": "Guia de nomes: o leitor sai sabendo como se chama cada aparelho e o músculo que ele trabalha, sem conta na cabeça; cada aparelho aponta para o artigo de execução do site.",
  // Dúvidas de formato de acompanhamento e de quem treina sozinho (15/11/2026).
  "consultoria-online-ou-personal-presencial": "Escolha entre dois formatos de acompanhamento: o leitor sai sabendo qual combina com a rotina dele, sem conta na cabeça; valores vão por link para o artigo de quanto custa.",
  "avaliacao-fisica-consultoria-online": "Explica como medir em casa (fotos, fita, peso médio); a única conta possível, cintura sobre altura, vai por link no texto para a calculadora de relação cintura-altura.",
  "personal-online-smart-fit": "Como funciona a consultoria para quem treina em academia de rede: o leitor sai com o que avaliar, sem conta; o substituidor de exercícios vai por link no texto.",
  "treinar-sozinho-na-academia-da-resultado": "O leitor sai com os sinais de que travou e o que conferir; as contas (séries por semana, progressão) estão nos artigos linkados no texto.",
  "doces-fit": "Receitas de doce fit: o leitor sai com a receita, não com uma conta; o Mata a Vontade (receita pela vontade do momento), o Beliscômetro e a Calculadora de Whey vão por link no texto.",
  // Guias de Hyrox de 23/10/2026 (lib/hyrox-guias.ts). Treino e estações vão
  // com a Calculadora de Tempo; Hyrox x CrossFit, com a de calorias.
  "tenis-para-hyrox": "Escolha de tênis e roupa para a prova: o leitor sai sabendo o que testar no treino, sem conta na cabeça; as calculadoras de Hyrox vão por link no texto.",
  "hyrox-pft": "Explica o teste físico dos Training Clubs e a tabela de tempo por categoria; o leitor sai com o formato do teste, e a conta da prova inteira vai por link para a Calculadora de Tempo.",
  "alimentacao-para-hyrox": "O que comer antes, durante e depois da prova: as quantidades por quilo vêm numa tabela no texto, e a Calculadora de Cafeína, a de Creatina e a de Calorias no Hyrox vão por link.",
  "hyrox-brasil-2026": "Calendário de provas: o leitor sai com data, local e como se inscrever, sem conta na cabeça; a preparação vai por link para a planilha de treino.",
  "quanto-custa-um-personal-trainer": "A conta do mês (valor da sessão × treinos × 4,3) cabe numa tabela no texto; nenhuma ferramenta do site calcula preço de serviço.",
  "diferenca-entre-instrutor-de-academia-e-personal-trainer": "Comparação de funções e formação: o leitor sai sabendo quem é quem, sem conta na cabeça.",
  // Resultado do UFC Vegas 122: o registro da calculadora de artes marciais
  // está no teto de 8, e a calculadora já vai no artigo do card.
  "bluefit-tambore": "Guia de unidade (endereço, horário, convênio): o leitor sai sabendo se a academia serve para ele, sem conta na cabeça.",
  "academia-de-condominio-quais-aparelhos-comprar": "Decisão de compra para síndico e comissão (ordem dos aparelhos, espaço, manutenção, regras): nenhuma ferramenta do site faz essa escolha.",
  // Grupo "engorda?" (cuscuz, banana, amendoim, abacate) saiu daqui em
  // 10/11/2026: ganhou o cartão de link da déficit (ARTIGOS_COM_LINK_DEFICIT).
  "treino-tabata": "Treino pronto com tempo fixo (20 s de esforço, 10 s de pausa, 8 rodadas): o leitor sai com o protocolo, não com uma conta; o gasto de 4 minutos não tem número confiável, e quem quer emagrecer vai à calculadora de déficit pelo link.",
  "treino-de-abdomen-rapido": "Treino pronto para fazer: o leitor sai com o circuito, não com uma conta; quem quer emagrecer a barriga é levado à calculadora de déficit pelo texto.",
  "brasileiros-ufc-vegas-123": "Hub de quem luta e contra quem: o leitor sai com nomes e horários, sem conta na cabeça; a calculadora de jiu-jitsu fica no artigo do evento.",
  "brasileiros-ufc-arabia-saudita": "Hub de quem luta e contra quem: o leitor sai com nomes e horários, sem conta na cabeça; a calculadora de boxe fica no artigo do evento.",
  "como-treinar-no-gta-6": "Mecânica de treino do jogo comparada com a vida real; o leitor sai sabendo como funciona, sem conta na cabeça. Linka a Calculadora de Proteína no texto.",
  "brasileiros-ufc-335": "Hub de quem luta e contra quem: o leitor sai com nomes e horários, sem conta na cabeça; a calculadora de boxe fica no artigo do evento.",
  "resultado-ufc-335": "Página de resultado: o leitor sai sabendo quem venceu, sem conta na cabeça; o registro de artes marciais está no teto de oito.",
  "resultado-ufc-arabia-saudita-2026": "Página de resultado: o leitor sai sabendo quem venceu, sem conta na cabeça; o registro de artes marciais está no teto de oito e a calculadora de boxe fica no artigo do evento.",
  "brasileiros-ufc-vegas-124": "Hub de quem luta e contra quem: o leitor sai com nomes e horários, sem conta na cabeça; a calculadora fica no artigo do evento.",
  "brasileiros-ufc-334": "Hub de quem luta e contra quem: o leitor sai com nomes e horários, sem conta na cabeça; a calculadora fica no artigo do evento.",
  "resultado-ufc-334": "Notícia de resultado: o leitor sai com quem ganhou, sem conta na cabeça; a calculadora fica no artigo do evento.",
  "resultado-ufc-vegas-122": "Página de resultado: o leitor sai sabendo quem ganhou, sem conta na cabeça; a calculadora de luta fica no artigo do card.",
  "resultado-ufc-vegas-123": "Página de resultado: o leitor sai sabendo quem ganhou, sem conta na cabeça; a calculadora de luta fica no artigo do card.",
  // Grupo "dor no treino" (lib/dor-no-treino.ts, 04/11/2026), das perguntas de execução e dor do app.
  "anti-inflamatorio-atrapalha-hipertrofia": "Explica o efeito do remédio no ganho de músculo: o leitor sai com uma decisão (não usar remédio como rotina do treino), não com uma conta; nenhuma ferramenta do site trata de remédio.",
  "treinar-com-dor": "Ajuda a separar dor muscular, dor na articulação e sinal de alerta: o leitor sai com uma decisão de treino, não com uma conta; o Substituidor de Exercícios vai por link no texto.",
  "o-que-comer-a-noite-para-nao-engordar": "O leitor sai com uma escolha de janta e de lanche, não com uma conta; o Beliscômetro e o Monte seu Cardápio ficam linkados no texto.",
  // Cluster miostatina (lib/miostatina.ts): remédio experimental. O registro da
  // calculadora GLP-1 está no teto de 8; a ferramenta entra como link no texto.
  trevogrumabe: "Notícia de remédio experimental: o leitor sai sabendo o status do estudo, e a conta de massa magra vai por link no texto.",
  "miostatina-o-que-e": "Explica o que é a miostatina e desmente suplemento inibidor; o leitor não termina o texto com nenhuma conta na cabeça.",
  "bimagrumabe-trevogrumabe-apitegromabe": "Compara três remédios experimentais e o status de cada um; a calculadora de massa magra entra só como link no texto.",
  // Cluster Mr. Olympia 2026 (lib/olympia-2026.ts): cobertura de evento. A pessoa
  // chega com "quem ganhou / que horas / quanto pesa" e sai com um fato, não com
  // uma conta. O único link de ferramenta que cabe (Potencial Natural, no
  // artigo de peso e altura) já está no texto, como contexto, não como decisão.






  "personal-trainer-a-domicilio-santana-de-parnaiba":
    "Página de serviço regional. A decisão do leitor é contratar ou não; o que ele precisa é saber como funciona e o que verificar, não um número.",

  "personal-trainer-para-emagrecer-alphaville":
    "Página de serviço. A conta que o leitor poderia querer (déficit, gasto) já mora nos artigos linkados que carregam as calculadoras; aqui a decisão é contratar, e embutir calculadora numa página comercial dilui as duas coisas.",

  "academia-24-horas-santana-de-parnaiba":
    "Guia de onde treinar fora de hora numa cidade específica. O leitor sai com um endereço e uma pergunta para a recepção, não com uma conta.",

  "personal-trainer-feminino-santana-de-parnaiba":
    "Página de serviço regional para mulheres. A decisão é contratar ou não; a conta que poderia caber (proteína, volume) já mora nos artigos de hipertrofia feminina linkados.",

  "quanto-custa-personal-trainer-aldeia-da-serra":
    "O leitor termina querendo uma proposta, não uma conta: o valor depende de local, frequência e deslocamento, e o site não publica tabela. Nenhuma calculadora responde isso — a resposta é a conversa no WhatsApp.",

  "personal-trainer-a-domicilio-aldeia-da-serra":
    "Página de serviço regional. A decisão do leitor é contratar ou não, e o que ele precisa é saber como funciona e o que verificar, não um número.",

  "condominios-aldeia-da-serra":
    "Guia de bairro: o leitor sai sabendo de que lado da divisa fica cada residencial, sem conta na cabeça. Nenhuma ferramenta do site responde isso.",

  "academias-em-aldeia-da-serra":
    "Guia de onde treinar numa região específica. O leitor termina com um endereço e um trajeto na cabeça, não com uma conta — e a ferramenta de academias só cobre Alphaville, onde a Aldeia não entra.",

  "melhores-academias-aldeia-da-serra":
    "Ranking por situação de uma região sem cobertura na base de academias. A decisão do leitor é qual unidade visitar, e nenhuma calculadora do site responde isso.",

  "forca-de-pegada-e-antebraco":
    "A pergunta do leitor é o que fazer com a mão que solta a barra, e a resposta é um exercício, não um número. Nenhuma das ferramentas do site calcula pegada — colocar a de volume aqui seria empurrar a ferramenta disponível em vez da certa.",

  "acessorios-de-treino-valem-a-pena":
    "O artigo responde uma decisão de compra, não uma conta. Quem termina de ler quer saber se compra o cinto — e nenhuma calculadora responde isso.",

  "primeira-sessao-com-personal-trainer":
    "O leitor termina sem conta na cabeça: ele quer saber se pode marcar sem medo. A pergunta que sobra é para o WhatsApp, e o artigo já leva lá. Ferramenta aqui seria desvio no fundo do funil.",

  "personal-trainer-ou-aula-coletiva":
    "Decisão de formato, não de número. Quem termina de ler quer saber qual dos dois marca, e a resposta depende de lesão, objetivo e rotina — coisas que a conversa inicial resolve e nenhuma calculadora resolve.",

  "por-quanto-tempo-tomar-mounjaro":
    "A pergunta que sobra é 'já posso parar?', e a resposta são três condições — peso estável, treino de força há dois meses, comida que se sustenta — nenhuma delas um número que se calcule. Quem quiser a conta de proteína encontra a calculadora no artigo irmão, sobre parar de tomar; repeti-la aqui responderia uma pergunta que este leitor ainda não fez.",
  "resultado-mr-olympia-brasil-2026":
    "Página de resultado de evento: a pessoa chega com 'quem ganhou' e sai com um fato. Mesma decisão do cluster Mr. Olympia 2026.",
  "arnold-classic-ohio-2027": "Guia de evento de fisiculturismo (data, horário, atletas, premiação): o leitor não sai com conta na cabeça.",
  "resultado-arnold-classic-ohio-2027": "Página de resultado: o leitor sai sabendo quem venceu cada categoria, sem conta.",
  "resultado-ufc-dallas-2027": "Página de resultado: o leitor sai sabendo quem venceu, sem conta na cabeça; a calculadora de boxe fica no guia do evento.",
  "resultado-meia-maratona-de-sao-paulo-2027":
    "Página de resultado de evento: a busca é 'quem ganhou' e o tempo individual sai na cronometragem. A tabela de pace e a calculadora ficam no guia da prova.",
  "resultado-maratona-de-curitiba-2026":
    "Página de resultado de evento: a busca é 'quem ganhou' e o tempo individual sai na cronometragem. A tabela de pace fica no guia da prova.",
  "resultado-maratona-de-brasilia-2026":
    "Página de resultado de evento: a busca é 'quem ganhou' e o tempo individual sai na cronometragem. A tabela de pace fica no guia da prova.",
  "smartwatch-para-treino":
    "Guia de compra: o leitor sai decidindo quais recursos precisa, não com uma conta. A calculadora de corrida entra como link para quem corre.",
  "fone-para-treinar":
    "Guia de compra: o leitor sai decidindo o tipo de fone, não com uma conta. A calculadora de corrida entra como link para quem corre.",
  "cozinha-para-dieta-o-que-comprar":
    "Guia de compra de utensílios: a decisão é o que comprar primeiro. O Monte seu Cardápio entra como link para quem quer planejar a semana.",
  "acessorios-de-academia-strap-cinturao-luva":
    "Guia de uso de acessórios: a decisão é quando usar cada um, observação de treino, não cálculo.",
  "pasta-de-amendoim-como-escolher":
    "Guia de compra e de rótulo: as calorias por colher já vêm calculadas no texto; o Mata a Vontade entra como link.",
  "multivitaminico-vale-a-pena":
    "Decisão de saúde, não de conta: o caminho é exame e médico. Nenhuma ferramenta do site responde se a pessoa tem deficiência.",
  "garrafa-para-treinar-como-escolher":
    "Guia de compra de acessório: a decisão é o tipo e o tamanho da garrafa, sem número a calcular.",
};

export const SLUGS_SEM_FERRAMENTA = Object.keys(ARTIGOS_SEM_FERRAMENTA);
