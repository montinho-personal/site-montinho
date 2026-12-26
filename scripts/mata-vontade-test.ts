import { alergenosDe, interpretar, recomendar, pontuar, restricaoTemReceita, tempoTotal, titulos, trocaPermitida, type Pedido } from "../lib/mata-vontade/motor";
import { FAMILIAS } from "../lib/mata-vontade/familias";
import { RECEITAS, INGREDIENTES } from "../lib/mata-vontade/receitas";
import { GRAMAS, macrosDe } from "../lib/mata-vontade/nutricao";
import { FONTES } from "../lib/mata-vontade/fontes";
import { existsSync, readFileSync } from "node:fs";

let falhas = 0;
const ok = (c: boolean, m: string, x = "") => { console.log(`  ${c ? "ok    " : "FALHOU"}  ${m}${c ? "" : "  " + x}`); if (!c) falhas++; };
const fam = (id: string) => FAMILIAS.find((f) => f.id === id)!;
const tudo = Object.keys(INGREDIENTES);
const base = (over: Partial<Pedido> & { familia: Pedido["familia"] }): Pedido => ({ chips: [], aromas: [], tenho: tudo, podeComprar: true, objetivo: "gostoso", restricoes: [], ...over });

// Banco
ok(RECEITAS.length === 40, "40 receitas", String(RECEITAS.length));
ok(new Set(RECEITAS.map((r) => r.id)).size === 40, "ids únicos");
ok(RECEITAS.every((r) => FAMILIAS.some((f) => f.id === r.familia)), "toda receita aponta para família existente");
ok(RECEITAS.every((r) => r.ingredientes.every((i) => INGREDIENTES[i.id])), "todo ingrediente existe no banco");
ok(FAMILIAS.every((f) => RECEITAS.filter((r) => r.familia === f.id).length >= 2), "toda família tem 2+ receitas");
ok(RECEITAS.every((r) => r.status === "em-teste"), "todas lançam como em teste");
const PROTEINA = ["whey", "ovo", "iogurte-grego", "cottage", "leite-po"];
const semProt = RECEITAS.filter((r) => !r.ingredientes.some((i) => !i.opcional && PROTEINA.includes(i.id)));
ok(semProt.length === 0, "toda receita tem fonte de proteína obrigatória", semProt.map((r) => r.id).join(","));
ok(!RECEITAS.some((r) => /massa crua|ovo cru/i.test(r.passos.join(" "))), "nada de ovo cru");
// Regra do whey: whey nunca vai ao fogo direto
ok(!RECEITAS.some((r) => r.equip === "fogao" && r.ingredientes.some((i) => i.id === "whey")), "whey não vai ao fogão");

// Interpretação
const fa = (t: string) => { const r = interpretar(t); return r.tipo === "familia" ? r.familia.id : r.tipo; };
ok(fa("Bolo-de-Chocolate!!") === "bolo-chocolate", "normaliza hífen e pontuação");
ok(fa("bolo de caneca") === "bolo-caneca", "o sinônimo mais longo vence");
ok(fa("bronie") === "brownie", "erro de digitação: bronie");
ok(fa("cheescake") === "cheesecake", "erro de digitação: cheescake");
ok(fa("nutela") === "nutella", "nutela → nutella");
ok(fa("só quero besteira") === "vago", "vago");
ok(fa("pizza") === "salgado", "salgado");
ok(fa("xyzabc") === "desconhecido", "desconhecido");
const s = interpretar("sorvete de morango gelado");
ok(s.tipo === "familia" && s.chips.includes("morango") && s.temperatura === "gelado", "modificadores no texto");
const bc = interpretar("bolo de chocolate");
ok(bc.tipo === "familia" && bc.chips.every((c) => bc.familia.chips.some((x) => x.id === c)), "só chips que existem na família");

// Exemplo do Bloco 3: bolo de chocolate chocolatudo, fofinho, cobertura, quente
const bolo = base({ familia: fam("bolo-chocolate"), chips: ["chocolatudo", "fofinho", "cobertura"], temperatura: "quente" });
const vulcao = pontuar(bolo, RECEITAS.find((r) => r.id === "bolo-caneca-vulcao")!);
ok(vulcao?.match === 93, "bolo vulcão = 93% (fofinho também fixa densidade)", String(vulcao?.match));
const rec = recomendar(bolo);
ok(rec.melhor?.receita.id === "bolo-caneca-vulcao", "melhor match é o vulcão", rec.melhor?.receita.id);
ok(!rec.todos.some((x) => x.receita.familia === "mousse"), "mousse não entra (outra experiência, gelada)");
ok(rec.todos.every((x) => x.match <= 99), "nunca 100%");

