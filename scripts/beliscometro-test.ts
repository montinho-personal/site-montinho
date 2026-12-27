/**
 * Beliscômetro + "O que a balança não conta": cálculo, fontes e linguagem.
 * Rodar: npx tsx scripts/beliscometro-test.ts
 */
import { readFileSync } from "node:fs";
import { ALIMENTOS, buscar } from "../lib/beliscometro/alimentos";
import { calcular, simular, PERFIS, arred, diferencaExibida, episodiosTxt, linhaDe, mudancaTemEfeito, semanaExibida, type Respostas } from "../lib/beliscometro/motor";
import { PERIODOS } from "../lib/beliscometro/balanca";
import { KCAL_POR_KG, equivalenteBeliscos, gastoDe, perspectiva } from "../lib/beliscometro/balanca";

let falhas = 0;
const ok = (c: boolean, m: string, x = "") => { console.log(`  ${c ? "ok    " : "FALHOU"}  ${m}${c ? "" : "  " + x}`); if (!c) falhas++; };

// Base
ok(ALIMENTOS.every((a) => a.kcal100 > 0 || ["agua"].includes(a.id)), "todo alimento tem energia");
ok(ALIMENTOS.every((a) => /TACO|USDA|POF|IBGE/.test(a.fonte)), "todo alimento tem fonte reconhecida", ALIMENTOS.filter((a) => !/TACO|USDA/.test(a.fonte)).map((a) => a.id).join(","));
ok(ALIMENTOS.every((a) => a.medidas.some((m) => m.id === a.padrao)), "medida padrão existe");
ok(ALIMENTOS.every((a) => a.medidas.every((m, i, xs) => i === 0 || m.gramas >= xs[i - 1].gramas)), "medidas em ordem crescente", ALIMENTOS.filter((a) => !a.medidas.every((m, i, xs) => i === 0 || m.gramas >= xs[i - 1].gramas)).map((a) => a.id).join(","));
ok(new Set(ALIMENTOS.map((a) => a.id)).size === ALIMENTOS.length, "ids únicos");
ok(buscar("mussarela")[0]?.id === "queijo" && buscar("pao de queijo")[0]?.id === "pao-de-queijo", "busca sem acento e por sinônimo");
for (const c of ["doces", "salgados", "petiscos", "bebidas", "disfarcados"]) ok(ALIMENTOS.some((a) => a.categoria === c), `categoria ${c} tem alimentos`);

// Cálculo
const base: Respostas = { momentos: ["trabalho", "noite"], itens: [
  { alimentoId: "amendoim", medidaId: "medio", frequencia: "1" }, // 30 g × 606 = 181,8
  { alimentoId: "chocolate", medidaId: "2q", frequencia: "2" }, // 10 g × 540 × 2 = 108
  { alimentoId: "pao-de-queijo", medidaId: "2", frequencia: "fds" }, // 60 g × 363 × 2/7 = 62,2
], fazendo: "trabalhando", conta: "quase-nunca" };
const r = calcular(base);
ok(Math.abs(r.kcalDia - (181.8 + 108 + 217.8 * 2 / 7)) < 0.5, "soma por dia", String(r.kcalDia));
ok(Math.abs(r.kcalSemana - r.kcalDia * 7) < 0.01, "semana = dia × 7");
ok(r.podio[0].alimento.id === "amendoim", "pódio: maior primeiro");
ok(r.perfil === "automatico", "perfil automático (trabalho + fazendo outra coisa)", r.perfil);
ok(r.insight.some((t) => /enquanto trabalha/.test(t)), "insight cita o momento");
const semComportamento = calcular({ ...base, fazendo: "nao", conta: "sim" });
ok(Math.abs(semComportamento.kcalDia - r.kcalDia) < 0.001, "perguntas de comportamento não mexem no número");
const livre = calcular({ momentos: [], itens: [{ alimentoId: "amendoim", medidaId: "livre", gramasLivres: 100, frequencia: "1" }] });
ok(Math.abs(livre.kcalDia - 606) < 0.5, "gramas informados pela pessoa");
const comp = calcular({ momentos: ["tv"], itens: [{ alimentoId: "batata-alheia", medidaId: "punhadinho", frequencia: "1" }, { alimentoId: "resto-filhos", medidaId: "garfadas", frequencia: "1" }] });
ok(comp.perfil === "compartilhado", "perfil compartilhado", comp.perfil);
ok(comp.menosPercebido?.alimento.categoria === "disfarcados", "menos percebido: disfarçado");

// Simulação
const s1 = simular(base, { alimentoId: "amendoim", tipo: "porcao-menor" });
ok(s1.depois < s1.antes && Math.abs(s1.antes - s1.depois - (30 - 15) * 6.06) < 0.5, "porção menor reduz", JSON.stringify(s1));
const s2 = simular(base, { alimentoId: "chocolate", tipo: "menos-vezes" });
ok(Math.abs(s2.antes - s2.depois - 54) < 0.5, "menos vezes reduz (2→1)", JSON.stringify(s2));

