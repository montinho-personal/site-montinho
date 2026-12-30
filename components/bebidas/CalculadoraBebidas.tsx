"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Compartilhar from "@/components/share/Compartilhar";
import PosResultado from "@/components/ferramentas/PosResultado";
import { trackEvent, trackOncePerSession } from "@/lib/analytics";
import {
  ACUCAR_MAX,
  BEBIDAS,
  DOSES_PESADO,
  DOSE_PADRAO_G,
  FONTE_MS_ALCOOL,
  ML_MAX,
  ML_MIN,
  NOTA_ESTIMATIVA,
  NOTA_SEGURANCA,
  PESO_REFERENCIA,
  QTD_MAX,
  TEOR_MAX,
  VD_REFERENCIA_KCAL,
  acucarValido,
  fmtGramas,
  fmtKcal,
  fmtNum,
  formataMinutos,
  kcalPersonalizada,
  minutosCaminhada,
  mlValido,
  parseNumero,
  pctReferencia,
  soma,
  teorValido,
  volumeAlto,
  type BebidaId,
  type Quantidades,
} from "@/lib/bebidas";

/**
 * A Calculadora de Calorias de Bebidas.
 *
 * UMA PERGUNTA SÓ: QUANTO DEU
 *
 * A pessoa marca quantas de cada bebida e o total aparece na hora, sem
 * botão de calcular. A linha "outra bebida" é para quem tem o rótulo na
 * mão: volume, teor alcoólico e, se quiser, o açúcar.
 *
 * PRIVACIDADE
 *
 * Nada sai do navegador sozinho; os eventos registram uso, nunca quantidade.
 * As bebidas e as kcal só vão embora se a pessoa compartilhar ou abrir o
 * WhatsApp, e a tela diz isso.
 */

const h = { fontFamily: "var(--font-titulo), Georgia, serif" } as const;
const ln = "underline underline-offset-2 decoration-1 hover:text-white transition-colors";
const campo =
  "bg-black border border-white/25 focus:border-[#BA9E50] text-white text-xl font-bold px-3 py-2.5 outline-none transition-colors";
const botaoQtd =
  "w-11 h-11 border border-white/25 text-white text-xl font-bold hover:border-[#BA9E50] disabled:opacity-30 disabled:hover:border-white/25 transition-colors";

const GRUPOS: { id: (typeof BEBIDAS)[number]["grupo"]; rotulo: string }[] = [
  { id: "cerveja", rotulo: "Cerveja e chope" },
  { id: "vinho", rotulo: "Vinho e espumante" },
  { id: "destilado", rotulo: "Destilados" },
  { id: "drink", rotulo: "Drinks" },
];

function Contador({ id, nome, valor, onChange }: { id: string; nome: string; valor: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-2 shrink-0" role="group" aria-label={`Quantidade de ${nome}`}>
      <button type="button" className={botaoQtd} aria-label={`Menos uma: ${nome}`} disabled={valor <= 0} onClick={() => onChange(valor - 1)}>
        −
      </button>
      <output id={id} className="w-8 text-center text-white text-lg font-bold tabular-nums" aria-live="off">
        {valor}
      </output>
      <button type="button" className={botaoQtd} aria-label={`Mais uma: ${nome}`} disabled={valor >= QTD_MAX} onClick={() => onChange(valor + 1)}>
        +
      </button>
    </div>
  );
}

