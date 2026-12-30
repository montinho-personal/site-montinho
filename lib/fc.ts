/**
 * Calculadora de Zonas de Frequência Cardíaca — dados e regras.
 *
 * Tudo que é FATO mora aqui, fora do componente: a fórmula da FC máxima com
 * a fonte, as cinco zonas com o que cada uma serve, os limites do campo e o
 * registro de quais artigos exibem a calculadora. O componente só apresenta.
 *
 * POR QUE TANAKA E NÃO "220 − IDADE"
 *
 * A fórmula 220 − idade não saiu de um estudo próprio: apareceu numa revisão
 * dos anos 1970, sem análise estatística, e virou regra por repetição. Tanaka, Monahan e Seals (2001) fizeram uma
 * meta-análise com 351 estudos e mediram 514 pessoas saudáveis; a reta que
 * saiu foi 208 − 0,7 × idade. Nos extremos a diferença importa: aos 60 anos
 * a fórmula antiga dá 160 e a de Tanaka dá 166, e são 6 batimentos que
 * mudam de zona.
 *
 * O QUE A CALCULADORA NÃO SABE
 *
 * A FC máxima real fica a até ~10 bpm da estimada em cerca de dois terços
 * das pessoas (é um erro-padrão, não um limite). Quem toma betabloqueador tem FC máxima mais baixa do
 * que qualquer conta prevê. Por isso a página diz "estimada", mostra o
 * desvio, e oferece a régua da fala como conferência — ela não depende de
 * número nenhum.
 */

export const FONTE_TANAKA = {
  rotulo: "Tanaka, Monahan e Seals, Journal of the American College of Cardiology (2001)",
  rotuloCurto: "Tanaka (2001)",
  url: "https://pubmed.ncbi.nlm.nih.gov/11153730/",
  /** Erro-padrão da estimativa: cerca de dois terços das pessoas ficam dentro dele, não todas. */
  desvioBpm: 10,
};

export const FONTE_KARVONEN = {
  rotulo: "Karvonen, Kentala e Mustala, Annales Medicinae Experimentalis et Biologiae Fenniae (1957)",
  rotuloCurto: "Karvonen (1957)",
  url: "https://pubmed.ncbi.nlm.nih.gov/13470504/",
};

/**
 * As cinco zonas de 10 em 10% NÃO são do ACSM: são a divisão dos relógios e
 * planilhas. O ACSM classifica a intensidade com outros cortes (reproduzidos
 * no artigo abaixo, conferido em 30/12/2026):
 *
 *   muito leve <57% da máxima (<30% da reserva) · leve 57–63 (30–39) ·
 *   moderada 64–76 (40–59) · vigorosa 77–95 (60–89) · quase máxima ≥96 (≥90)
 */
export const FONTE_ACSM = {
  rotulo: "Classificação de intensidade do American College of Sports Medicine (ACSM), reproduzida em artigo de revisão na Neural Plasticity (2026)",
  rotuloCurto: "ACSM",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13815790/",
};

/** Intensidade MODERADA do ACSM, em % da máxima e em % da reserva. */
export const MODERADA_ACSM = { maxima: [64, 76], reserva: [40, 59] } as const;

/** Os tiros de 4 minutos do 4 × 4 foram a 90–95% da máxima: zona 5, não 4. */
export const FONTE_HELGERUD = {
  rotulo: "Helgerud e colaboradores, Medicine & Science in Sports & Exercise (2007)",
  rotuloCurto: "Helgerud (2007)",
  url: "https://pubmed.ncbi.nlm.nih.gov/17414804/",
};

/** Acima disto o repouso é alto o bastante para pedir nova medida e, se persistir, médico. */
export const FC_REPOUSO_ALTA = 100;

/** Limites do campo de idade. Fora deles, pedimos para conferir. */
export const IDADE_MIN = 10;
export const IDADE_MAX = 100;

/** Limites da FC de repouso. Abaixo de 30 ou acima de 120 é erro de digitação ou caso médico. */
export const FC_REPOUSO_MIN = 30;
export const FC_REPOUSO_MAX = 120;

/** Aceita "40", " 40 ", "40,0". Devolve null quando não dá para ler como inteiro. */
export function parseInteiro(texto: string): number | null {
  const limpo = texto.trim().replace(",", ".");
  if (!/^\d+(\.0+)?$/.test(limpo)) return null;
  const n = Number(limpo);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}

/** FC máxima estimada por Tanaka: 208 − 0,7 × idade, arredondada para inteiro. */
export function fcMaxima(idade: number): number {
  return Math.round(208 - 0.7 * idade);
}

