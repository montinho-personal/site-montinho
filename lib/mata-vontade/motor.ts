/**
 * Motor do Mata a Vontade: entende o pedido, calcula o Índice Mata-Vontade
 * e escolhe os três cartões. Determinístico, sem IA, testado em
 * scripts/mata-vontade-test.ts. A conta está documentada no Bloco 3.
 */
import { FAMILIAS, SALGADOS, VAGAS, type Eixo, type Familia, type Perfil, type Temperatura } from "./familias";
import { INGREDIENTES, RECEITAS, type Equip, type Ingrediente, type Objetivo, type Receita } from "./receitas";
import { macrosDe } from "./nutricao";

export const normaliza = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[-_]/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

export type Interpretacao =
  | { tipo: "familia"; familia: Familia; chips: string[]; temperatura?: Temperatura; aromas: string[] }
  | { tipo: "vago" }
  | { tipo: "salgado" }
  | { tipo: "desconhecido" };

const MOD: { termo: string; chip?: string; temperatura?: Temperatura; aroma?: string }[] = [
  { termo: "gelad", temperatura: "gelado" }, { termo: "quent", temperatura: "quente" }, { termo: "frio", temperatura: "gelado" }, { termo: "fria", temperatura: "gelado" },
  { termo: "crocante", chip: "crocante" }, { termo: "cremos", chip: "cremoso" }, { termo: "fofinh", chip: "fofinho" }, { termo: "fofo", chip: "fofinho" }, { termo: "fofa", chip: "fofinho" },
  { termo: " denso", chip: "denso" }, { termo: "de chocolate", chip: "choc" }, { termo: "chocolatudo", chip: "chocolatudo" },
  { termo: "de morango", chip: "morango", aroma: "frutado" }, { termo: "com cobertura", chip: "cobertura" }, { termo: "recheado", chip: "cobertura" },
  { termo: "de cafe", aroma: "cafe", chip: "cafe" }, { termo: "canela", aroma: "canela" }, { termo: "de coco", aroma: "coco" }, { termo: "amendoim", aroma: "amendoim" },
];

export function interpretar(texto: string): Interpretacao {
  const t = normaliza(texto);
  if (!t) return { tipo: "desconhecido" };
  const mods = MOD.filter((m) => ` ${t}`.includes(m.termo.startsWith(" ") ? m.termo : m.termo));
  const extra = {
    chips: mods.flatMap((m) => (m.chip ? [m.chip] : [])),
    temperatura: mods.find((m) => m.temperatura)?.temperatura,
    aromas: mods.flatMap((m) => (m.aroma ? [m.aroma] : [])),
  };
  // 1. sinônimo exato contido no texto — o mais longo vence ("bolo de caneca" > "bolo").
  // Sinônimo logo depois de "de" é sabor, não o doce: "mousse de chocolate" é mousse.
  // Plural simples também conta ("bolos", "cookies").
  const tt = ` ${t.split(" ").map((p) => (p.length > 4 && p.endsWith("s") ? p.slice(0, -1) : p)).join(" ")} `;
  // Salgado dito com todas as letras vence sinônimo de doce ("biscoito salgado", "amendoim salgado").
  if (/\bsalgad/.test(t)) return { tipo: "salgado" };
  const achados: { f: Familia; n: number; sabor: boolean; at: number }[] = [];
  for (const f of FAMILIAS) for (const s of f.sinonimos) {
    const n = normaliza(s);
    for (const base of [` ${t} `, tt]) {
      const at = base.indexOf(` ${n} `);
      if (at >= 0) { achados.push({ f, n: n.length, sabor: base.slice(0, at).endsWith(" de"), at }); break; }
    }
  }
  // "vontade de", "pedaço de" e "pote de" não fazem do doce um sabor: o "de" só marca sabor quando vem depois de outro doce achado.
  const primeiro = Math.min(...achados.map((a) => a.at));
  for (const a of achados) if (a.sabor && a.at === primeiro) a.sabor = false;
  const nucleo = achados.some((a) => !a.sabor) ? achados.filter((a) => !a.sabor) : achados;
  // O doce é o que vem primeiro na frase ("bolo com chocolate" é bolo); na mesma posição, o sinônimo mais longo ("bolo de caneca" > "bolo").
  const melhor = nucleo.sort((a, b) => a.at - b.at || b.n - a.n)[0] ?? null;
  const daFamilia = (f: Familia) => ({ ...extra, chips: [...new Set(extra.chips.map((c) => (c === "choc" && !f.chips.some((x) => x.id === "choc") ? "chocolatudo" : c)))].filter((c) => f.chips.some((x) => x.id === c)) });
  if (melhor) return { tipo: "familia", familia: melhor.f, ...daFamilia(melhor.f) };
  if (SALGADOS.some((s) => t.includes(normaliza(s)))) return { tipo: "salgado" };
  // 2. erro de digitação: 1 letra em palavras de até 7, 2 letras em palavras maiores
  const palavras = t.split(" ").filter((p) => p.length >= 5);
  for (const f of FAMILIAS) for (const s of f.sinonimos) {
    const n = normaliza(s);
    if (n.includes(" ")) { if (n.length >= 6 && lev(t, n) <= 2) return { tipo: "familia", familia: f, ...daFamilia(f) }; continue; }
    if (n.length >= 5 && palavras.some((p) => lev(p, n) <= (n.length <= 7 ? 1 : 2))) return { tipo: "familia", familia: f, ...daFamilia(f) };
  }
  if (VAGAS.some((v) => t.includes(normaliza(v)))) return { tipo: "vago" };
  return { tipo: "desconhecido" };
}

