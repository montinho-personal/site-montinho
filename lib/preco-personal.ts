/**
 * Calculadora de preço de personal trainer para Alphaville e região.
 *
 * DE ONDE VÊM OS NÚMEROS (duas origens, sempre declaradas na tela)
 *
 *  1. Aula dentro do pacote presencial: faixa informada pelo Montinho, que
 *     atende na região, em 18/11/2026. Alphaville, Tamboré e Aldeia da
 *     Serra: R$ 50 a 300 por aula; Barueri e Santana de Parnaíba: R$ 40 a
 *     250. É a leitura de quem trabalha no mercado, não pesquisa com amostra.
 *  2. Online: piso de R$ 110 por mês informado pelo Montinho; o teto vem da
 *     referência abaixo.
 *  3. Aula avulsa em Alphaville, Tamboré e Aldeia da Serra: R$ 100 a 350,
 *     informada pelo Montinho.
 *  4. Aula avulsa em Barueri e Santana de Parnaíba e teto do online: referência editorial do portal
 *     Personal por Perto (personalporperto.com.br), montada por perfil de
 *     cidade, consultada em 18/11/2026. Também sem amostra.
 *
 * Por isso a tela nunca diz "preço médio", nunca cita quantidade de
 * profissionais e nunca mostra valor exato, só faixa.
 *
 * A CONTA (toda no navegador, sem servidor e sem IA)
 *
 *  - sessões por mês = vezes por semana × 52 ÷ 12, arredondado;
 *  - faixa mensal presencial = aula dentro do pacote × sessões do mês;
 *  - online é mensal e não muda com a frequência;
 *  - arredondamento único: dezena até R$ 1.000, cinquentena acima;
 *  - recorte sem dado próprio usa o mais amplo e diz isso na tela.
 */

export type RefId = "alphaville" | "barueri" | "santana-de-parnaiba";
export type LocalId = "alphaville" | "tambore" | "aldeia-da-serra" | "barueri-centro" | "santana-de-parnaiba";
export type FormatoId = "condominio" | "academia" | "domicilio" | "online";
export type Frequencia = 1 | 2 | 3 | 4 | 5;
export type Faixa = readonly [number, number];

export const FONTE_REFERENCIA = {
  nome: "Personal por Perto",
  url: "https://www.personalporperto.com.br/ferramentas/calculadora-preco-personal/",
  consultadaEm: "2026-11-18",
  rotulo: "referência editorial",
} as const;

/** Aula dentro do pacote presencial: faixa informada pelo Montinho. */
export const FONTE_PACOTE = {
  nome: "Montinho",
  informadaEm: "2026-11-18",
  rotulo: "faixa informada pelo Montinho, que atende na região",
} as const;

/** O piso do online é um valor, não uma faixa. */
export const FONTE_PISO_ONLINE = "valor informado pelo Montinho, que atende na região";

export const PACOTE_AULA: Record<LocalId, Faixa> = {
  alphaville: [50, 300],
  tambore: [50, 300],
  "aldeia-da-serra": [50, 300],
  "barueri-centro": [40, 250],
  "santana-de-parnaiba": [40, 250],
};

export interface Referencia {
  nome: string;
  /** Aula avulsa presencial. */
  avulsa: Faixa;
  /** Acompanhamento online, por mês: piso do Montinho, teto da referência editorial. */
  online: Faixa;
}

/** Piso do acompanhamento online, por mês: informado pelo Montinho em 18/11/2026. O teto de cada cidade é o da referência editorial. */
export const ONLINE_MINIMO = 110;

export const REFERENCIAS: Record<RefId, Referencia> = {
  alphaville: { nome: "Alphaville", avulsa: [100, 250], online: [ONLINE_MINIMO, 550] },
  barueri: { nome: "Barueri", avulsa: [90, 220], online: [ONLINE_MINIMO, 500] },
  "santana-de-parnaiba": { nome: "Santana de Parnaíba", avulsa: [90, 220], online: [ONLINE_MINIMO, 500] },
};

