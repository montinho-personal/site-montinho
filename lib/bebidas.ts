/**
 * O motor da Calculadora de Calorias de Bebidas.
 *
 * POR QUE ESTA FERRAMENTA EXISTE
 *
 * No fim do ano a pergunta não é "quantas calorias tem uma taça", é
 * "quanto deu a noite": duas latas, três taças de espumante, uma
 * caipirinha. O `calorias-do-espumante` responde por dose; esta
 * calculadora soma. A pesquisa de 09/12/2026 (SerpApi, celular, São
 * Paulo) mostrou que as primeiras posições de "calculadora de calorias de
 * bebidas alcoólicas" são páginas estrangeiras, de festa ou de vinícola:
 * ninguém em português soma as doses com a conta mostrada.
 *
 * DE ONDE VÊM OS NÚMEROS
 *
 * Duas origens, e cada bebida diz qual usa:
 *
 * 1. TACO (Tabela Brasileira de Composição de Alimentos, 4ª ed.), quando a
 *    bebida está lá: cerveja pilsen (40,7 kcal em 100 ml), aguardente de
 *    cana (215,7), água tônica (30,8) e açúcar refinado (386,6 em 100 g).
 * 2. A conta da Anvisa, quando não está (vinho, espumante, destilado de
 *    40%): 7 kcal por grama de álcool e 4 por grama de carboidrato
 *    (IN 75/2020, Anexo XXII), com o álcool pesando 0,789 g por ml:
 *
 *        kcal em 100 ml = teor (%) × 0,789 × 7 + açúcar (g/L) ÷ 10 × 4
 *
 * O teor de cada bebida da lista fica dentro da faixa da lei (espumante
 * 10 a 13%, Lei 7.678/1988) e é mostrado na tela; quem tem o rótulo na mão
 * usa a linha "outra bebida" com o teor dele.
 *
 * O QUE NÃO ENTRA
 *
 * Nada aqui diz quanto beber nem prescreve compensação. A equivalência em
 * caminhada é para dar escala ao número, não para "pagar" a bebida.
 */

import { FONTE_HALL, arredondaKcal, kcalPorMinuto, parseNumero, type Fonte } from "./polichinelo";
import { ritmo as ritmoCaminhada } from "./caminhada";

export { arredondaKcal, parseNumero };

/* ───────────────────────── Fontes ───────────────────────── */

export const FONTE_IN75: Fonte = {
  rotulo: "Anvisa. Instrução Normativa nº 75, de 8 de outubro de 2020 — Anexo XXII (fatores de conversão de energia)",
  rotuloCurto: "Anvisa, IN 75/2020",
  url: "https://www.gov.br/anvisa/en/rules-and-regulations/arquivos/in-75_2020.pdf/@@download/file",
  resumo: "fixa 7 kcal por grama de álcool e 4 kcal por grama de carboidrato para o cálculo do valor energético dos rótulos.",
};

export const FONTE_TACO: Fonte = {
  rotulo: "NEPA/Unicamp. Tabela Brasileira de Composição de Alimentos (TACO), 4ª edição revisada e ampliada, 2011",
  rotuloCurto: "TACO, 4ª edição",
  url: "https://www.cfn.org.br/wp-content/uploads/2017/03/taco_4_edicao_ampliada_e_revisada.pdf",
  resumo: "traz a cerveja pilsen (40,7 kcal em 100 g), a aguardente de cana (215,7), o refrigerante tipo água tônica (30,8) e o açúcar refinado (386,6). A tabela é por 100 g; nas bebidas, contamos 100 ml como 100 g.",
};

export const FONTE_LEI_VINHO: Fonte = {
  rotulo: "Lei nº 7.678, de 8 de novembro de 1988, com a redação da Lei nº 10.970/2004 (vinho e derivados da uva)",
  rotuloCurto: "Lei 7.678/1988",
  url: "https://www2.camara.leg.br/legin/fed/lei/1988/lei-7678-8-novembro-1988-368234-normaatualizada-pl.html",
  resumo: "define o teor alcoólico do espumante (10 a 13%) e do moscatel espumante (7 a 10%) e as faixas do vinho de mesa.",
};