export type Pedido = {
  familia: Familia;
  chips: string[];
  temperatura?: Temperatura;
  aromas: string[];
  tempoMax?: number; // minutos de preparo
  equip?: Equip[]; // o que a pessoa tem; undefined = não perguntado; [] = não tem nenhum (só receita sem equipamento)
  tenho: string[]; // ingredientes que a pessoa tem
  podeComprar: boolean;
  objetivo: Objetivo;
  restricoes: string[]; // alergenos/marcas a evitar: "lactose", "gluten", "ovo", "amendoim", "castanhas", "vegana"
};

export type Resultado = {
  receita: Receita;
  match: number;
  faltam: string[];
  porque: string;
};

/** Alvo + pesos a partir da família e dos chips. */
export function alvoDe(p: Pick<Pedido, "familia" | "chips">) {
  const alvo: Perfil = { ...p.familia.alvo };
  const peso: Partial<Record<Eixo, number>> = {};
  for (const e of p.familia.relevantes) peso[e] = 1;
  for (const id of p.chips) {
    const c = p.familia.chips.find((x) => x.id === id);
    if (!c?.alvo) continue;
    for (const [e, v] of Object.entries(c.alvo) as [Eixo, number][]) { alvo[e] = v; peso[e] = 2; }
  }
  return { alvo, peso };
}

function fator(f: Familia, r: Receita) {
  if (r.familia === f.id) return 1;
  return f.vizinhas.includes(r.familia) ? 0.9 : 0.7;
}

const ESSENCIAL_EQUIP: Record<Equip, Equip[]> = {
  "micro-ondas": ["micro-ondas"], "air-fryer": ["air-fryer", "forno"], forno: ["forno", "air-fryer"],
  fogao: ["fogao"], liquidificador: ["liquidificador"], nenhum: [],
};

const viola = (r: Receita, restr: string[]) => restr.some((x) => {
  if (x === "vegana") return !r.marcas.includes("vegana");
  // Toda restrição vale para todo ingrediente obrigatório, com ou sem troca: a troca é texto livre e não garante ausência do alérgeno.
  return r.ingredientes.some((i) => !i.opcional && (INGREDIENTES[i.id]?.alergenos ?? []).includes(x));
});