// Balança
ok(KCAL_POR_KG === 7700, "7.700 kcal/kg");
const tdee = { min: 2500, max: 2500 };
const p1 = perspectiva(1, 1, tdee), p2 = perspectiva(2, 1, tdee), pf = perspectiva(2, 2, tdee);
ok(p1.superavit === 7700 && p1.consumoPorDia.min === 10200, "1 kg em 1 dia → 10.200 kcal consumidas");
ok(p2.superavit === 15400 && p2.consumoPorDia.min === 17900, "2 kg em 1 dia → 17.900");
ok(pf.superavitPorDia === 7700 && pf.consumoPorDia.min === 10200, "2 kg no fim de semana → 10.200/dia");
const e = equivalenteBeliscos(680, 1, "sim");
ok(Math.abs(e.kg.max - 0.0883) < 0.001, "680 kcal ≈ 0,09 kg (hipótese de excedente total)");
ok(equivalenteBeliscos(680, 1, "substituiram").kg.max === 0, "substituíram → sem excedente");
ok(equivalenteBeliscos(680, 1, "nao-sei").kg.min === 0, "não sei → faixa a partir de zero");
const g = gastoDe({ peso: 85, altura: 172, idade: 34, sexo: "masculino", nivelId: "moderado" });
ok(Math.round(g.tdee.min) === 2728, "gasto igual ao da calculadora de TMB/TDEE", String(g.tdee.min));

// Linguagem: nada de culpa, terrorismo ou promessa
const textos = [
  readFileSync("components/beliscometro/Beliscometro.tsx", "utf8"), readFileSync("components/beliscometro/Balanca.tsx", "utf8"),
  readFileSync("lib/beliscometro/motor.ts", "utf8"), readFileSync("lib/beliscometro/balanca.ts", "utf8"), readFileSync("app/ferramentas/beliscometro/page.tsx", "utf8"),
  JSON.stringify(PERFIS),
].join("\n").toLowerCase();
for (const proibido of ["lixo", "sabotando", "sabotar", "vilão", "culpa sua", "você vai engordar", "vai engordar", "compulsão", "é impossível", "foi só retenção", "foi apenas retenção", "porcaria", "jejum", "punir"]) {
  ok(!textos.includes(proibido), `sem “${proibido}”`);
}
ok(/estimativa/.test(textos) && /não substitui orientação/.test(textos), "avisos de estimativa e de orientação profissional");
ok(!/beliscometro_result[^\n]*kcal/.test(textos) && !/balanca_result[^\n]*subiu/.test(textos), "GA4 sem kcal ou peso da pessoa");