export const FONTE_MS_ALCOOL: Fonte = {
  rotulo: "Ministério da Saúde. Epidemiologia do consumo de bebidas alcoólicas: um problema de saúde pública",
  rotuloCurto: "Ministério da Saúde",
  url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/doencas-cronicas-nao-transmissiveis-dcnt/epidemiologia-do-consumo-de-bebidas-alcoolicas.pdf",
  resumo: "define a dose-padrão de 10 g de álcool puro, afirma que não existe nível seguro de consumo e chama de episódio pesado 4 ou mais doses (mulheres) ou 5 ou mais (homens) numa única ocasião.",
};

export const FONTES_BEBIDAS: Fonte[] = [FONTE_IN75, FONTE_TACO, FONTE_LEI_VINHO, FONTE_MS_ALCOOL];

/* ───────────────────────── Constantes da conta ───────────────────────── */

/** Densidade do etanol, em g por ml. */
export const DENSIDADE_ALCOOL = 0.789;
/** Anvisa, IN 75/2020, Anexo XXII. */
export const KCAL_POR_G_ALCOOL = 7;
export const KCAL_POR_G_CARBOIDRATO = 4;

/** Dose-padrão de álcool puro (Ministério da Saúde, seguindo a OMS). */
export const DOSE_PADRAO_G = 10;
/** A partir de quantas doses-padrão numa ocasião o Ministério chama de consumo pesado (mulheres; homens, 5). */
export const DOSES_PESADO = 4;

/** TACO, kcal por 100 g; nas bebidas, 100 ml contam como 100 g (cerca de 1% na cerveja, 5% na cachaça). */
export const TACO = {
  cervejaPilsen: 40.7,
  aguardente: 215.7,
  aguaTonica: 30.8,
  acucar: 386.6,
} as const;

/** Gramas de álcool em um volume, pelo teor (% v/v). */
export function gramasAlcool(ml: number, teorPct: number): number {
  return ml * (teorPct / 100) * DENSIDADE_ALCOOL;
}

/** kcal em 100 ml pela conta da Anvisa: álcool × 7 + açúcar × 4. */
export function kcalPor100ml(teorPct: number, acucarGL = 0): number {
  return teorPct * DENSIDADE_ALCOOL * KCAL_POR_G_ALCOOL + (acucarGL / 10) * KCAL_POR_G_CARBOIDRATO;
}

/* ───────────────────────── As bebidas ───────────────────────── */

export type BebidaId =
  | "cerveja-lata"
  | "cerveja-long-neck"
  | "cerveja-600"
  | "chope"
  | "espumante-brut"
  | "espumante-demi-sec"
  | "vinho-taca"
  | "vinho-garrafa"
  | "destilado"
  | "cachaca"
  | "gim-tonica"
  | "caipirinha";

export interface Bebida {
  id: BebidaId;
  nome: string;
  /** A dose, como a pessoa conta: "lata de 350 ml". */
  dose: string;
  ml: number;
  kcal: number;
  /** Gramas de álcool na dose. */
  alcoolG: number;
  /** De onde vem o número, em uma frase. */
  origem: string;
  grupo: "cerveja" | "vinho" | "destilado" | "drink";
}

const pilsen = (ml: number) => ({
  kcal: (ml * TACO.cervejaPilsen) / 100,
  // A TACO não traz o teor; a pilsen comum do mercado fica perto de 5%.
  alcoolG: gramasAlcool(ml, 5),
});

const porConta = (ml: number, teor: number, acucarGL: number) => ({
  kcal: (ml * kcalPor100ml(teor, acucarGL)) / 100,
  alcoolG: gramasAlcool(ml, teor),
});

const ORIGEM_CERVEJA = "cerveja pilsen da TACO (40,7 kcal por 100 g, contados como 100 ml); álcool estimado em 5%";
const GIM = porConta(50, 40, 0);
const CACHACA_KCAL = (50 * TACO.aguardente) / 100;
const CACHACA_ALCOOL = gramasAlcool(50, 40);