// Produto específico: Nutella original vem primeiro
const nut = recomendar(base({ familia: fam("nutella"), chips: ["original"] }));
ok(nut.melhor?.receita.marcas.includes("original") ?? false, "Nutella 'original' → original na medida primeiro", nut.melhor?.receita.id);

// Restrições
const semLac = recomendar(base({ familia: fam("brigadeiro"), restricoes: ["lactose"] }));
ok(semLac.todos.every((x) => !x.receita.ingredientes.some((i) => !i.opcional && ["whey", "leite", "leite-po", "leite-condensado"].includes(i.id))), "sem lactose filtra lácteos");
const vegano = recomendar(base({ familia: fam("brownie"), restricoes: ["vegana"] }));
ok(vegano.todos.every((x) => x.receita.marcas.includes("vegana")), "vegana só traz receita vegana");

// Auditoria: restrição nunca devolve receita com o alérgeno (nem por "troca")
for (const x of ["lactose", "gluten", "ovo", "amendoim"]) {
  const vaza = FAMILIAS.flatMap((f) => recomendar(base({ familia: f, restricoes: [x], tenho: Object.keys(INGREDIENTES) })).todos)
    .filter((r) => r.receita.ingredientes.some((i) => !i.opcional && (INGREDIENTES[i.id]?.alergenos ?? []).includes(x)));
  ok(vaza.length === 0, `restrição ${x} nunca vaza`, vaza.map((r) => r.receita.id).join(","));
}
const rotuloErrado = RECEITAS.filter((r) => (r.marcas.includes("sem-gluten") && alergenosDe(r).includes("gluten")) || (r.marcas.includes("sem-lactose") && alergenosDe(r).includes("lactose")));
ok(rotuloErrado.length === 0, "rótulo sem-X não contradiz ingredientes", rotuloErrado.map((r) => r.id).join(","));
ok(fa("mousse de chocolate") === "mousse", "mousse de chocolate → mousse", fa("mousse de chocolate"));
ok(fa("pudim de chocolate") === "pudim", "pudim de chocolate → pudim", fa("pudim de chocolate"));
ok(fa("bolos") !== "desconhecido", "plural: bolos", fa("bolos"));
ok(fa("não sei") === "vago", "não sei → vago", fa("não sei"));
const gel = interpretar("sorvete bem gelada"); ok(gel.tipo === "familia" && gel.temperatura === "gelado", "gelada → gelado");
const agora = FAMILIAS.flatMap((f) => recomendar(base({ familia: f, tempoMax: 5 })).todos).filter((r) => (r.receita.esperaMin ?? 0) > 15);
ok(agora.length === 0, "pouco tempo: nada de horas no congelador", agora.map((r) => r.receita.id).join(","));
const prot = recomendar(base({ familia: fam("pudim"), objetivo: "proteina" }));
ok(!prot.estrategia || prot.estrategia.receita.familia === "pudim" || !prot.todos.some((x) => x.receita.familia === "pudim" && x.receita.id !== prot.melhor?.receita.id && x.receita.id !== prot.rapido?.receita.id), "objetivo prefere a mesma família", prot.estrategia?.receita.id);

// Macros: toda receita tem estimativa, e toda obrigatória pesada
const semMac = RECEITAS.filter((r) => !macrosDe(r));
ok(semMac.length === 0, "toda receita tem calorias e macros", semMac.map((r) => r.id).join(","));
const SEM_PESO = ["adocante", "agua", "gelo", "sal"];
const naoPesado = RECEITAS.flatMap((r) => r.ingredientes.filter((i) => !i.opcional && !SEM_PESO.includes(i.id) && GRAMAS[r.id]?.g[i.id] === undefined && !(i.id === "ovo" && GRAMAS[r.id]?.g.clara)).map((i) => `${r.id}:${i.id}`));
ok(naoPesado.length === 0, "todo ingrediente obrigatório tem gramatura", naoPesado.join(","));
const baixa = RECEITAS.filter((r) => { const m = macrosDe(r)!; return m.porcoes === 1 && m.p < 10; });
ok(baixa.length === 0, "porção única tem 10 g+ de proteína", baixa.map((r) => r.id).join(","));