// ── Auditoria de 27/12/2026 ──
{
  const taco: { descricao?: string; nome?: string; energia_kcal?: number; kcal?: number }[] = (() => { try { const j = JSON.parse(readFileSync("data/alimentos/processado/taco.json", "utf8")); return Array.isArray(j) ? j : j.alimentos ?? Object.values(j); } catch { return []; } })();
  ok(taco.length > 100, "base TACO do repositório carregada", String(taco.length));
  const rot = ALIMENTOS.flatMap((a) => a.medidas.map((m) => m.rotulo));
  ok(rot.every((r) => !/\(s\)/.test(r) && !/^\d+\+?$/.test(r) && !/\d\+/.test(r)), "rótulo de medida sem '(s)', sem número solto e sem '5+'", rot.filter((r) => /\(s\)/.test(r) || /^\d+\+?$/.test(r) || /\d\+/.test(r)).join(" | "));
  const med = (id: string) => ALIMENTOS.find((a) => a.id === id)!.medidas.map((m) => m.rotulo);
  ok(med("brigadeiro")[0] === "1 brigadeiro" && med("brigadeiro")[3] === "5 ou mais brigadeiros" && med("pizza")[0] === "1 pedaço" && med("pizza")[1] === "2 pedaços" && med("vinho")[0] === "1 taça" && med("pao-de-queijo")[1] === "2 pães de queijo médios", "singular e plural das medidas");
  ok(ALIMENTOS.every((a) => a.medidas.every((m) => m.gramas > 0)) && ALIMENTOS.every((a) => new Set(a.medidas.map((m) => m.rotulo)).size === a.medidas.length), "gramas positivas e rótulos únicos por alimento");
  ok(arred(0.49) === 5 && arred(0) === 0 && arred(2.4) === 5 && arred(97) === 95 && arred(104) === 100, "linha com alimento nunca mostra '≈ 0 kcal'");
  ok(linhaDe({ alimentoId: "cerveja", medidaId: "livre", gramasLivres: 3000, frequencia: "1" }).rotuloMedida === "3.000 ml", "medida livre com milhar em pt-BR");
  const r2: Respostas = { momentos: ["trabalho"], itens: [
    { alimentoId: "chocolate", medidaId: "4q", frequencia: "2" }, { alimentoId: "cafe-adocado", medidaId: "3", frequencia: "3" }, { alimentoId: "amendoim", medidaId: "medio", frequencia: "1" },
    { alimentoId: "pao-de-queijo", medidaId: "livre", gramasLivres: 37, frequencia: "semana" }, { alimentoId: "cerveja", medidaId: "2", frequencia: "fds" }] };
  const c2 = calcular(r2);
  ok(semanaExibida(c2.kcalDia) === arred(c2.kcalDia) * 7 && semanaExibida(760) === 5320, "semana exibida = dia exibido × 7");
  let simOk = true, semEfeito = 0;
  for (const l of c2.podio) for (const tipo of ["porcao-menor", "menos-vezes"] as const) {
    const s = simular(r2, { alimentoId: l.alimento.id, tipo });
    if (diferencaExibida(s) !== arred(s.antes) - arred(s.depois)) simOk = false;
    if (!mudancaTemEfeito(r2, { alimentoId: l.alimento.id, tipo })) semEfeito++;
  }
  ok(simOk, "simulador: diferença exibida = antes exibido − depois exibido");
  const minimo: Respostas = { momentos: [], itens: [{ alimentoId: "presunto", medidaId: ALIMENTOS.find((a) => a.id === "presunto")!.medidas[0].id, frequencia: "fds" }] };
  ok(!mudancaTemEfeito(minimo, { alimentoId: "presunto", tipo: "porcao-menor" }) && !mudancaTemEfeito(minimo, { alimentoId: "presunto", tipo: "menos-vezes" }), "simulador não oferece mudança que dá '−0'");
  ok(calcular({ momentos: ["outro"], fazendo: "nao", itens: [{ alimentoId: "chocolate", medidaId: "2q", frequencia: "1" }] }).perfil === "variado", "sem padrão nas respostas, o perfil não é 'automático'");
  const grande = calcular({ momentos: ["depois-almoco"], itens: [{ alimentoId: "pizza", medidaId: "4", frequencia: "4" }, { alimentoId: "cerveja", medidaId: ALIMENTOS.find((a) => a.id === "cerveja")!.medidas.slice(-1)[0].id, frequencia: "4" }] });
  ok(grande.perfil !== "so-um", "episódio grande não recebe o perfil do 'só um'", grande.perfil);
  const sh = calcular({ momentos: ["sem-horario"], itens: [{ alimentoId: "chocolate", medidaId: "2q", frequencia: "1" }] });
  ok(sh.momentoCampeao === undefined && !sh.insight.join(" ").includes("sem horário certo"), "'não tenho horário' não vira horário campeão");
  ok(/Todo o total vem de um item só/.test(sh.insight[0]) , "um item só: o insight não diz 'boa parte do total'", sh.insight[0]);
  const np = calcular({ momentos: ["tv"], conta: "nunca-pensei", itens: [{ alimentoId: "chocolate", medidaId: "2q", frequencia: "1" }] }).insight.join(" ");
  ok(/nunca tinha pensado/.test(np) && !/quase não conta/.test(np), "'nunca pensei nisso' não vira 'quase não conta'");
  ok(episodiosTxt(2 / 7) === "menos de 1" && episodiosTxt(10.7) === "≈ 11" && episodiosTxt(0) === "—", "episódios por dia sem inventar '≈ 1'");
  ok(PERIODOS.every((x) => x.em.length > 3 && x.dos.length > 3) && PERIODOS.find((x) => x.id === "fds")!.em === "num fim de semana", "frases de período do capítulo 2");
  const bal = readFileSync("components/beliscometro/Balanca.tsx", "utf8"), cmp = readFileSync("components/beliscometro/Beliscometro.tsx", "utf8"), crd = readFileSync("lib/beliscometro/card.ts", "utf8"), pg = readFileSync("app/ferramentas/beliscometro/page.tsx", "utf8");
  ok(!/rotulo\.toLowerCase\(\)\}`? ?: "do dia"/.test(bal) && !/desses \$\{/.test(bal) && /kcBelisco\(kcalBeliscos!\)/.test(bal), "capítulo 2 usa as frases de período e o arredondamento do capítulo 1");
  ok(/recente\(\)\) return; setConta/.test(cmp) && /recente\(\)\) return; setFazendo/.test(cmp), "toque duplo não responde a pergunta seguinte");
  ok(/v > 0 \? \{ medidaId: "livre"/.test(cmp) && /medidaId: qAlim\.padrao/.test(cmp), "campo livre vazio ou zero volta para a medida padrão");
  ok(/tipo === "valor"[\s\S]{0,400}quebra\(ctx/.test(crd), "cartão quebra o texto longo em linhas");
  ok(!/vêm\s+(\{" "\}\s*)?da Tabela TACO\.</.test(pg) && /quando o alimento não existe nela, da USDA/.test(pg), "página diz TACO e USDA");
}

console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
process.exit(falhas ? 1 : 0);