export function pontuar(p: Pedido, r: Receita): Resultado | null {
  if (viola(r, p.restricoes)) return null;
  if (p.equip && r.equip !== "nenhum" && !ESSENCIAL_EQUIP[r.equip].some((e) => p.equip!.includes(e))) return null;
  if (p.tempoMax && r.tempoMin > p.tempoMax) return null;
  // Quem tem pouco tempo quer comer agora: nada que dependa de horas no congelador/geladeira.
  if (p.tempoMax && p.tempoMax <= 15 && (r.esperaMin ?? 0) > 15) return null;
  const temp = p.temperatura ?? p.familia.temperatura;
  if (p.temperatura && r.temperatura !== p.temperatura && !(p.temperatura === "quente" && r.temperatura === "ambiente")) return null;
  const { alvo, peso } = alvoDe(p);
  let soma = 0, pesos = 0;
  const difs: { e: Eixo; d: number }[] = [];
  for (const [e, w] of Object.entries(peso) as [Eixo, number][]) {
    const d = Math.abs((r.perfil[e] ?? 0) - (alvo[e] ?? 0)) / 5;
    soma += w * d; pesos += w; difs.push({ e, d: w * d });
  }
  const dist = pesos ? soma / pesos : 0;
  const bonus = Math.min(5, 2 * (r.aromas ?? []).filter((a) => p.aromas.includes(a)).length);
  const essenciais = r.ingredientes.filter((i) => !i.opcional);
  const faltam = essenciais.filter((i) => !p.tenho.includes(i.id));
  let penal = 0;
  for (const i of faltam) {
    if (trocaPermitida(i, p.restricoes)) penal += 2;
    else if (p.podeComprar) penal += 3;
    else return null;
  }
  let m = 100 * (1 - dist) * fator(p.familia, r) + bonus - penal;
  if (temp && r.temperatura !== temp) m -= 5;
  const match = Math.max(0, Math.min(99, Math.round(m)));
  return { receita: r, match, faltam: faltam.map((i) => i.id), porque: porque(p, r, difs) };
}

const NOME_EIXO: Record<Eixo, string> = { chocolate: "no chocolate", docura: "na doçura", cremosidade: "na cremosidade", crocancia: "na crocância", maciez: "na maciez", densidade: "na textura densa", umidade: "na umidade", cobertura: "na cobertura" };

function porque(p: Pedido, r: Receita, difs: { e: Eixo; d: number }[]): string {
  const pediu = p.chips.map((c) => p.familia.chips.find((x) => x.id === c)?.rotulo).filter(Boolean) as string[];
  const base = pediu.length ? `Você pediu ${p.familia.nome.toLowerCase()} ${pediu.join(", ")}.` : `Você pediu ${p.familia.nome.toLowerCase()}.`;
  if (r.marcas.includes("original")) return `${base} Às vezes o que mata a vontade é o próprio original — numa porção que cabe.`;
  if (r.familia !== p.familia.id) return `${base} Essa é outra forma, mas entrega ${r.perfil.chocolate && r.perfil.chocolate >= 4 && (alvoDe(p).alvo.chocolate ?? 0) >= 3 ? "o chocolate" : "a sensação"} que você procura.`;
  const pior = [...difs].sort((a, b) => b.d - a.d)[0];
  if (!pior || pior.d < 0.15) return `${base} Essa entrega exatamente isso.`;
  return `${base} Essa chega perto; onde ela se afasta um pouco é ${NOME_EIXO[pior.e]}.`;
}

export type Cartoes = { melhor?: Resultado; rapido?: Resultado; estrategia?: Resultado; todos: Resultado[]; originalPrimeiro?: boolean };

export const tempoTotal = (r: Receita) => r.tempoMin + (r.esperaMin ?? 0);

/**
 * Os títulos dos três cartões, sem contradizer o número que cada cartão
 * mostra (auditoria de 26/12/2026): "Melhor match" só no maior match,
 * "Mais rápido" só se for mais rápido que o primeiro, e "Mais proteína" /
 * "Menos calorias" só se o cartão ganhar dos outros dois.
 */