// Fontes: só receitas que existem, só https de portal conhecido
ok(Object.keys(FONTES).every((id) => RECEITAS.some((r) => r.id === id)), "fonte aponta para receita existente");
ok(Object.values(FONTES).every((f) => /^https:\/\/(www\.)?(youtube\.com\/(watch\?v=|shorts\/)|youtu\.be\/)[\w-]{6,}/.test(f.url)), "fonte é vídeo do YouTube");

// Com link de portal primeiro
const comFonte = (r: { id: string }) => !!FONTES[r.id];
const furou = FAMILIAS.filter((f) => { const c = recomendar(base({ familia: f }), undefined, comFonte); return c.todos.some((x) => comFonte(x.receita)) && !comFonte(c.melhor!.receita); });
ok(furou.length === 0, "receita com link de portal vem primeiro", furou.map((f) => f.id).join(","));

// Tempo e equipamento
const rapido = recomendar(base({ familia: fam("brownie"), tempoMax: 5 }));
ok(rapido.todos.every((x) => x.receita.tempoMin <= 5), "respeita o tempo");
const semMicro = recomendar(base({ familia: fam("bolo-caneca"), equip: ["forno"] }));
ok(semMicro.todos.every((x) => x.receita.equip !== "micro-ondas"), "sem micro-ondas, nada de micro-ondas");

// Ingredientes
const pouco = recomendar(base({ familia: fam("brownie"), tenho: ["ovo", "banana", "cacau"], podeComprar: false }));
ok(pouco.todos.every((x) => x.faltam.length === 0 || x.receita.ingredientes.filter((i) => x.faltam.includes(i.id)).every((i) => i.troca)), "sem poder comprar, só falta o que tem troca");

// Página e registros
const pag = existsSync("app/ferramentas/mata-a-vontade/page.tsx") ? readFileSync("app/ferramentas/mata-a-vontade/page.tsx", "utf8") : "";
ok(/Tá com vontade de quê\?/.test(pag), "título A na página");
ok(/receita em teste/i.test(readFileSync("components/mata-vontade/MataVontade.tsx", "utf8")), "selo de receita em teste no componente");
ok(/mata-a-vontade/.test(readFileSync("app/sitemap.ts", "utf8")), "no sitemap");
ok(/mata-a-vontade/.test(readFileSync("lib/ferramentas/catalogo.ts", "utf8")), "no catálogo");
ok(!/magnesio|magnésio|deficiencia de|deficiência de/i.test(readFileSync("components/mata-vontade/MataVontade.tsx", "utf8")), "sem diagnóstico no componente");