/** Aula avulsa informada pelo Montinho (18/11/2026). Onde não há, vale a referência editorial. */
const AVULSA_MONTINHO: Partial<Record<LocalId, Faixa>> = {
  alphaville: [100, 350],
  tambore: [100, 350],
  "aldeia-da-serra": [100, 350],
};

export const avulsaDoMontinho = (l: LocalId) => l in AVULSA_MONTINHO;

/** Faixa da aula avulsa do local: a do Montinho, quando há; senão a da referência editorial. */
export function avulsaDe(localId: LocalId): Faixa {
  const l = LOCAIS.find((x) => x.id === localId)!;
  return AVULSA_MONTINHO[localId] ?? REFERENCIAS[l.ref].avulsa;
}

export interface Local {
  id: LocalId;
  nome: string;
  ref: RefId;
  /** Texto que aparece na tela quando o recorte usa uma referência mais ampla. Fallback nunca é silencioso. */
  aviso: string | null;
  /** O aviso fala só do teto do online: não aparece em resultado presencial (auditoria de 27/12/2026). */
  avisoSoOnline?: boolean;
  /** "em Alphaville", "no Centro de Barueri", "na Aldeia da Serra". */
  em: string;
}

export const LOCAIS: Local[] = [
  { id: "alphaville", nome: "Alphaville", ref: "alphaville", aviso: null, em: "em Alphaville" },
  {
    id: "tambore",
    nome: "Tamboré",
    ref: "barueri",
    avisoSoOnline: true,
    em: "em Tamboré",
    aviso: "Teto do online: Tamboré não tem faixa própria na referência do Personal por Perto, então o resultado usa a de Barueri.",
  },
  {
    id: "aldeia-da-serra",
    nome: "Aldeia da Serra",
    ref: "santana-de-parnaiba",
    avisoSoOnline: true,
    em: "na Aldeia da Serra",
    aviso: "Teto do online: Aldeia da Serra não tem faixa própria na referência do Personal por Perto, então o resultado usa a de Santana de Parnaíba.",
  },
  {
    id: "barueri-centro",
    nome: "Centro de Barueri",
    ref: "barueri",
    em: "no Centro de Barueri",
    aviso: "As faixas são da cidade de Barueri inteira, não só do centro.",
  },
  { id: "santana-de-parnaiba", nome: "Santana de Parnaíba", ref: "santana-de-parnaiba", aviso: null, em: "em Santana de Parnaíba" },
];

/** O aviso do local que cabe neste resultado: o do teto do online não entra no presencial. */
export const avisoDe = (r: { local: Local; formato: Formato }): string | null =>
  r.local.aviso && !(r.local.avisoSoOnline && r.formato.presencial) ? r.local.aviso : null;

export interface Formato {
  id: FormatoId;
  nome: string;
  presencial: boolean;
  /** O que esse formato muda na prática. Sem número: a referência não separa os formatos presenciais. */
  nota: string;
}

export const FORMATOS: Formato[] = [
  {
    id: "condominio",
    nome: "No condomínio",
    presencial: true,
    nota: "Você não paga academia nem se desloca. O condomínio pode exigir cadastro do profissional ou ter regra de uso do espaço: confirme na administração antes de fechar.",
  },
  {
    id: "academia",
    nome: "Na academia",
    presencial: true,
    nota: "A mensalidade da academia é à parte. Algumas academias cobram taxa de personal externo ou só aceitam profissional cadastrado: pergunte na recepção, porque a regra muda de uma unidade para outra.",
  },
  {
    id: "domicilio",
    nome: "A domicílio",
    presencial: true,
    nota: "O tempo de deslocamento do profissional costuma entrar no preço, e quem não tem equipamento em casa pode pagar pelo material. A referência não separa esse custo: pergunte se ele já está no valor.",
  },
  {
    id: "online",
    nome: "Online",
    presencial: false,
    nota: "Não é o presencial mais barato: é outro serviço. Você recebe o planejamento, os ajustes e o acompanhamento a distância, e treina no seu horário.",
  },
];

export const FREQUENCIAS: Frequencia[] = [1, 2, 3, 4, 5];