export const BEBIDAS: Bebida[] = [
  { id: "cerveja-lata", nome: "Cerveja", dose: "lata de 350 ml", ml: 350, ...pilsen(350), origem: ORIGEM_CERVEJA, grupo: "cerveja" },
  { id: "cerveja-long-neck", nome: "Cerveja", dose: "long neck de 355 ml", ml: 355, ...pilsen(355), origem: ORIGEM_CERVEJA, grupo: "cerveja" },
  { id: "cerveja-600", nome: "Cerveja", dose: "garrafa de 600 ml", ml: 600, ...pilsen(600), origem: ORIGEM_CERVEJA, grupo: "cerveja" },
  { id: "chope", nome: "Chope", dose: "copo de 300 ml", ml: 300, ...pilsen(300), origem: "como a cerveja pilsen da TACO (40,7 kcal por 100 g, contados como 100 ml); álcool estimado em 5%", grupo: "cerveja" },
  { id: "espumante-brut", nome: "Espumante brut", dose: "taça de 150 ml", ml: 150, ...porConta(150, 12, 10), origem: "brut de 12% de álcool com 10 g de açúcar por litro, pela conta da Anvisa", grupo: "vinho" },
  { id: "espumante-demi-sec", nome: "Espumante demi-sec", dose: "taça de 150 ml", ml: 150, ...porConta(150, 12, 40), origem: "demi-sec de 12% de álcool com 40 g de açúcar por litro (o meio da faixa de 20 a 60), pela conta da Anvisa", grupo: "vinho" },
  { id: "vinho-taca", nome: "Vinho seco (tinto ou branco)", dose: "taça de 150 ml", ml: 150, ...porConta(150, 13, 0), origem: "vinho seco de 13% de álcool, pela conta da Anvisa; o pouco açúcar do vinho seco fica de fora", grupo: "vinho" },
  { id: "vinho-garrafa", nome: "Vinho seco (tinto ou branco)", dose: "garrafa de 750 ml", ml: 750, ...porConta(750, 13, 0), origem: "vinho seco de 13% de álcool, pela conta da Anvisa; o pouco açúcar do vinho seco fica de fora", grupo: "vinho" },
  { id: "destilado", nome: "Gim, vodca ou uísque", dose: "dose de 50 ml", ml: 50, ...GIM, origem: "destilado de 40% de álcool, sem açúcar, pela conta da Anvisa", grupo: "destilado" },
  { id: "cachaca", nome: "Cachaça", dose: "dose de 50 ml", ml: 50, kcal: CACHACA_KCAL, alcoolG: CACHACA_ALCOOL, origem: "aguardente de cana da TACO (215,7 kcal por 100 g, contados como 100 ml); álcool estimado em 40%", grupo: "destilado" },
  {
    id: "gim-tonica", nome: "Gim-tônica", dose: "50 ml de gim + 200 ml de tônica", ml: 250,
    kcal: GIM.kcal + (200 * TACO.aguaTonica) / 100, alcoolG: GIM.alcoolG,
    origem: "gim de 40% pela conta da Anvisa + água tônica da TACO (30,8 kcal por 100 g, contados como 100 ml)", grupo: "drink",
  },
  {
    id: "caipirinha", nome: "Caipirinha", dose: "50 ml de cachaça + 10 g de açúcar", ml: 50,
    kcal: CACHACA_KCAL + (10 * TACO.acucar) / 100, alcoolG: CACHACA_ALCOOL,
    origem: "cachaça e açúcar refinado (2 colheres de chá) da TACO; o limão fica de fora por somar pouco",
    grupo: "drink",
  },
];

export function bebida(id: BebidaId): Bebida {
  const b = BEBIDAS.find((x) => x.id === id);
  if (!b) throw new Error(`bebida desconhecida: ${id}`);
  return b;
}

/* ───────────────────────── Outra bebida (pelo rótulo) ───────────────────────── */

export const ML_MIN = 10;
export const ML_MAX = 2000;
export const TEOR_MIN = 0;
export const TEOR_MAX = 60;
export const ACUCAR_MIN = 0;
export const ACUCAR_MAX = 300;
export const QTD_MAX = 30;

export const mlValido = (v: number | null): v is number => v !== null && v >= ML_MIN && v <= ML_MAX;
export const teorValido = (v: number | null): v is number => v !== null && v >= TEOR_MIN && v <= TEOR_MAX;
export const acucarValido = (v: number | null): v is number => v !== null && v >= ACUCAR_MIN && v <= ACUCAR_MAX;

export interface Personalizada {
  ml: number;
  teorPct: number;
  acucarGL: number;
}

export function kcalPersonalizada(p: Personalizada): { kcal: number; alcoolG: number } {
  return { kcal: (p.ml * kcalPor100ml(p.teorPct, p.acucarGL)) / 100, alcoolG: gramasAlcool(p.ml, p.teorPct) };
}

/* ───────────────────────── A soma ───────────────────────── */