// ── Auditoria de 26/12/2026 ──
{
  const comVideo = (r: { id: string }) => !!FONTES[r.id];
  const todosEquip: Pedido["equip"] = ["micro-ondas", "air-fryer", "forno", "fogao", "liquidificador"];
  const fid = (t: string) => { const r = interpretar(t); return r.tipo === "familia" ? r.familia.id : r.tipo; };
  ok(fid("vontade de mousse de chocolate") === "mousse" && fid("to com vontade de pudim de chocolate") === "pudim", "'vontade de X de chocolate' é X, não chocolate");
  ok(fid("bolo com chocolate") === "bolo-chocolate" && fid("sorvete com chocolate") === "sorvete" && fid("pacoca de colher com chocolate") === "pacoca", "o doce é o que vem primeiro na frase");
  ok(fid("bolo de caneca") === "bolo-caneca" && fid("chocolate") === "chocolate" && fid("mousse de chocolate") === "mousse", "sinônimo mais longo e sabor continuam valendo");
  ok(fid("biscoito salgado") === "salgado" && fid("amendoim salgado") === "salgado", "'salgado' vence sinônimo de doce");
  const cmp = readFileSync("components/mata-vontade/MataVontade.tsx", "utf8");
  ok(/\.filter\(\(x\) => restricaoTemReceita\(x\.id\)\)/.test(cmp), "chip de restrição só aparece se alguma receita atende");
  ok(["gluten", "ovo", "amendoim", "castanhas"].every((x) => restricaoTemReceita(x)), "glúten, ovo, amendoim e castanhas têm receita");
  const churros = RECEITAS.find((r) => r.id === "churros-air-fryer")!.ingredientes.find((i) => i.id === "tapioca")!;
  const granola = RECEITAS.find((r) => r.id === "cheesecake-pote")!.ingredientes.find((i) => i.id === "aveia")!;
  ok(!trocaPermitida(churros, ["gluten"]) && trocaPermitida(churros, []) && !trocaPermitida(granola, ["castanhas"]), "troca com o alérgeno restrito não aparece");
  ok(/trocaPermitida\(i, restricoes\) &&/.test(cmp), "a tela usa trocaPermitida");
  ok(RECEITAS.every((r) => !/sem whey/i.test(r.nome) || !r.ingredientes.some((i) => i.id === "whey")), "nome 'sem whey' só em receita sem whey");
  for (const f of ["pacoca", "doce-de-leite"]) {
    const c = recomendar(base({ familia: fam(f), chips: ["original"], equip: todosEquip }), undefined, comVideo);
    ok(!!c.melhor?.receita.marcas.includes("original") && titulos(c, "gostoso", "x").melhor === "O original, na medida", `${f}: chip 'original' traz o original no 1º cartão`);
  }
  ok(recomendar(base({ familia: fam("bolo-caneca"), equip: [] })).todos.every((x) => x.receita.equip === "nenhum"), "sem equipamento marcado, só receita sem equipamento");
  let titulosOk = true;
  for (const f of FAMILIAS) for (const o of ["gostoso", "proteina", "leve"] as const) {
    const c = recomendar(base({ familia: f, objetivo: o, equip: todosEquip }), undefined, comVideo);
    const t = titulos(c, o, "OBJ");
    const max = Math.max(...c.todos.map((x) => x.match));
    if (t.melhor === "Melhor match" && c.melhor!.match < max) titulosOk = false;
    if (t.rapido === "Mais rápido" && tempoTotal(c.rapido!.receita) >= tempoTotal(c.melhor!.receita)) titulosOk = false;
    if (t.estrategia === "OBJ" && c.estrategia && o !== "gostoso") for (const x of [c.melhor!, c.rapido].filter(Boolean)) {
      if (o === "proteina" && macrosDe(x!.receita)!.p >= macrosDe(c.estrategia.receita)!.p) titulosOk = false;
      if (o === "leve" && macrosDe(x!.receita)!.kcal <= macrosDe(c.estrategia.receita)!.kcal) titulosOk = false;
    }
  }
  ok(titulosOk, "título de cartão nunca contradiz o número do cartão (15 famílias × 3 objetivos)");
  const p1 = pontuar(base({ familia: fam("bolo-chocolate"), chips: ["chocolatudo"] }), RECEITAS.find((r) => r.id === "bolo-chocolate-forma")!);
  ok(!/ é na (no|na) | na chocolate/.test(p1?.porque ?? "") , "sem 'é na chocolate'", p1?.porque);
  const p2 = pontuar(base({ familia: fam("pudim") }), RECEITAS.find((r) => r.id === "mousse-iogurte-grego")!);
  ok(!/o chocolate que você procura/.test(p2?.porque ?? ""), "não promete chocolate a quem pediu pudim", p2?.porque);
  ok(RECEITAS.every((r) => r.ingredientes.every((i) => i.opcional || !GRAMAS[r.id]?.g[i.id] || i.id !== "choc70" || /\d/.test(i.qtd))), "chocolate que entra na conta tem quantidade na receita");
  ok(/proteico/.test(INGREDIENTES["iogurte-grego"].nome) && /grego tradicional tem mais calorias/.test(cmp), "o iogurte da conta é nomeado como proteico");
  ok(/\{itens\.length > 0 && <div[^>]*>\s*<div[^>]*aria-hidden \/>\s*<p[^>]*>Gostou da troca\?/.test(cmp) && /itens\.length \? ": achei isso para você" : ""/.test(cmp), "sem receita, não há 'achei isso' nem 'Gostou da troca?'");
  ok(/USDA/.test(cmp), "a nota de fonte cita o USDA, usado em parte dos ingredientes");
  ok(/r\.faltam\.length === 1 \? "falta 1"/.test(cmp), "'falta 1' no singular");
  const pg = readFileSync("app/ferramentas/mata-a-vontade/page.tsx", "utf8");
  ok(!/aparece no terceiro cartão/.test(pg) && !/de 60 a 90 segundos/.test(pg), "FAQ não promete posição de cartão nem tempo que as receitas não usam");
}
console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
process.exit(falhas ? 1 : 0);