/** Arredondamento único da ferramenta: dezena até R$ 1.000, cinquentena acima. */
export function arredondar(valor: number): number {
  const passo = valor <= 1000 ? 10 : 50;
  return Math.round(valor / passo) * passo;
}

export function sessoesPorMes(freq: Frequencia): number {
  return Math.round((freq * 52) / 12);
}

export const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;
export const faixaTxt = (f: Faixa) => `${brl(f[0])} a ${brl(f[1])}`;

export interface Resultado {
  local: Local;
  formato: Formato;
  ref: Referencia;
  freq: Frequencia;
  sessoes: number;
  /** Faixa por mês, já arredondada. */
  mensal: Faixa;
  /** Presencial: faixa da aula avulsa. Online: null. */
  avulsa: Faixa | null;
  /** true quando a faixa da avulsa foi informada pelo Montinho. */
  avulsaDoMontinho: boolean;
  /** Presencial: quanto cada aula representa dentro do pacote. Online: null. */
  aulaNoPacote: Faixa | null;
  /** A conta, linha a linha, para quem quiser conferir. */
  memoria: string[];
}

export function calcular(localId: LocalId, formatoId: FormatoId, freq: Frequencia): Resultado {
  const local = LOCAIS.find((l) => l.id === localId)!;
  const formato = FORMATOS.find((f) => f.id === formatoId)!;
  const ref = REFERENCIAS[local.ref];
  const sessoes = sessoesPorMes(freq);
  const memoria: string[] = [];
  const origemRef = `${FONTE_REFERENCIA.rotulo} do ${FONTE_REFERENCIA.nome} para ${ref.nome}, não é pesquisa de preços`;

  if (!formato.presencial) {
    memoria.push(`Piso do acompanhamento online: ${brl(ref.online[0])} por mês (${FONTE_PISO_ONLINE}; não é pesquisa com amostra).`);
    memoria.push(`Teto: ${brl(ref.online[1])} por mês (${origemRef}).`);
    memoria.push("Online é cobrado por mês, não por aula: não há frequência a escolher.");
    return { local, formato, ref, freq, sessoes, mensal: ref.online, avulsa: null, avulsaDoMontinho: false, aulaNoPacote: null, memoria };
  }

  const aula = PACOTE_AULA[local.id];
  const min = aula[0] * sessoes;
  const max = aula[1] * sessoes;
  const mensal: Faixa = [arredondar(min), arredondar(max)];
  memoria.push(`Aula dentro do pacote ${local.em}: ${faixaTxt(aula)} (${FONTE_PACOTE.rotulo}; não é pesquisa com amostra).`);
  const exatas = (freq * 52) / 12;
  memoria.push(Number.isInteger(exatas)
    ? `Sessões por mês: ${freq} × 52 ÷ 12 = ${sessoes}.`
    : `Sessões por mês: ${freq} × 52 ÷ 12 = ${exatas.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}, arredondado para ${sessoes}.`);
  memoria.push(`Faixa mensal: ${brl(aula[0])} × ${sessoes} = ${brl(min)} e ${brl(aula[1])} × ${sessoes} = ${brl(max)}.`);
  /* Só entra na conta quando muda algum valor: com as faixas de hoje, nunca muda. */
  if (mensal[0] !== min || mensal[1] !== max) memoria.push(`Arredondamento (dezena mais próxima até R$ 1.000, cinquentena acima): ${faixaTxt(mensal)}.`);
  const avulsa = avulsaDe(local.id);
  const doMontinho = avulsaDoMontinho(local.id);
  memoria.push(`Aula avulsa, fora de pacote: ${faixaTxt(avulsa)} (${doMontinho ? `${FONTE_PACOTE.rotulo}; não é pesquisa com amostra` : origemRef}).`);

  return { local, formato, ref, freq, sessoes, mensal, avulsa, avulsaDoMontinho: doMontinho, aulaNoPacote: aula, memoria };
}

/** Linhas da tabela da página: Alphaville, presencial, de 1 a 5 vezes por semana. */
export function tabelaPorFrequencia(localId: LocalId = "alphaville") {
  return FREQUENCIAS.map((f) => calcular(localId, "condominio", f));
}