/** A fórmula antiga, só para a página mostrar a diferença. Não entra na conta. */
export function fcMaximaClassica(idade: number): number {
  return 220 - idade;
}

export interface Zona {
  id: "z1" | "z2" | "z3" | "z4" | "z5";
  numero: 1 | 2 | 3 | 4 | 5;
  nome: string;
  /** Percentual da FC máxima (ou da reserva, no método de Karvonen). */
  de: number;
  ate: number;
  /** A régua da fala: como saber que está na zona sem relógio. */
  fala: string;
  /** Para que serve, em uma frase. */
  serve: string;
  /** Exemplos de atividade que costumam cair aqui. */
  exemplos: string;
  /** A zona 2 ganha leve destaque: é a que mais gente procura e a mais mal explicada. */
  destaque?: boolean;
}

/**
 * As cinco zonas na divisão de 10 em 10%, comum em relógios e planilhas. Os cortes
 * são convenção, não lei da natureza: outro esquema com três zonas ou com
 * limiares medidos em laboratório é igualmente válido. O que importa é que
 * o esforço suba de forma consistente de uma para a outra.
 */
export const ZONAS: Zona[] = [
  {
    id: "z1", numero: 1, nome: "Muito leve", de: 50, ate: 60,
    fala: "Conversa com total conforto; quase não percebe que está se exercitando.",
    serve: "Aquecimento, volta à calma e recuperação ativa no dia seguinte a um treino pesado.",
    exemplos: "caminhada tranquila, pedalar sem esforço",
  },
  {
    id: "z2", numero: 2, nome: "Leve", de: 60, ate: 70,
    fala: "Conversa em frases inteiras, respiração um pouco mais funda, dá para manter por uma hora.",
    serve: "Base aeróbica, eficiência em usar gordura como combustível e a maior parte do volume de quem treina resistência.",
    exemplos: "caminhada rápida, corrida bem leve, bike moderada, os trechos lentos da caminhada japonesa",
    destaque: true,
  },
  {
    id: "z3", numero: 3, nome: "Moderada", de: 70, ate: 80,
    fala: "Frases curtas; conversar já incomoda.",
    serve: "Condicionamento geral e ritmo de prova longa. É onde a maioria treina sem querer, por ser confortável demais para ser difícil e difícil demais para ser leve.",
    exemplos: "corrida moderada, os trechos rápidos da caminhada japonesa",
  },
  {
    id: "z4", numero: 4, nome: "Intensa", de: 80, ate: 90,
    fala: "Só palavras soltas. Respiração pesada.",
    serve: "Limiar: ensina o corpo a sustentar esforço alto por mais tempo, em blocos contínuos ou intervalados longos.",
    exemplos: "corrida forte e contínua, subida longa de bike",
  },
  {
    id: "z5", numero: 5, nome: "Máxima", de: 90, ate: 100,
    fala: "Não dá para falar; só respirar.",
    serve: "Potência aeróbica máxima e VO2 máx. Pouco volume, com descanso entre as repetições.",
    exemplos: "os tiros do 4 × 4 minutos, o fim de uma prova",
  },
];

export interface FaixaBpm {
  zona: Zona;
  de: number;
  ate: number;
}

/**
 * Zonas em batimentos.
 *
 * Sem FC de repouso: percentual direto da FC máxima, que é o que relógios
 * simples fazem. Com FC de repouso: método de Karvonen, que aplica o
 * percentual sobre a RESERVA (máxima − repouso) e soma o repouso de volta.
 * Karvonen dá zonas mais altas para quem tem repouso alto e mais baixas
 * para quem tem repouso baixo. Os dois métodos não dão o mesmo número: para
 * 40 anos e repouso 60, a zona 2 é 108–126 num e 132–144 no outro.
 */
export function zonasEmBpm(fcMax: number, fcRepouso: number | null): FaixaBpm[] {
  return ZONAS.map((z) => {
    if (fcRepouso === null) {
      return { zona: z, de: Math.round((fcMax * z.de) / 100), ate: Math.round((fcMax * z.ate) / 100) };
    }
    const reserva = fcMax - fcRepouso;
    return {
      zona: z,
      de: Math.round(fcRepouso + (reserva * z.de) / 100),
      ate: Math.round(fcRepouso + (reserva * z.ate) / 100),
    };
  });
}

/**
 * A faixa MODERADA do ACSM em batimentos. Existe porque os nomes das zonas
 * enganam quem quer cumprir os 150 minutos moderados por semana: com o
 * repouso informado, a "zona 3 · Moderada" já é esforço vigoroso.
 */
