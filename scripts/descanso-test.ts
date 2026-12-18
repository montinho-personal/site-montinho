/**
 * Trava o comportamento da Calculadora de Descanso Entre Séries:
 * os quatro casos do briefing, a coerência de RIR e de demanda em TODAS as
 * combinações, e a busca de exercícios.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LIMITES, calcula, calculaRapido, ESFORCO_PARA_RIR, encontraExercicio, explica, fmtFaixa, fmtTempo, minutosDeDescanso, type Demanda, type FaixaReps, type Objetivo, type Rir } from "../lib/descanso";

let falhas = 0;
const t = (nome: string, fn: () => void) => { try { fn(); console.log("  ok    ", nome); } catch (e) { falhas++; console.log("  FALHOU", nome, (e as Error).message); } };

t("lateral 15 reps RIR 2 → 1:00–2:00", () => assert.equal(fmtFaixa(calcula({ objetivo: "hipertrofia", demanda: "isolador", reps: "11-15", rir: 2 })), "1:00–2:00"));
t("agachamento 8 reps RIR 1 → 2:30–4:00", () => assert.equal(fmtFaixa(calcula({ objetivo: "hipertrofia", demanda: "muito_exigente", reps: "7-10", rir: 1 })), "2:30–4:00"));
t("supino força 3 reps RIR 1 → 3:00–5:00", () => assert.equal(fmtFaixa(calcula({ objetivo: "forca", demanda: "composto_pesado", reps: "1-3", rir: 1 })), "3:00–5:00"));
t("rosca 10 reps RIR 0 → 1:30–2:30", () => assert.equal(fmtFaixa(calcula({ objetivo: "hipertrofia", demanda: "isolador", reps: "7-10", rir: 0 })), "1:30–2:30"));
t("rosca RIR 4 abaixo de rosca RIR 0", () => {
  const a = calcula({ objetivo: "hipertrofia", demanda: "isolador", reps: "11-15", rir: 4 });
  const b = calcula({ objetivo: "hipertrofia", demanda: "isolador", reps: "11-15", rir: 0 });
  assert.ok(a.max < b.max && a.min <= b.min);
});

const OBJ: Objetivo[] = ["hipertrofia", "forca", "resistencia", "potencia"];
const DEM: Demanda[] = ["isolador", "composto_moderado", "composto_pesado", "muito_exigente"];
const REPS: FaixaReps[] = ["1-3", "4-6", "7-10", "11-15", "16+"];
const RIRS: Rir[] = [4, 3, 2, 1, 0];

t("menos RIR nunca dá menos descanso (todas as combinações)", () => {
  for (const o of OBJ) for (const d of DEM) for (const r of REPS) for (let i = 1; i < RIRS.length; i++) {
    const a = calcula({ objetivo: o, demanda: d, reps: r, rir: RIRS[i - 1] });
    const b = calcula({ objetivo: o, demanda: d, reps: r, rir: RIRS[i] });
    assert.ok(b.min >= a.min && b.max >= a.max, `${o} ${d} ${r} RIR ${RIRS[i]}`);
  }
});
t("exercício mais exigente nunca dá menos descanso", () => {
  for (const o of OBJ) for (const r of REPS) for (const rir of RIRS) for (let i = 1; i < DEM.length; i++) {
    const a = calcula({ objetivo: o, demanda: DEM[i - 1], reps: r, rir });
    const b = calcula({ objetivo: o, demanda: DEM[i], reps: r, rir });
    assert.ok(b.min >= a.min && b.max >= a.max, `${o} ${DEM[i]} ${r} ${rir}`);
  }
});
t("faixas em blocos de 30 s, mínimo < máximo, início dentro", () => {
  for (const o of OBJ) for (const d of DEM) for (const r of REPS) for (const rir of RIRS) for (const x of ["iniciante", "intermediario", "avancado"] as const) {
    const v = calcula({ objetivo: o, demanda: d, reps: r, rir, experiencia: x });
    assert.ok(v.min % 30 === 0 && v.max % 30 === 0 && v.inicio % 30 === 0 && v.min < v.max && v.inicio >= v.min && v.inicio <= v.max, JSON.stringify(v));
  }
});
t("hipertrofia nunca sugere menos de 1 minuto", () => {
  for (const d of DEM) for (const r of REPS) for (const rir of RIRS) assert.ok(calcula({ objetivo: "hipertrofia", demanda: d, reps: r, rir }).min >= 60);
});
t("busca: supino, agachamento, leg press, rosca, lateral, extensora", () => {
  assert.equal(encontraExercicio("supino reto")?.nome, "Supino reto");
  assert.equal(encontraExercicio("Agachamento")?.nome, "Agachamento livre");
  assert.equal(encontraExercicio("leg press 45")?.nome, "Leg press");
  assert.equal(encontraExercicio("rosca direta")?.demanda, "isolador");
  assert.equal(encontraExercicio("elevação lateral")?.nome, "Elevação lateral");
  assert.equal(encontraExercicio("cadeira extensora")?.demanda, "isolador");
  assert.equal(encontraExercicio("xyz"), null);
});
t("explicação do isolador na falha é gramatical", () => assert.match(explica({ objetivo: "hipertrofia", demanda: "isolador", reps: "7-10", rir: 0 }, "Rosca direta"), /^Apesar de rosca direta ser um isolador/));
t("explicações sem vírgula solta nem ponto duplo", () => { for (const d of ["isolador", "composto_moderado", "composto_pesado", "muito_exigente"] as const) for (const r of [0, 1, 2, 3, 4] as const) { const x = explica({ objetivo: "hipertrofia", demanda: d, reps: "7-10", rir: r }, "X"); assert.ok(!/,\.|\.\.|  /.test(x), x); } });
t("20 séries × 2 min ≈ 40 min de intervalo", () => assert.equal(minutosDeDescanso(20, 2), 40));

/* Auditoria de 18/12. */
t("isolador em força não diz 'descanso mais curto tende a ser suficiente' para 2:00–3:00", () => {
  const x = explica({ objetivo: "forca", demanda: "isolador", reps: "4-6", rir: 2 }, "Rosca direta");
  assert.ok(!/mais curto tende a ser suficiente/.test(x) && /piso do objetivo/.test(x), x);
});
t("composto pesado não fala em 'carga alta' (vale para 16+ reps)", () => assert.ok(!/carga alta/.test(explica({ objetivo: "hipertrofia", demanda: "composto_pesado", reps: "16+", rir: 2 }))));
t("nenhuma combinação passa do teto nem do piso do objetivo", () => {
  for (const o of ["hipertrofia", "forca", "resistencia", "potencia"] as Objetivo[])
    for (const d of ["muito_exigente", "composto_pesado", "composto_moderado", "isolador"] as Demanda[])
      for (const r of ["1-3", "4-6", "7-10", "11-15", "16+"] as FaixaReps[])
        for (const rir of [0, 1, 2, 3, 4] as Rir[])
          for (const x of [undefined, "iniciante", "intermediario", "avancado"] as const) {
            const res = calcula({ objetivo: o, demanda: d, reps: r, rir, experiencia: x });
            const [lo, hi] = LIMITES[o];
            assert.ok(res.min >= lo && res.max <= hi && res.max >= res.min + 30 && res.inicio >= res.min && res.inicio <= res.max, `${o} ${d} ${r} ${rir} ${x}: ${fmtFaixa(res)}`);
          }
});
t("resistência, composto muito exigente, RIR 0 fica em 1:30–2:00 (era 2:00–2:30, acima do teto)", () =>
  assert.equal(fmtFaixa(calcula({ objetivo: "resistencia", demanda: "muito_exigente", reps: "7-10", rir: 0 })), "1:30–2:00"));