export function titulos(c: Cartoes, objetivo: Objetivo, tituloObjetivo: string): { melhor: string; rapido: string; estrategia: string } {
  const max = Math.max(0, ...c.todos.map((x) => x.match));
  const melhor = c.originalPrimeiro ? "O original, na medida" : c.melhor && c.melhor.match >= max ? "Melhor match" : "Com vídeo da receita";
  const rapido = c.melhor && c.rapido && tempoTotal(c.rapido.receita) < tempoTotal(c.melhor.receita) ? "Mais rápido" : "Outra opção";
  let estrategia = tituloObjetivo;
  const outros = [c.melhor, c.rapido].filter((x): x is Resultado => !!x);
  if (c.estrategia && objetivo === "proteina" && outros.some((o) => (macrosDe(o.receita)?.p ?? 0) >= (macrosDe(c.estrategia!.receita)?.p ?? 0))) estrategia = "Outra opção";
  if (c.estrategia && objetivo === "leve" && outros.some((o) => (macrosDe(o.receita)?.kcal ?? 1e9) <= (macrosDe(c.estrategia!.receita)?.kcal ?? 1e9))) estrategia = "Outra opção";
  return { melhor, rapido, estrategia };
}

/** A troca sugerida só aparece se não trouxer o que a pessoa restringiu. */
export const trocaPermitida = (i: Ingrediente, restricoes: string[]) => !!i.troca && !(i.trocaAlergenos ?? []).some((a) => restricoes.includes(a));

/** Restrição que hoje não deixa nenhuma receita em nenhuma família não é oferecida como opção. */
export function restricaoTemReceita(id: string, banco: Receita[] = RECEITAS): boolean {
  return banco.some((r) => !viola(r, [id]));
}

export function recomendar(p: Pedido, banco: Receita[] = RECEITAS, prioriza: (r: Receita) => boolean = () => false): Cartoes {
  // Receitas com "veja como fazer" num portal vêm antes; dentro de cada grupo, o match decide.
  const pri = (x: Resultado) => (prioriza(x.receita) ? 1 : 0);
  const todos = banco.map((r) => pontuar(p, r)).filter((x): x is Resultado => !!x && x.match >= 60)
    .sort((a, b) => pri(b) - pri(a) || b.match - a.match || (b.receita.forte[p.objetivo] ?? 0) - (a.receita.forte[p.objetivo] ?? 0) || a.receita.tempoMin - b.receita.tempoMin);
  const usados = new Set<string>();
  const pega = (x?: Resultado) => { if (x) usados.add(x.receita.id); return x; };
  // Vontade de produto + "o original": o original na medida vem primeiro.
  // Quem tocou no chip "o original" quer o original em qualquer família que tenha esse chip (paçoca, doce de leite).
  const querOriginal = p.chips.includes("original") || (!!p.familia.produto && p.objetivo === "original");
  const original = todos.find((x) => x.receita.marcas.includes("original") && x.receita.familia === p.familia.id);
  const melhor = pega(querOriginal && original ? original : todos[0]);
  const rapido = pega([...todos].filter((x) => !usados.has(x.receita.id) && x.match >= 75)
    .sort((a, b) => tempoTotal(a.receita) - tempoTotal(b.receita) || pri(b) - pri(a) || b.match - a.match)[0]);
  const alvoObj: Objetivo = p.objetivo;
  // "Mais proteína" e "Menos calorias" são decididos pelo número que o cartão mostra, não pela nota dada à mão.
  const porNumero = (a: Resultado, b: Resultado) => {
    if (alvoObj === "proteina") return (macrosDe(b.receita)?.p ?? 0) - (macrosDe(a.receita)?.p ?? 0);
    if (alvoObj === "leve") return (macrosDe(a.receita)?.kcal ?? 1e9) - (macrosDe(b.receita)?.kcal ?? 1e9);
    return 0;
  };
  const estrategia = pega(todos.filter((x) => !usados.has(x.receita.id) && x.match >= 65)
    .sort((a, b) => porNumero(a, b) || pri(b) - pri(a) || Number(b.receita.familia === p.familia.id) - Number(a.receita.familia === p.familia.id) || (b.receita.forte[alvoObj] ?? 0) - (a.receita.forte[alvoObj] ?? 0) || b.match - a.match)[0]);
  return { melhor, rapido, estrategia, todos, originalPrimeiro: !!(querOriginal && original) };
}

export const alergenosDe = (r: Receita) =>
  [...new Set(r.ingredientes.filter((i) => !i.opcional).flatMap((i) => INGREDIENTES[i.id]?.alergenos ?? []))];