export function moderadaEmBpm(fcMax: number, fcRepouso: number | null): { de: number; ate: number } {
  const [a, b] = fcRepouso === null ? MODERADA_ACSM.maxima : MODERADA_ACSM.reserva;
  const base = fcRepouso ?? 0;
  const faixa = fcMax - base;
  return { de: Math.round(base + (faixa * a) / 100), ate: Math.round(base + (faixa * b) / 100) };
}

export const NOTA_ESTIMATIVA =
  "Em cerca de dois terços das pessoas, a FC máxima real fica a até 10 batimentos da estimada; nas outras, a diferença é maior. Trate as zonas como referência e confira com a régua da fala. Batimento em cima da divisa (o fim de uma zona é o começo da outra) conta para as duas.";

export const NOTA_ADULTOS =
  "A fórmula foi medida em adultos. Para menores de 18 anos, trate o número como aproximação e deixe o treino com quem acompanha o jovem.";

export const NOTA_REPOUSO_ALTO =
  "Repouso acima de 100 é alto. Meça de novo ao acordar, em outro dia; se continuar assim, procure um médico antes de usar as zonas. Com ele, a reserva encolhe e as zonas ficam estreitas demais para guiar treino.";

export const NOTA_BETABLOQUEADOR =
  "Quem toma betabloqueador ou outro remédio que reduz a frequência cardíaca tem FC máxima mais baixa do que qualquer fórmula prevê. Nesse caso, use a régua da fala e a percepção de esforço, e combine as zonas com o médico.";

export const NOTA_REPOUSO =
  "A FC de repouso é medida ao acordar, antes de levantar, contando os batimentos por um minuto ou lendo no relógio. Medir depois do café ou depois de subir uma escada dá um número alto demais.";

export const DISCLAIMER =
  "As zonas são referências educacionais calculadas a partir da idade e não substituem teste de esforço nem avaliação médica. Quem tem doença cardíaca, pressão descontrolada ou sintomas ao se exercitar deve liberar a intensidade com o médico antes de usar qualquer zona.";

// ─── Onde a calculadora aparece ──────────────────────────────────────────────

/**
 * Artigos que exibem a calculadora cedo no corpo.
 *
 * Mesmo critério das outras: entra onde o leitor chegou com a pergunta que
 * a ferramenta responde — "em que batimento eu fico?" — e não onde a
 * palavra "frequência" aparece. Zona 2 e esteira inclinada mandam a pessoa
 * treinar numa faixa de FC sem dizer como achá-la; este é o encaixe.
 */
export const ARTIGOS_COM_CALCULADORA_FC: string[] = [
  "outubro-rosa-exercicio-fisico",
  "zonas-de-frequencia-cardiaca",
  "treino-zona-2",
];

/**
 * Artigos de cardio em que a dúvida é OUTRA (emagrece? antes ou depois?),
 * mas onde quem termina de ler vai treinar e precisa de uma faixa. Recebem
 * só um link contextual no fim.
 *
 * A caminhada japonesa fica fora dos dois registros de propósito: ela já
 * embute a calculadora de gasto, e a regra da casa é uma ferramenta por
 * artigo. O link para cá está no texto dela.
 */
export const ARTIGOS_COM_LINK_FC: string[] = [
  "vo2-maximo-longevidade",
  "cardio-antes-ou-depois-da-musculacao",
  "musculacao-ou-corrida-para-emagrecer",
  "caminhada-emagrece",
  /* Outubro Rosa: a recomendação é 150 min MODERADOS ou 75 VIGOROSOS; a conta que sobra é qual batimento é moderado para ela. */
  /*
   * "jiu-jitsu-emagrece" e "futebol-emagrece" saíram daqui em 22/09/2026:
   * a busca que os traz é de caloria, não de batimento, e os dois passaram
   * a embutir a Calculadora de Calorias por Atividade (lib/atividades.ts).
   */
  /*
   * "corrida-de-rua-iniciante" saiu daqui em 22/09/2026: quem se prepara
   * para a primeira prova quer o pace e o tempo estimado, que é a conta da
   * Calculadora de Corrida (lib/corrida.ts), não a zona de batimento.
   */
  /*
   * "eliptico-emagrece" saiu daqui: as buscas que trazem gente a ele são
   * de caloria ("20 minutos de elíptico queima quantas calorias"), e ele
   * passou a embutir a Calculadora de Calorias do Elíptico (lib/eliptico.ts).
   */
];