t("'Muito difícil' tem o mesmo RIR nos dois modos", () => {
  const rapido = calculaRapido("composto_pesado", "muito_dificil");
  const completo = calcula({ objetivo: "hipertrofia", demanda: "muito_exigente", reps: "7-10", rir: ESFORCO_PARA_RIR.muito_dificil });
  assert.equal(fmtFaixa(rapido), fmtFaixa(completo));
});
t("fmtTempo nunca mostra :60", () => { assert.equal(fmtTempo(59.6), "1:00"); assert.equal(fmtTempo(119.5), "2:00"); assert.equal(fmtTempo(90), "1:30"); });
{
  const comp = readFileSync("components/descanso/CalculadoraDescanso.tsx", "utf8");
  t("aria-live do resultado só no resumo curto", () => assert.ok(/sr-only" aria-live="polite" data-testid="resumo-descanso"/.test(comp) && !/ref=\{resRef\} aria-live/.test(comp)));
  t("o bipe reaproveita o contexto de áudio criado no toque", () => assert.ok(/preparaAudio/.test(comp) && !/const ctx = new Ctx\(\)/.test(comp)));
  t("+30s rodando tem teto de 10 min", () => assert.ok(/Date\.now\(\) \+ 600_000/.test(comp)));
  t("explicação não usa o nome do exercício quando a pessoa trocou a categoria", () => assert.ok(/demanda === null \? exercicio\?\.nome : undefined/.test(comp)));
  t("plural de séries e minutos", () => assert.ok(/nSeries === 1 \? "série" : "séries"/.test(comp) && /minutosTreino === 1 \? "minuto" : "minutos"/.test(comp)));
  t("o resultado rola para a vista quando nasce fora da tela", () => assert.ok(/el\.scrollIntoView/.test(comp) && /tinhaResultado/.test(comp)));
  t("sem a frase da frequência cardíaca sem fonte", () => assert.ok(!/frequência cardíaca volta antes/.test(comp)));
  t("modo rápido não chama o muito exigente de 'Composto pesado'", () => assert.ok(/"composto_pesado", "Composto muito exigente"/.test(comp)));
}

console.log(falhas ? `\n${falhas} TESTE(S) FALHARAM` : "\nTODOS OS TESTES PASSARAM");
process.exit(falhas ? 1 : 0);