export default function CalculadoraBebidas({ placement }: { placement: string }) {
  const [qtds, setQtds] = useState<Quantidades>({});
  const [mostrarOutra, setMostrarOutra] = useState(false);
  const [mlTexto, setMlTexto] = useState("");
  const [teorTexto, setTeorTexto] = useState("");
  const [acucarTexto, setAcucarTexto] = useState("");
  const [qtdOutra, setQtdOutra] = useState(0);
  const [mostrarMetodo, setMostrarMetodo] = useState(false);

  const raiz = useRef<HTMLDivElement>(null);
  const jaUsou = useRef(false);

  const ml = parseNumero(mlTexto);
  const teor = parseNumero(teorTexto);
  const acucar = acucarTexto.trim() === "" ? 0 : parseNumero(acucarTexto);
  const outraOk = mlValido(ml) && teorValido(teor) && acucarValido(acucar);
  const outra = outraOk ? { p: { ml, teorPct: teor, acucarGL: acucar }, qtd: qtdOutra } : null;
  const outraPorDose = outraOk ? kcalPersonalizada({ ml, teorPct: teor, acucarGL: acucar }) : null;

  const r = soma(qtds, outra);
  const temResultado = r.doses > 0;
  const minutos = minutosCaminhada(r.kcal);
  const dosesPadrao = r.alcoolG / DOSE_PADRAO_G;
  const outraFora = qtdOutra > 0 && !outraOk;

  /*
   * O pós-resultado espera a pessoa parar de marcar: ele registra a faixa
   * uma vez por sessão, e no primeiro toque a faixa ainda não quer dizer nada.
   */
  const [parou, setParou] = useState(false);
  useEffect(() => {
    if (!temResultado) return;
    const t = window.setTimeout(() => setParou(true), 3000);
    return () => window.clearTimeout(t);
  }, [temResultado, r.kcal]);

  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          trackOncePerSession("drinks_calculator_view", { placement });
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [placement]);

  useEffect(() => {
    if (temResultado && !jaUsou.current) {
      jaUsou.current = true;
      trackEvent("drinks_calculator_use", { placement });
    }
  }, [temResultado, placement]);

  const muda = (id: BebidaId, v: number) => setQtds((q) => ({ ...q, [id]: Math.max(0, Math.min(QTD_MAX, v)) }));
  const zera = () => {
    setQtds({});
    setQtdOutra(0);
    setMlTexto("");
    setTeorTexto("");
    setAcucarTexto("");
    setMostrarOutra(false);
    trackEvent("drinks_calculator_reset", { placement });
  };

  const resumoWhats = temResultado ? `${r.doses} ${r.doses === 1 ? "bebida" : "bebidas"} ≈ ${fmtKcal(r.kcal)} kcal` : null;
  const linhasShare = temResultado
    ? [...r.linhas.map((l) => `${l.qtd}× ${l.rotulo}`), `≈ ${fmtKcal(r.kcal)} kcal no total`]
    : [];
  const idc = (s: string) => `${s}-beb-${placement}`;

  return (
    <div
      ref={raiz}
      className="border border-white/15 bg-gradient-to-b from-white/[0.05] to-transparent p-5 sm:p-8 relative"
      data-testid="calculadora-bebidas"
    >
      <div className="absolute top-0 left-0 h-[2px] w-16" style={{ background: "#BA9E50" }} aria-hidden="true" />
      <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "#BA9E50" }}>
        Gratuita · só sai do navegador se você compartilhar
      </p>
      <h2 className="text-white font-bold text-2xl sm:text-3xl leading-tight mb-2" style={h}>
        O que você bebeu (ou vai beber)?
      </h2>
      <p className="text-gray-400 text-sm mb-6">Marque quantas de cada uma. O total aparece embaixo, na hora.</p>

      <div className="space-y-6 mb-6">
        {GRUPOS.map((g) => (
          <fieldset key={g.id}>
            <legend className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-400 mb-2">{g.rotulo}</legend>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {BEBIDAS.filter((b) => b.grupo === g.id).map((b) => {
                const nome = `${b.nome}, ${b.dose}`;
                return (
                  <li key={b.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-white text-sm sm:text-base font-medium leading-snug">{b.nome}</p>
                      <p className="text-gray-400 text-xs sm:text-sm">
                        {b.dose} · ≈ {Math.round(b.kcal).toLocaleString("pt-BR")} kcal
                      </p>
                    </div>
                    <Contador id={idc(b.id)} nome={nome} valor={qtds[b.id] ?? 0} onChange={(v) => muda(b.id, v)} />
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}

        <div>
          <button
            type="button"
            aria-expanded={mostrarOutra}
            onClick={() => {
              if (!mostrarOutra) trackEvent("drinks_custom_open", { placement });
              setMostrarOutra(!mostrarOutra);
            }}
            className="text-white text-sm font-semibold underline underline-offset-4 decoration-1 hover:opacity-80 transition-opacity min-h-[44px]"
            style={{ textDecorationColor: "#BA9E50" }}
          >
            {mostrarOutra ? "Fechar outra bebida" : "+ Outra bebida, pelo rótulo"}
          </button>
          {mostrarOutra && (
            <div className="mt-3 border border-white/15 p-4">
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div>
                  <label htmlFor={idc("ml")} className="block text-gray-300 text-xs font-medium mb-1.5">Volume (ml)</label>
                  <input id={idc("ml")} type="text" inputMode="decimal" autoComplete="off" placeholder="350" value={mlTexto}
                    onChange={(e) => setMlTexto(e.target.value)} aria-invalid={mlTexto.trim() !== "" && !mlValido(ml)} className={`w-full ${campo}`} />
                </div>
                <div>
                  <label htmlFor={idc("teor")} className="block text-gray-300 text-xs font-medium mb-1.5">Álcool (%)</label>
                  <input id={idc("teor")} type="text" inputMode="decimal" autoComplete="off" placeholder="5" value={teorTexto}
                    onChange={(e) => setTeorTexto(e.target.value)} aria-invalid={teorTexto.trim() !== "" && !teorValido(teor)} className={`w-full ${campo}`} />
                </div>
                <div>
                  <label htmlFor={idc("acucar")} className="block text-gray-300 text-xs font-medium mb-1.5">Carboidrato (g/L)</label>
                  <input id={idc("acucar")} type="text" inputMode="decimal" autoComplete="off" placeholder="0" value={acucarTexto}
                    onChange={(e) => setAcucarTexto(e.target.value)} aria-invalid={!acucarValido(acucar)} className={`w-full ${campo}`} />
                </div>
              </div>
              <p className="text-gray-400 text-xs mb-3 min-h-[16px]" aria-live="polite">
                {mlTexto.trim() === "" && teorTexto.trim() === ""
                  ? "O teor alcoólico está no rótulo (\"% vol\"). O carboidrato, com o açúcar, está na tabela nutricional: se ela for por 100 ml, multiplique por 10."
                  : mlTexto.trim() === ""
                    ? "Falta o volume, em ml."
                  : !mlValido(ml)
                    ? `Confira o volume (entre ${ML_MIN} e ${fmtNum(ML_MAX, 0)} ml).`
                    : teorTexto.trim() === ""
                      ? "Falta o teor alcoólico (% vol)."
                    : !teorValido(teor)
                      ? `Confira o teor alcoólico (de 0 a ${TEOR_MAX}%).`
                      : !acucarValido(acucar)
                        ? `Confira o carboidrato (de 0 a ${ACUCAR_MAX} g por litro).`
                        : outraPorDose
                          ? `Cada uma: ≈ ${Math.round(outraPorDose.kcal).toLocaleString("pt-BR")} kcal${acucarTexto.trim() === "" ? ", só do álcool. Sem o carboidrato, a conta de cerveja e de drinks doces sai baixa" : ""}.`
                          : ""}
              </p>
              <div className="flex items-center justify-between gap-3">
                <span className="text-gray-300 text-sm">Quantas?</span>
                <Contador id={idc("qtd-outra")} nome="outra bebida" valor={qtdOutra} onChange={(v) => setQtdOutra(Math.max(0, Math.min(QTD_MAX, v)))} />
              </div>
            </div>
          )}
        </div>
      </div>

      {outraFora && (
        <p className="text-gray-300 text-sm mb-4" role="status">
          A &quot;outra bebida&quot; ainda não entrou no total: confira o volume e o teor dela.
        </p>
      )}

      <div aria-live="polite" data-testid="resultado-bebidas">
        {!temResultado ? (
          <p className="text-gray-400 text-sm border-t border-white/10 pt-5">Marque pelo menos uma bebida para ver o total.</p>
        ) : (
          <div className="border-t border-white/10 pt-6">
            <p className="text-gray-400 text-sm mb-1">
              {r.doses} {r.doses === 1 ? "bebida soma" : "bebidas somam"}
            </p>
            <p className="text-white font-bold text-4xl sm:text-5xl leading-none mb-2 tabular-nums" style={h}>
              ≈ {fmtKcal(r.kcal)} <span className="text-2xl sm:text-3xl">kcal</span>
            </p>
            <p className="text-gray-300 text-sm mb-2">
              e cerca de <strong className="text-white">{fmtGramas(r.alcoolG)} g de álcool</strong>
              {r.alcoolG > 0 && <>, ou {fmtNum(dosesPadrao)} {dosesPadrao >= 1.95 ? "doses-padrão" : "dose-padrão"} de {DOSE_PADRAO_G} g</>}.
            </p>
            {r.alcoolG > 0 && (
              <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-2xl" data-testid="alerta-alcool">
                Para o{" "}
                <a href={FONTE_MS_ALCOOL.url} target="_blank" rel="noopener noreferrer" className={ln}>Ministério da Saúde</a>, não
                existe nível seguro de consumo.
                {dosesPadrao >= DOSES_PESADO && (
                  <strong className="text-white">
                    {" "}Numa única ocasião, 4 ou mais doses para mulheres e 5 ou mais para homens já é consumo pesado, que aumenta
                    muito os riscos. Se alguém que bebeu não acorda ou respira mal, ligue 192 (SAMU).
                  </strong>
                )}
              </p>
            )}

            <ul className="text-sm text-gray-300 space-y-1 mb-5">
              {r.linhas.map((l) => (
                <li key={l.rotulo} className="flex justify-between gap-3">
                  <span>{l.qtd}× {l.rotulo}</span>
                  <span className="text-white tabular-nums shrink-0">≈ {Math.round(l.kcal).toLocaleString("pt-BR")} kcal</span>
                </li>
              ))}
              <li className="text-gray-400 text-xs pt-1">O total aparece arredondado de 5 em 5 kcal.</li>
            </ul>

            <div className="grid gap-3 sm:grid-cols-2 mb-5">
              <div className="border border-white/15 p-4">
                <p className="text-white font-semibold text-lg tabular-nums">{pctReferencia(r.kcal)}%</p>
                <p className="text-gray-400 text-sm">das {VD_REFERENCIA_KCAL.toLocaleString("pt-BR")} kcal de referência dos rótulos</p>
              </div>
              <div className="border border-white/15 p-4">
                <p className="text-white font-semibold text-lg">{formataMinutos(minutos)}</p>
                <p className="text-gray-400 text-sm">de caminhada moderada têm o mesmo gasto, numa pessoa de {PESO_REFERENCIA} kg. É só para dar tamanho ao número, não para &quot;pagar&quot; a bebida.</p>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed mb-5 max-w-2xl">{NOTA_ESTIMATIVA}</p>

            <div className="border-t border-white/10 pt-5 mb-6">
              <button
                type="button"
                aria-expanded={mostrarMetodo}
                onClick={() => {
                  if (!mostrarMetodo) trackEvent("drinks_methodology_open", { placement });
                  setMostrarMetodo(!mostrarMetodo);
                }}
                className="text-white text-sm font-semibold underline underline-offset-4 decoration-1 hover:opacity-80 transition-opacity min-h-[44px]"
                style={{ textDecorationColor: "#BA9E50" }}
              >
                Como calculamos
              </button>
              {mostrarMetodo && (
                <div className="mt-4 space-y-3 text-gray-300 text-sm leading-relaxed max-w-2xl">
                  <p>
                    Cerveja e cachaça vêm da Tabela Brasileira de Composição de Alimentos (TACO). Vinho, espumante e destilados
                    saem da conta da Anvisa: <span className="text-white">teor (%) × 0,789 × 7 + carboidrato (g/L) ÷ 10 × 4</span> dá as
                    kcal em 100 ml, porque o álcool tem 7 kcal por grama e o carboidrato, 4.
                  </p>
                  <ul className="space-y-1">
                    {BEBIDAS.filter((b) => (qtds[b.id] ?? 0) > 0).map((b) => (
                      <li key={b.id}>
                        <span className="text-white">{b.nome}, {b.dose}:</span> {b.origem}.
                      </li>
                    ))}
                  </ul>
                  <p>
                    A caminhada é a moderada do Compêndio de Atividades Físicas (3,8 METs), para {PESO_REFERENCIA} kg:
                    3,8 × 3,5 × {PESO_REFERENCIA} ÷ 200 = 4,66 kcal por minuto, já com o gasto de repouso dentro.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Compartilhar contexto="tool-result" titulo="Calculadora de Calorias de Bebidas" caminho="/ferramentas/calculadora-calorias-bebidas"
                local="tool_result" ferramenta="bebidas" resultado={linhasShare} gancho="Somei as calorias das minhas bebidas:" aparencia="solido" />
              <button type="button" onClick={zera}
                className="text-gray-300 hover:text-white text-sm underline underline-offset-4 decoration-1 transition-colors min-h-[44px]" style={{ textDecorationColor: "#BA9E50" }}>
                Zerar
              </button>
              {placement !== "calculadora-calorias-bebidas" && (
                <Link href="/ferramentas/calculadora-calorias-bebidas" onClick={() => trackEvent("drinks_tool_click", { placement })}
                  className="text-gray-300 hover:text-white text-sm underline underline-offset-4 decoration-1 transition-colors inline-flex items-center min-h-[44px]" style={{ textDecorationColor: "#BA9E50" }}>
                  Ver a calculadora completa →
                </Link>
              )}
            </div>

            {parou && <PosResultado ferramenta="bebidas" categoria={volumeAlto(r.kcal) ? "volume_alto" : "padrao"} resumo={resumoWhats} placement={placement} fechamento />}
          </div>
        )}
      </div>

      <p className="text-gray-500 text-xs leading-relaxed mt-5 max-w-2xl">
        {NOTA_SEGURANCA}{" "}
        <Link href="/blog/alcool-e-emagrecimento" className={ln}>Entenda o que o álcool faz no emagrecimento</Link>.
      </p>
    </div>
  );
}