export type Quantidades = Partial<Record<BebidaId, number>>;

export interface LinhaSoma {
  rotulo: string;
  qtd: number;
  kcal: number;
}

export interface Soma {
  linhas: LinhaSoma[];
  kcal: number;
  alcoolG: number;
  doses: number;
}

export function soma(qtds: Quantidades, extra?: { p: Personalizada; qtd: number } | null): Soma {
  const linhas: LinhaSoma[] = [];
  let kcal = 0;
  let alcoolG = 0;
  let doses = 0;
  for (const b of BEBIDAS) {
    const q = Math.max(0, Math.min(QTD_MAX, Math.floor(qtds[b.id] ?? 0)));
    if (q === 0) continue;
    linhas.push({ rotulo: `${b.nome}, ${b.dose}`, qtd: q, kcal: b.kcal * q });
    kcal += b.kcal * q;
    alcoolG += b.alcoolG * q;
    doses += q;
  }
  if (extra && extra.qtd > 0) {
    const q = Math.min(QTD_MAX, Math.floor(extra.qtd));
    const r = kcalPersonalizada(extra.p);
    linhas.push({ rotulo: `Outra bebida, ${fmtNum(extra.p.ml, 0)} ml a ${fmtNum(extra.p.teorPct)}%`, qtd: q, kcal: r.kcal * q });
    kcal += r.kcal * q;
    alcoolG += r.alcoolG * q;
    doses += q;
  }
  return { linhas, kcal, alcoolG, doses };
}

/* ───────────────────────── Escala do número ───────────────────────── */

/** O valor diário de referência dos rótulos brasileiros (IN 75/2020). */
export const VD_REFERENCIA_KCAL = 2000;

export function pctReferencia(kcal: number): number {
  return Math.round((kcal / VD_REFERENCIA_KCAL) * 100);
}

export const PESO_REFERENCIA = 70;

/** Minutos de caminhada moderada (3,8 METs, Compêndio 2024) para 70 kg. */
export function minutosCaminhada(kcal: number, pesoKg = PESO_REFERENCIA): number {
  return kcal / kcalPorMinuto(ritmoCaminhada("moderado").met, pesoKg);
}

export function formataMinutos(min: number): string {
  if (min <= 0) return "0 minutos";
  if (min < 2.5) return "menos de 5 minutos";
  const m = Math.round(min / 5) * 5;
  if (m < 60) return `${m} minutos`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  const hs = h === 1 ? "1 hora" : `${h} horas`;
  return r === 0 ? hs : `${hs} e ${r} minutos`;
}

/* ───────────────────────── Formatação ───────────────────────── */

export const fmtNum = (n: number, d = 1) => n.toLocaleString("pt-BR", { maximumFractionDigits: d });
export const fmtKcal = (k: number): string => arredondaKcal(k).toLocaleString("pt-BR");
export const fmtGramas = (g: number): string => Math.round(g).toLocaleString("pt-BR");

/** A partir de quantas kcal na noite o resultado muda de faixa no pós-resultado. */
export const KCAL_ALERTA = 800;

/** Compara o número que a tela mostra, para "≈ 800" não cair na faixa de baixo. */
export const volumeAlto = (kcal: number): boolean => arredondaKcal(kcal) >= KCAL_ALERTA;

/* ───────────────────────── Textos fixos ───────────────────────── */

export const NOTA_ESTIMATIVA =
  "É uma estimativa: cada marca tem o próprio teor alcoólico e o próprio açúcar. Se o rótulo traz as calorias, use o número dele. Se traz só o teor e o carboidrato, use a linha \"outra bebida\".";

export const NOTA_SEGURANCA =
  "Esta calculadora não diz quanto beber. Quem está grávida, tentando engravidar ou amamentando, menores de 18 anos, quem vai dirigir, quem usa medicamento que interage com álcool e quem tem ou já teve problema com bebida não devem beber.";

export { FONTE_HALL };

/* ───────────────────────── Onde a calculadora aparece ───────────────────────── */

/**
 * Artigos que embutem a calculadora. Teto de oito, como os outros
 * registros: só onde o leitor sai do texto com uma soma de doses na cabeça.
 */
export const ARTIGOS_COM_CALCULADORA_BEBIDAS: string[] = [
  "calorias-do-espumante",
  "cerveja-engorda",
  "vinho-engorda",
  "como-manter-dieta-festas-fim-de-ano",
];
