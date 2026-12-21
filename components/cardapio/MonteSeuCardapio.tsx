"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent, trackOncePerSession } from "@/lib/analytics";
import { PONTE, consomeNumero } from "@/lib/ferramentas/ponte";
import { ancoraNoTopo } from "@/lib/ferramentas/ancora";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { KCAL_MIN, KCAL_MAX, PESO_MIN, PESO_MAX, normalizaNumero } from "@/lib/macros";
import {
  ALIMENTOS_CARDAPIO,
  ALIMENTO_CARDAPIO_POR_ID,
  RESTRICOES,
  nutrientes,
  permitido,
  rotuloPorcao,
  type Dieta,
  type Momento,
  type Restricao,
} from "@/lib/cardapio/alimentos";
import {
  AVISO_EDUCACIONAL,
  buildCardapioWhatsApp,
  DIAS_SEMANA,
  KCAL_MIN_CARDAPIO,
  KCAL_MAX_CARDAPIO,
  TOLERANCIA_KCAL,
  MENSAGEM_FALTA_GORDURA,
  MENSAGEM_META_BAIXA,
  NOTA_TOLERANCIA,
  NOTA_MACROS_KCAL,
  OBJETIVOS,
  ORIENTACAO_ESPECIAL,
  ORIENTACAO_POR_SITUACAO,
  CONVITE_SIMULACAO,
  LEMBRETE_SITUACAO_ESPECIAL,
  PERFIS_REFEICAO,
  REFEICOES_SUGERIDAS,
  SEM_ALTERNATIVA,
  SEM_VARIACAO,
  SITUACOES_ESPECIAIS,
  alternativas,
  excluiItem,
  ajustaPorcao,
  adicionaItem,
  definePeso,
  gramasMax,
  GRAMAS_MIN,
  opcoesParaAdicionar,
  diferencaTotais,
  geraCardapio,
  proximaVersao,
  geraSemana,
  listaDeCompras,
  porQueAssim,
  sugestoesGordura,
  validaCardapio,
  totalDia,
  totalRefeicao,
  type CardapioDia,
  type Metas,
  type Objetivo,
  type PedidoCardapio,
  type Variedade,
} from "@/lib/cardapio/motor";

/**
 * Monte seu Cardápio — o componente.
 *
 * Wizard de uma decisão por tela, porque a ferramenta vive no celular: cada
 * etapa cabe numa tela de 360px sem rolar, com botões grandes e quase nada
 * digitável. A barra de progresso e o voltar existem porque abandono no
 * meio é o modo de falha número um de qualquer wizard.
 *
 * Toda a geração vem do motor determinístico em lib/cardapio — o componente
 * não sabe uma caloria. As respostas ficam no aparelho (localStorage,
 * declarado na tela, com botão de recomeçar); os eventos de analytics
 * registram funil, nunca resposta.
 */

const h = { fontFamily: "var(--font-titulo), Georgia, serif" } as const;
const CHAVE = "montinho:cardapio:v1";

type Etapa =
  | "seguranca"
  | "objetivo"
  | "metas"
  | "refeicoes"
  | "dieta"
  | "restricoes"
  | "habituais"
  | "resultado";

const ORDEM: Etapa[] = ["seguranca", "objetivo", "metas", "refeicoes", "dieta", "restricoes", "habituais", "resultado"];

interface Estado {
  etapa: Etapa;
  situacoes: string[];
  objetivo: Objetivo | null;
  kcalTexto: string;
  pesoTexto: string;
  refeicoes: number | null;
  dieta: Dieta | null;
  restricoes: Restricao[];
  habituais: Partial<Record<Momento, string[]>>;
  /** Índice do momento sendo perguntado dentro da etapa "habituais". */
  momentoIdx: number;
  /**
   * A pessoa marcou uma situação que pede acompanhamento e, depois de ler a
   * orientação, escolheu ver a simulação assim mesmo. Consentimento
   * informado — não um checkbox escondido.
   */
  consentiu: boolean;
}

const INICIAL: Estado = {
  etapa: "seguranca",
  situacoes: [],
  objetivo: null,
  kcalTexto: "",
  pesoTexto: "",
  refeicoes: null,
  dieta: null,
  restricoes: [],
  habituais: {},
  momentoIdx: 0,
  consentiu: false,
};

export default function MonteSeuCardapio({ placement }: { placement: string }) {
  const [e, setE] = useState<Estado>(INICIAL);
  const [carregado, setCarregado] = useState(false);
  const [veioDeFora, setVeioDeFora] = useState(false);
  const [cardapio, setCardapio] = useState<CardapioDia | null>(null);
  const [trocando, setTrocando] = useState<string | null>(null);
  /** Refeição com a lista de "adicionar alimento" aberta, e o filtro digitado. */
  const [adicionando, setAdicionando] = useState<number | null>(null);
  const [buscaAdicionar, setBuscaAdicionar] = useState("");
  /** Gramas sendo digitadas num item (chave = refeição-alimento). Só vale enquanto o campo está em foco. */
  const [gramasDigitadas, setGramasDigitadas] = useState<{ chave: string; valor: string } | null>(null);
  /**
   * A última mudança feita na mão (trocar, adicionar, mais/menos, excluir):
   * em qual refeição, o que foi e como estava o dia antes. É o que alimenta
   * o quadro que aparece embaixo da refeição mexida.
   */
  const [mudanca, setMudanca] = useState<{ ri: number; rotulo: string; antes: Metas } | null>(null);
  const [variedade, setVariedade] = useState<Variedade | null>(null);
  const [comprados, setComprados] = useState<string[]>([]);
  const [metodoAberto, setMetodoAberto] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [semVariacao, setSemVariacao] = useState(false);

  const raiz = useRef<HTMLDivElement>(null);
  const jaComecou = useRef(false);

  /**
   * A refeição mexida fica parada na tela.
   *
   * Toda mudança feita na mão muda a altura de coisas que não são a refeição
   * mexida: o quadro de mudança sai de uma refeição e aparece em outra, o
   * aviso de meta aparece ou some lá em cima. No celular, isso subia a página
   * inteira (o quadro tem uns 350 px) e o botão que a pessoa acabou de tocar
   * saía de baixo do dedo: parecia que a página rolava sozinha para outro
   * lugar. Pedido do Montinho, 21/10/2026.
   *
   * Antes de mudar, guardamos onde a refeição estava; depois de desenhar, e
   * antes de pintar, devolvemos a página para esse ponto.
   */
  const telaFixa = useRef<{ el: HTMLElement; topo: number } | null>(null);
  function seguraTela(origem: Element | null) {
    const el = origem?.closest<HTMLElement>("[data-refeicao]");
    if (el) telaFixa.current = { el, topo: el.getBoundingClientRect().top };
  }

  /* Restaura respostas + consome a ponte (déficit/macros → cardápio). */
  useEffect(() => {
    let restaurado: Estado | null = null;
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (bruto) restaurado = { ...INICIAL, ...JSON.parse(bruto), etapa: JSON.parse(bruto).etapa ?? "seguranca" };
    } catch {
      /* storage bloqueado: começa do zero. */
    }
    const kcal = consomeNumero(PONTE.kcal, KCAL_MIN, KCAL_MAX);
    const peso = consomeNumero(PONTE.peso, PESO_MIN, PESO_MAX);
    if (kcal !== null || peso !== null) {
      const anterior = restaurado ?? INICIAL;
      restaurado = {
        ...anterior,
        kcalTexto: kcal !== null ? String(kcal) : anterior.kcalTexto,
        pesoTexto: peso !== null ? String(peso).replace(".", ",") : anterior.pesoTexto,
        /*
         * Quem chega pela ponte veio de OUTRA calculadora com números novos e
         * quer um cardápio novo — não o de semana passada. Como o estado
         * salvo guarda a etapa, quem já tinha terminado uma vez voltava com
         * etapa="resultado": o efeito de regeneração rodava na hora e a
         * pessoa caía direto no cardápio pronto, sem ver nenhuma pergunta,
         * inclusive a de hábitos, que é a que mais muda o resultado.
         *
         * A ponte entrega exatamente o que a etapa "metas" perguntaria, e só
         * isso. As respostas seguintes continuam salvas, mas precisam ser
         * reconfirmadas contra a meta nova, então o wizard retoma na etapa
         * seguinte a metas em vez de pular para o fim.
         *
         * Só mexemos em quem estava no fim: quem parou no meio continua de
         * onde parou, com os números novos já preenchidos.
         */
        etapa: anterior.etapa === "resultado" ? ORDEM[ORDEM.indexOf("metas") + 1] : anterior.etapa,
        momentoIdx: anterior.etapa === "resultado" ? 0 : anterior.momentoIdx,
      };
      setVeioDeFora(true);
    }
    if (restaurado) setE(restaurado);
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try {
      localStorage.setItem(CHAVE, JSON.stringify(e));
    } catch {
      /* sem storage, segue na sessão. */
    }
  }, [e, carregado]);


  /**
   * Toda mudança de etapa reancora a ferramenta. É o que impede o clique em
   * "recomeçar" (feito no fim de uma tela longa) de largar a pessoa no texto
   * editorial que vem depois do card, quando o wizard encolhe de volta para
   * a primeira pergunta.
   *
   * A primeira execução é ignorada: ela acontece na restauração do estado
   * salvo, com a página recém-carregada, e rolar ali seria sequestrar a
   * entrada de quem só abriu o link.
   */
  const primeiraAncora = useRef(true);
  useEffect(() => {
    if (!carregado) return;
    if (primeiraAncora.current) {
      primeiraAncora.current = false;
      return;
    }
    ancoraNoTopo(raiz.current);
  }, [carregado, e.etapa, e.momentoIdx]);

  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (es) => {
        if (es.some((x) => x.isIntersecting)) {
          trackOncePerSession("meal_planner_view", { placement });
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [placement]);

  const marcaInicio = () => {
    if (!jaComecou.current) {
      jaComecou.current = true;
      trackEvent("meal_planner_start", { placement });
    }
  };

  const kcal = useMemo(() => normalizaNumero(e.kcalTexto), [e.kcalTexto]);
  const peso = useMemo(() => normalizaNumero(e.pesoTexto), [e.pesoTexto]);
  const kcalOk = kcal !== null && kcal >= KCAL_MIN_CARDAPIO && kcal <= KCAL_MAX_CARDAPIO;
  const kcalBaixa = kcal !== null && kcal >= KCAL_MIN && kcal < KCAL_MIN_CARDAPIO;
  const pesoOk = peso !== null && peso >= PESO_MIN && peso <= PESO_MAX;

  const perfil = PERFIS_REFEICAO[e.refeicoes ?? REFEICOES_SUGERIDAS];
  /** Ceia não pergunta hábito — o motor resolve com lácteo/fruta. */
  const momentosPerguntaveis = perfil.map((p) => p.momento).filter((m) => m !== "ceia");

  const pedido: PedidoCardapio | null =
    kcalOk && pesoOk && e.objetivo && e.refeicoes && e.dieta
      ? {
          metaKcal: kcal!,
          pesoKg: peso!,
          objetivo: e.objetivo,
          refeicoes: e.refeicoes,
          dieta: e.dieta,
          restricoes: e.restricoes,
          habituais: e.habituais,
        }
      : null;

  /**
   * Volta do "resultado" depois de recarregar a página.
   *
   * As RESPOSTAS são salvas; o cardápio gerado não é (ele é derivado — e
   * guardar comida sugerida em localStorage seria guardar dado alimentar
   * sem precisar). Quem fechava a aba na tela de resultado voltava com
   * etapa="resultado" e cardapio=null: nenhum bloco casava, e a ferramenta
   * aparecia vazia, só com o aviso no rodapé. Era o pior sintoma possível —
   * parecia site quebrado, não estado perdido.
   *
   * Com as respostas completas, regeneramos (o motor é determinístico: sai
   * o mesmo cardápio de antes). Sem elas, devolvemos a pessoa à última
   * pergunta em vez de deixar a tela em branco.
   */
  useEffect(() => {
    if (!carregado || e.etapa !== "resultado" || cardapio) return;
    if (pedido) gerar(pedido);
    else setE((a) => ({ ...a, etapa: "habituais", momentoIdx: 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregado, e.etapa, cardapio, pedido]);

  useLayoutEffect(() => {
    const f = telaFixa.current;
    telaFixa.current = null;
    if (!f || !f.el.isConnected) return;
    const desvio = f.el.getBoundingClientRect().top - f.topo;
    if (Math.abs(desvio) > 1) window.scrollBy({ top: desvio, behavior: "instant" });
  }, [cardapio, mudanca, trocando, adicionando]);

  function marcaMudanca(ri: number, rotulo: string) {
    if (cardapio) setMudanca({ ri, rotulo, antes: totalDia(cardapio) });
  }

  function avanca(patch: Partial<Estado> = {}) {
    setE((atual) => {
      const novo = { ...atual, ...patch };
      const i = ORDEM.indexOf(novo.etapa);
      return { ...novo, etapa: ORDEM[Math.min(i + 1, ORDEM.length - 1)] };
    });
  }
  function volta() {
    setE((atual) => {
      if (atual.etapa === "habituais" && atual.momentoIdx > 0) {
        return { ...atual, momentoIdx: atual.momentoIdx - 1 };
      }
      const i = ORDEM.indexOf(atual.etapa);
      return { ...atual, etapa: ORDEM[Math.max(i - 1, 0)], momentoIdx: 0 };
    });
  }
  function recomeca() {
    setMudanca(null);
    setAdicionando(null);
    setE(INICIAL);
    setCardapio(null);
    setVariedade(null);
    setComprados([]);
    try {
      localStorage.removeItem(CHAVE);
    } catch {
      /* sem storage, nada a apagar. */
    }
  }

  function gerar(p: PedidoCardapio) {
    setMudanca(null);
    setAdicionando(null);
    setCardapio(geraCardapio(p));
    setSemVariacao(false);
    setVariedade(null);
    trackEvent("meal_plan_generated", { placement, objetivo: p.objetivo, refeicoes: String(p.refeicoes), dieta: p.dieta });
  }

  /**
   * "Gerar outra versão" NÃO é um novo sorteio: o motor é determinístico e
   * regerar devolveria o mesmo prato — um botão que parece quebrado. Aqui
   * pedimos explicitamente a próxima variação (troca a proteína e o
   * carboidrato das refeições principais e reajusta as porções), e quando o
   * banco não tem alternativa para aquelas restrições, dizemos isso.
   */
  function outraVersao(p: PedidoCardapio) {
    setMudanca(null);
    setAdicionando(null);
    if (!cardapio) return;
    const nova = proximaVersao(cardapio, p);
    if (!nova) {
      setSemVariacao(true);
      return;
    }
    setSemVariacao(false);
    setCardapio(nova);
    setVariedade(null);
    trackEvent("meal_plan_generated", { placement, objetivo: p.objetivo, refeicoes: String(p.refeicoes), dieta: p.dieta, variacao: "sim" });
  }

  const semana = useMemo(
    () => (cardapio && pedido && variedade ? geraSemana(cardapio, pedido, variedade) : null),
    [cardapio, pedido, variedade]
  );
  const compras = useMemo(() => (semana ? listaDeCompras(semana) : null), [semana]);

  function copiaCardapio() {
    if (!cardapio) return;
    const t = totalDia(cardapio);
    const linhas = [
      "Meu cardápio sugerido — Montinho FitChef",
      `≈ ${Math.round(t.kcal)} kcal · ${Math.round(t.prot)} g de proteína`,
      "",
      ...cardapio.refeicoes.flatMap((r) => [
        `${r.nome}:`,
        ...r.itens.map((it) => {
          const a = ALIMENTO_CARDAPIO_POR_ID.get(it.alimentoId)!;
          return `  - ${rotuloPorcao(a, it.porcoes)} de ${a.nome.toLowerCase()}`;
        }),
        "",
      ]),
      "Sugestão educacional — montinhopersonal.com.br/ferramentas/monte-seu-cardapio",
    ].join("\n");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(linhas).then(
        () => {
          trackEvent("meal_plan_saved", { placement });
          setCopiado(true);
          setTimeout(() => setCopiado(false), 2000);
        },
        () => {}
      );
    }
  }

  const chip = (ativo: boolean) =>
    `px-4 py-3 text-sm font-medium border transition-colors min-h-[48px] ${
      ativo ? "border-[#BA9E50] text-white bg-[#BA9E50]/10" : "border-white/20 text-gray-300 hover:border-white/40"
    }`;
  const botaoCard =
    "w-full text-left border border-white/20 hover:border-[#BA9E50] p-4 text-gray-200 transition-colors min-h-[56px]";
  const campo =
    "w-full bg-black border border-white/25 focus:border-[#BA9E50] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BA9E50] text-white text-2xl font-bold px-4 py-3 transition-colors min-h-[52px]";

  const progresso = (ORDEM.indexOf(e.etapa) / (ORDEM.length - 1)) * 100;
  const situacaoEspecial = e.situacoes.length > 0 && !e.situacoes.includes("nenhuma");

  return (
    <div
      ref={raiz}
      className="border border-white/15 bg-gradient-to-b from-white/[0.05] to-transparent p-5 sm:p-8 relative scroll-mt-24"
      data-testid="monte-seu-cardapio"
    >
      <div className="absolute top-0 left-0 h-[2px] w-16" style={{ background: "#BA9E50" }} aria-hidden="true" />

      {/* Progresso — some no resultado e na impressão */}
      {e.etapa !== "resultado" && (
        <div className="mb-6 print:hidden" aria-hidden="true">
          <div className="h-1 bg-white/10 overflow-hidden">
            <div className="h-full transition-all duration-300" style={{ width: `${progresso}%`, background: "#BA9E50" }} />
          </div>
        </div>
      )}

      {/* ── Etapas ─────────────────────────────────────────────────── */}
      {e.etapa === "seguranca" && (
        <div>
          <h2 className="text-white font-bold text-2xl sm:text-3xl leading-tight mb-1" style={h}>
            Montinho FitChef
          </h2>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "#BA9E50" }}>
            Monte seu cardápio com o Montinho
          </p>
          <p className="text-gray-300 leading-relaxed mb-6 max-w-xl">
            Sua meta, sua rotina e os alimentos que você gosta viram uma
            sugestão de cardápio com porções e substituições. Antes, uma
            pergunta só:
          </p>
          <fieldset className="mb-5">
            <legend className="text-gray-300 text-sm font-medium mb-3">Alguma dessas situações se aplica a você?</legend>
            <div className="grid gap-2">
              {SITUACOES_ESPECIAIS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={e.situacoes.includes(s.id)}
                  onClick={() => {
                    marcaInicio();
                    setE((a) => ({
                      ...a,
                      consentiu: false,
                      situacoes: a.situacoes.includes(s.id)
                        ? a.situacoes.filter((x) => x !== s.id)
                        : [...a.situacoes.filter((x) => x !== "nenhuma"), s.id],
                    }));
                  }}
                  className={botaoCard + (e.situacoes.includes(s.id) ? " border-[#BA9E50] bg-[#BA9E50]/[0.06]" : "")}
                >
                  {e.situacoes.includes(s.id) && <Check />}
                  {s.rotulo}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={e.situacoes.includes("nenhuma")}
                onClick={() => {
                  marcaInicio();
                  setE((a) => ({ ...a, situacoes: ["nenhuma"], consentiu: false }));
                }}
                className={botaoCard + (e.situacoes.includes("nenhuma") ? " border-[#BA9E50] bg-[#BA9E50]/[0.06]" : "")}
              >
                {e.situacoes.includes("nenhuma") && <Check />}
                Nenhuma dessas
              </button>
            </div>
          </fieldset>

          {situacaoEspecial && !e.consentiu ? (
            /**
             * Orientação primeiro, escolha depois. A pessoa lê por que um
             * profissional vale mais no caso dela — inclusive o motivo
             * específico da situação que marcou — e só então decide se quer
             * ver a simulação como material educativo.
             */
            <div className="border border-[#BA9E50]/40 bg-[#BA9E50]/[0.05] p-5">
              <p className="text-gray-200 leading-relaxed mb-3">{ORIENTACAO_ESPECIAL}</p>
              <ul className="space-y-2 mb-4">
                {e.situacoes
                  .filter((s) => ORIENTACAO_POR_SITUACAO[s])
                  .map((s) => (
                    <li key={s} className="text-gray-300 text-sm leading-relaxed">
                      {ORIENTACAO_POR_SITUACAO[s]}
                    </li>
                  ))}
              </ul>
              <p className="text-gray-300 leading-relaxed mb-5">{CONVITE_SIMULACAO}</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    /** Sem parâmetro: a situação marcada é dado de saúde e não vai para o Analytics. */
                    trackEvent("meal_planner_special_continue", { placement });
                    setE((a) => ({ ...a, consentiu: true }));
                  }}
                  className="bg-white text-black px-6 py-3.5 text-[15px] font-semibold min-h-[52px]"
                >
                  Entendi — quero ver a simulação
                </button>
                <Link
                  href="/pergunte-ao-montinho"
                  onClick={() => trackEvent("meal_article_click", { placement, destino: "ask" })}
                  className="border border-white/25 text-gray-200 px-6 py-3.5 text-[15px] font-medium min-h-[52px] flex items-center hover:border-white/50 transition-colors"
                >
                  Prefiro tirar dúvidas antes
                </Link>
              </div>
            </div>
          ) : (
            <>
              {situacaoEspecial && (
                <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-xl">{LEMBRETE_SITUACAO_ESPECIAL}</p>
              )}
              <button
                type="button"
                disabled={e.situacoes.length === 0}
                onClick={() => avanca()}
                className="bg-white text-black px-8 py-3.5 font-semibold disabled:opacity-40 min-h-[52px] transition-opacity"
              >
                Começar meu cardápio
              </button>
            </>
          )}
        </div>
      )}

      {e.etapa === "objetivo" && (
        <Tela titulo="Qual é seu principal objetivo agora?" onVolta={volta}>
          <div className="grid gap-2">
            {OBJETIVOS.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  trackEvent("meal_planner_goal_selected", { placement, objetivo: o.id });
                  avanca({ objetivo: o.id });
                }}
                className={botaoCard}
              >
                {o.rotulo}
              </button>
            ))}
          </div>
        </Tela>
      )}

      {e.etapa === "metas" && (
        <Tela titulo="Sua meta de calorias e seu peso" onVolta={volta}>
          {veioDeFora && (
            <p className="text-gray-400 text-sm mb-4 border-l-2 pl-3" style={{ borderColor: "#BA9E50" }}>
              Dados trazidos da sua calculadora. Pode alterar à vontade.
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 mb-2">
            <div>
              <label htmlFor={`ck-${placement}`} className="block text-gray-300 text-sm font-medium mb-2">
                Calorias por dia <span className="text-gray-500 font-normal">(kcal)</span>
              </label>
              <input
                id={`ck-${placement}`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="2100"
                value={e.kcalTexto}
                onChange={(ev) => {
                  setE((a) => ({ ...a, kcalTexto: ev.target.value }));
                  setVeioDeFora(false);
                }}
                aria-invalid={e.kcalTexto.trim() !== "" && !kcalOk}
                className={campo}
              />
            </div>
            <div>
              <label htmlFor={`cp-${placement}`} className="block text-gray-300 text-sm font-medium mb-2">
                Seu peso <span className="text-gray-500 font-normal">(kg)</span>
              </label>
              <input
                id={`cp-${placement}`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="80"
                value={e.pesoTexto}
                onChange={(ev) => setE((a) => ({ ...a, pesoTexto: ev.target.value }))}
                aria-invalid={e.pesoTexto.trim() !== "" && !pesoOk}
                className={campo}
              />
            </div>
          </div>
          <p className="text-sm min-h-[20px] mb-2 text-[#E8B4B4]">
            {e.kcalTexto.trim() !== "" && !kcalOk && !kcalBaixa ? "Confira as calorias informadas. " : ""}
            {e.pesoTexto.trim() !== "" && !pesoOk ? "Confira o peso informado." : ""}
          </p>
          {kcalBaixa && (
            <p className="text-gray-200 text-sm leading-relaxed border border-white/20 p-4 mb-4">{MENSAGEM_META_BAIXA}</p>
          )}
          <p className="text-gray-400 text-sm mb-5">
            Ainda não sabe suas calorias?{" "}
            <Link
              href="/ferramentas/calculadora-deficit-calorico"
              className="text-gray-300 underline underline-offset-4 decoration-1 hover:text-white transition-colors"
              style={{ textDecorationColor: "#BA9E50" }}
            >
              Calcular meu déficit →
            </Link>
          </p>
          <button
            type="button"
            disabled={!kcalOk || !pesoOk}
            onClick={() => avanca()}
            className="bg-white text-black px-8 py-3.5 font-semibold disabled:opacity-40 min-h-[52px]"
          >
            Continuar
          </button>
        </Tela>
      )}

      {e.etapa === "refeicoes" && (
        <Tela titulo="Quantas refeições você prefere fazer por dia?" onVolta={volta}>
          <p className="text-gray-400 text-sm mb-4 max-w-xl leading-relaxed">
            Não existe número certo — mais refeições não aceleram nada. A
            escolha serve para o cardápio caber na sua rotina.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {[3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => avanca({ refeicoes: n })} className={botaoCard}>
                {n} refeições
              </button>
            ))}
            <button type="button" onClick={() => avanca({ refeicoes: REFEICOES_SUGERIDAS })} className={botaoCard}>
              Não sei — me sugere
              <span className="block text-gray-500 text-xs mt-0.5">vamos de {REFEICOES_SUGERIDAS}, o arranjo mais comum</span>
            </button>
          </div>
        </Tela>
      )}

      {e.etapa === "dieta" && (
        <Tela titulo="Como é sua alimentação?" onVolta={volta}>
          <div className="grid gap-2">
            {(
              [
                ["onivoro", "Como de tudo"],
                ["vegetariano", "Vegetariana"],
                ["vegano", "Vegana"],
              ] as [Dieta, string][]
            ).map(([id, rotulo]) => (
              <button key={id} type="button" onClick={() => avanca({ dieta: id })} className={botaoCard}>
                {rotulo}
              </button>
            ))}
          </div>
        </Tela>
      )}

      {e.etapa === "restricoes" && (
        <Tela titulo="Tem algum alimento ou grupo que você evita?" onVolta={volta}>
          <p className="text-gray-400 text-sm mb-4 leading-relaxed max-w-xl">
            Preferência vale tanto quanto restrição — se não desce, não entra.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {RESTRICOES.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={e.restricoes.includes(r.id)}
                onClick={() =>
                  setE((a) => ({
                    ...a,
                    restricoes: a.restricoes.includes(r.id)
                      ? a.restricoes.filter((x) => x !== r.id)
                      : [...a.restricoes, r.id],
                  }))
                }
                className={chip(e.restricoes.includes(r.id))}
              >
                {e.restricoes.includes(r.id) && <Check />}
                {r.rotulo}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              trackEvent("meal_planner_preferences_complete", { placement });
              avanca({ momentoIdx: 0 });
            }}
            className="bg-white text-black px-8 py-3.5 font-semibold min-h-[52px]"
          >
            {e.restricoes.length === 0 ? "Nenhuma — continuar" : "Continuar"}
          </button>
        </Tela>
      )}

      {e.etapa === "habituais" && pedido === null && (
        /* Alguém pulou etapa por estado restaurado incompleto: volta ao começo. */
        <div>
          <p className="text-gray-300 mb-4">Faltou alguma resposta no caminho. Vamos retomar rapidinho.</p>
          <button type="button" onClick={() => setE((a) => ({ ...a, etapa: "objetivo" }))} className={chip(false)}>
            Voltar às perguntas
          </button>
        </div>
      )}

      {e.etapa === "habituais" && pedido !== null && (
        <Tela
          titulo={`O que você costuma comer no ${perfil.find((p) => p.momento === momentosPerguntaveis[e.momentoIdx])?.nome.toLowerCase() ?? ""}?`}
          onVolta={volta}
        >
          <p className="text-gray-400 text-sm mb-4 max-w-xl leading-relaxed">
            Marque o que já faz parte da sua rotina — o cardápio usa só os
            alimentos que você marcar. É a etapa que mais melhora o resultado, e também a única
            opcional: dá para gerar agora e ajustar depois pelo botão de
            trocar.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {ALIMENTOS_CARDAPIO.filter(
              (a) => a.momentos.includes(momentosPerguntaveis[e.momentoIdx]) && permitido(a, pedido.dieta, pedido.restricoes)
            ).map((a) => {
              const momento = momentosPerguntaveis[e.momentoIdx];
              const marcados = e.habituais[momento] ?? [];
              const on = marcados.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setE((atual) => ({
                      ...atual,
                      habituais: {
                        ...atual.habituais,
                        [momento]: on ? marcados.filter((x) => x !== a.id) : [...marcados, a.id],
                      },
                    }))
                  }
                  className={chip(on)}
                >
                  {on && <Check />}
                  {a.nome}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              if (e.momentoIdx < momentosPerguntaveis.length - 1) {
                setE((a) => ({ ...a, momentoIdx: a.momentoIdx + 1 }));
              } else {
                avanca();
                gerar(pedido);
              }
            }}
            className="bg-white text-black px-8 py-3.5 font-semibold min-h-[52px]"
          >
            {e.momentoIdx < momentosPerguntaveis.length - 1 ? "Próxima refeição" : "Montar meu cardápio"}
          </button>
          {/**
           * A saída explícita. A etapa de habituais é a mais longa do wizard
           * (uma tela por refeição) e a única opcional — deixar isso só num
           * texto cinza fazia a pessoa sentir que precisava responder tudo,
           * e abandono no meio é o modo de falha nº 1 de qualquer wizard.
           * Aqui ela pula TODAS as refeições restantes de uma vez.
           */}
          {e.momentoIdx < momentosPerguntaveis.length - 1 && (
            <button
              type="button"
              onClick={() => {
                trackEvent("meal_planner_preferences_complete", { placement, pulou: "sim" });
                avanca({ etapa: "habituais" });
                gerar(pedido);
              }}
              className="ml-4 text-gray-300 text-sm underline underline-offset-4 decoration-1 decoration-white/30 hover:text-white transition-colors min-h-[44px]"
            >
              Pular e gerar agora
            </button>
          )}
        </Tela>
      )}

      {/* ── Resultado ──────────────────────────────────────────────── */}
      {/* Só o total é anunciado: o cardápio inteiro re-lido a cada troca cansa quem usa leitor de tela. */}
      <p className="sr-only" aria-live="polite">
        {e.etapa === "resultado" && cardapio ? `Cardápio pronto: cerca de ${Math.round(totalDia(cardapio).kcal)} kcal no dia.` : ""}
      </p>
      {e.etapa === "resultado" && cardapio && pedido && (
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-2 print:hidden" style={{ color: "#BA9E50" }}>
            Pronto. Seu cardápio ganhou um chalalá.
          </p>
          {/* Cabeçalho do PDF: o logo é aço e grafite, então lê bem no papel branco. */}
          <div className="hidden print:flex items-center gap-4 mb-4 pb-3 border-b border-white/10" data-testid="marca-impressa">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Montinho Personal Trainer" style={{ height: 56, width: "auto" }} />
            <p className="text-xs tracking-[0.18em] uppercase leading-relaxed break-words">
              Montinho FitChef
              <br />
              montinhopersonal.com.br/ferramentas/monte-seu-cardapio
            </p>
          </div>
          <h2 className="text-white font-bold text-2xl sm:text-3xl leading-tight mb-5" style={h}>
            Seu cardápio sugerido
          </h2>

          {/**
           * Quem seguiu com uma situação especial leva o lembrete junto —
           * inclusive na impressão. Um papel com refeições e calorias sai
           * da tela e vira "minha dieta" na cabeça de quem lê; o lembrete
           * é o que impede a simulação de virar prescrição no caminho.
           */}
          {situacaoEspecial && (
            <div className="border border-[#BA9E50]/40 bg-[#BA9E50]/[0.05] p-4 mb-5">
              <p className="text-gray-200 text-sm leading-relaxed">{LEMBRETE_SITUACAO_ESPECIAL}</p>
            </div>
          )}

          {/* Painel de metas */}
          <ResumoDia cardapio={cardapio} />

          {/* Mesma honestidade para calorias e proteína: meta fora do alcance do banco (ex.: vegano com 4.000 kcal) é dita, não escondida no número. */}
          {(() => {
            const v = validaCardapio(cardapio);
            const t = totalDia(cardapio);
            const protAlta = cardapio.metaProt > 0 && t.prot > cardapio.metaProt * 1.25;
            if (v.kcalOk && v.protOk && !protAlta) return null;
            return (
              <div className="border border-[#BA9E50]/40 bg-[#BA9E50]/[0.05] p-4 mt-4" data-testid="aviso-meta-fora">
                <p className="text-gray-200 text-sm leading-relaxed">
                  {!v.kcalOk && <>Este cardápio fecha em {Math.round(t.kcal)} kcal, longe da meta de {Math.round(cardapio.metaKcal)} kcal: com as escolhas de dieta e restrições, o banco de alimentos não chega lá só com porções caseiras. </>}
                  {!v.protOk && <>A proteína ficou em {Math.round(t.prot)} g, abaixo do mínimo planejado de {Math.round(cardapio.metaProt * 0.85)} g. </>}
                  {protAlta && <>A proteína ficou em {Math.round(t.prot)} g, bem acima da meta de {Math.round(cardapio.metaProt)} g: quase tudo o que foi marcado nas refeições é fonte de proteína, e o cardápio precisou dela para chegar nas calorias. Diminua uma porção de carne ou de whey e use o &quot;+ adicionar alimento&quot; para incluir arroz, pão, fruta ou azeite no lugar. </>}
                  {!protAlta && <>Use o &quot;+ adicionar alimento&quot; nas refeições para completar, ou revise a meta.</>}
                </p>
              </div>
            );
          })()}

          {/* Validação: quando a gordura não fecha nem com as fontes do
              banco, dizemos isso — nunca apresentamos um dia desequilibrado
              como se estivesse tudo bem. */}
          {!validaCardapio(cardapio).gordOk && (
            <div className="border border-white/15 p-4 mt-4 print:hidden" style={{ background: "#0d0d0d" }}>
              <p className="text-gray-300 text-sm leading-relaxed">
                {MENSAGEM_FALTA_GORDURA}{" "}
                <span className="text-white">
                  {sugestoesGordura(pedido).map((a) => a.nome.toLowerCase()).join(", ")}
                </span>
                . Use o botão de trocar, ou ajuste as porções no dia a dia.
              </p>
            </div>
          )}

          {/* Refeições */}
          <div className="space-y-4 mt-6">
            {cardapio.refeicoes.map((r, ri) => {
              const t = totalRefeicao(r);
              return (
                <div key={r.momento} data-refeicao={r.momento} className="border border-white/15 p-5 [overflow-anchor:none]">
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <h3 className="text-white font-bold text-lg" style={h}>
                      {r.nome}
                    </h3>
                    <p className="text-gray-400 text-sm whitespace-nowrap">
                      ≈ {Math.round(t.kcal)} kcal · {Math.round(t.prot)} g prot.
                    </p>
                  </div>
                  <ul className="space-y-2">
                    {r.itens.map((it) => {
                      const a = ALIMENTO_CARDAPIO_POR_ID.get(it.alimentoId)!;
                      const chaveTroca = `${ri}-${it.alimentoId}`;
                      const alts =
                        trocando === chaveTroca
                          ? alternativas(it, r.momento, pedido, r.itens.map((x) => x.alimentoId))
                          : [];
                      /* O PDF não tem botão: as trocas vão impressas embaixo de cada item. */
                      const altsImpressas = alternativas(it, r.momento, pedido, r.itens.map((x) => x.alimentoId)).slice(0, 3);
                      return (
                        <li key={it.alimentoId}>
                          {/* No celular, os controles descem para a linha de baixo: o nome do alimento não fica espremido. */}
                          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                            <span className="text-gray-200 text-sm basis-full sm:basis-auto sm:flex-1 min-w-0">
                              {rotuloPorcao(a, it.porcoes)} de <strong className="text-white font-medium">{a.nome.toLowerCase()}</strong>
                            </span>
                            <span className="flex items-center gap-3 shrink-0 ml-auto print:hidden">
                              {/* Quantidade exata em gramas: digita e confirma (Enter ou sair do campo). */}
                              {(() => {
                                const gAtual = Math.round(a.porcao.g * it.porcoes);
                                const editando = gramasDigitadas?.chave === chaveTroca;
                                const confirma = (campo: HTMLInputElement) => {
                                  if (!gramasDigitadas || gramasDigitadas.chave !== chaveTroca) return;
                                  const g = Number(gramasDigitadas.valor.replace(",", "."));
                                  setGramasDigitadas(null);
                                  if (!Number.isFinite(g) || g <= 0 || Math.round(g) === gAtual) return;
                                  const final = Math.min(gramasMax(a), Math.max(GRAMAS_MIN, Math.round(g)));
                                  seguraTela(campo);
                                  marcaMudanca(ri, `Mudou ${a.nome.toLowerCase()} para ${final} g`);
                                  setCardapio((cc) => (cc ? definePeso(cc, ri, it.alimentoId, final) : cc));
                                  setVariedade(null);
                                  trackEvent("meal_grams_edited", { placement });
                                };
                                return (
                                  <label className="flex items-center gap-1 text-gray-400 text-xs">
                                    <input
                                      type="text"
                                      inputMode="numeric"
                                      value={editando ? gramasDigitadas!.valor : String(gAtual)}
                                      onFocus={(ev) => { setGramasDigitadas({ chave: chaveTroca, valor: String(gAtual) }); ev.currentTarget.select(); }}
                                      onChange={(ev) => setGramasDigitadas({ chave: chaveTroca, valor: ev.target.value.replace(/[^\d,.]/g, "").slice(0, 5) })}
                                      onBlur={(ev) => confirma(ev.currentTarget)}
                                      onKeyDown={(ev) => { if (ev.key === "Enter") (ev.currentTarget as HTMLInputElement).blur(); }}
                                      aria-label={`Gramas de ${a.nome.toLowerCase()} no ${r.nome.toLowerCase()}`}
                                      className="w-14 h-11 bg-transparent border border-white/25 text-white text-sm text-center focus:outline-none focus:border-[#BA9E50]"
                                    />
                                    g
                                  </label>
                                );
                              })()}
                              {/* Quantidade na mão: um passo de porção caseira, sem reequilibrar o dia. */}
                              <span className="flex items-center" role="group" aria-label={`Quantidade de ${a.nome.toLowerCase()} no ${r.nome.toLowerCase()}`}>
                                {([[-1, "−", "Menos"], [1, "+", "Mais"]] as const).map(([d, sinal, nome]) => (
                                  <button
                                    key={d}
                                    type="button"
                                    onClick={(ev) => {
                                      seguraTela(ev.currentTarget);
                                      marcaMudanca(ri, `${d > 0 ? "Aumentou" : "Diminuiu"} ${a.nome.toLowerCase()}`);
                                      setCardapio((c) => (c ? ajustaPorcao(c, ri, it.alimentoId, d) : c));
                                      setVariedade(null);
                                      trackEvent("meal_portion_changed", { placement, direcao: d > 0 ? "mais" : "menos" });
                                    }}
                                    disabled={d < 0 ? it.porcoes <= a.passo : it.porcoes >= a.maxPorcoes * 2}
                                    aria-label={`${nome} ${a.nome.toLowerCase()} no ${r.nome.toLowerCase()}`}
                                    className="w-11 h-11 border border-white/25 text-white text-base leading-none disabled:opacity-30 hover:border-white/60"
                                  >
                                    {sinal}
                                  </button>
                                ))}
                              </span>
                              <button
                                type="button"
                                onClick={(ev) => {
                                  seguraTela(ev.currentTarget);
                                  if (trocando !== chaveTroca) trackEvent("meal_swap_clicked", { placement });
                                  setTrocando(trocando === chaveTroca ? null : chaveTroca);
                                }}
                                aria-expanded={trocando === chaveTroca}
                                className="text-gray-400 hover:text-white text-xs underline underline-offset-2 whitespace-nowrap min-h-[44px]"
                              >
                                trocar
                              </button>
                              {/**
                               * Excluir só tira o item (o resto do dia não muda; o quadro mostra
                               * quanto saiu). O alimento também sai das escolhas da refeição,
                               * para as versões da semana não o trazerem de volta.
                               */}
                              <button
                                type="button"
                                onClick={(ev) => {
                                  seguraTela(ev.currentTarget);
                                  marcaMudanca(ri, `Tirou ${a.nome.toLowerCase()}`);
                                  setCardapio((c) => (c ? excluiItem(c, ri, it.alimentoId) : c));
                                  setE((atual) => ({
                                    ...atual,
                                    habituais: {
                                      ...atual.habituais,
                                      [r.momento]: (atual.habituais[r.momento] ?? []).filter((x) => x !== it.alimentoId),
                                    },
                                  }));
                                  setTrocando(null);
                                  setVariedade(null);
                                  trackEvent("meal_item_removed", { placement });
                                }}
                                aria-label={`Excluir ${a.nome.toLowerCase()} do ${r.nome.toLowerCase()}`}
                                className="text-gray-400 hover:text-white text-xs underline underline-offset-2 whitespace-nowrap min-h-[44px]"
                              >
                                excluir
                              </button>
                            </span>
                          </div>
                          {altsImpressas.length > 0 && (
                            <p className="hidden print:block text-xs mt-0.5 pl-3" data-testid="troca-impressa">
                              {/* Cada alternativa SUBSTITUI o item inteiro, sozinha. O "ou" entre elas
                                  é explícito porque um ponto separador foi lido como "some tudo". */}
                              <strong>Ou troque por uma destas (escolha só uma):</strong>{" "}
                              {altsImpressas.map(({ alimento, porcoes }, i) => (
                                <span key={alimento.id}>
                                  {i > 0 && <strong> ou </strong>}
                                  {`${rotuloPorcao(alimento, porcoes)} de ${alimento.nome.toLowerCase()}`}
                                </span>
                              ))}
                            </p>
                          )}
                          {trocando === chaveTroca && (
                            <div className="mt-2 pl-3 border-l-2 print:hidden" style={{ borderColor: "#BA9E50" }}>
                              {alts.length === 0 ? (
                                <p className="text-gray-400 text-sm py-2">{SEM_ALTERNATIVA}</p>
                              ) : (
                                <>
                                <p className="text-gray-400 text-xs pt-2">Escolha uma para substituir este item:</p>
                                <ul className="space-y-1 py-1">
                                  {alts.map(({ alimento, porcoes }) => (
                                    <li key={alimento.id}>
                                      <button
                                        type="button"
                                        onClick={(ev) => {
                                          seguraTela(ev.currentTarget);
                                          marcaMudanca(ri, `Trocou ${a.nome.toLowerCase()} por ${alimento.nome.toLowerCase()}`);
                                          setCardapio((c) => {
                                            if (!c) return c;
                                            const novo = structuredClone(c);
                                            const item = novo.refeicoes[ri].itens.find((x) => x.alimentoId === it.alimentoId);
                                            if (item) {
                                              item.alimentoId = alimento.id;
                                              item.porcoes = porcoes;
                                            }
                                            return novo;
                                          });
                                          setTrocando(null);
                                          setVariedade(null);
                                          trackEvent("meal_swapped", { placement });
                                        }}
                                        className="text-gray-300 hover:text-white text-sm py-1.5 min-h-[40px] text-left"
                                      >
                                        → {rotuloPorcao(alimento, porcoes)} de {alimento.nome.toLowerCase()}
                                        <span className="text-gray-500 text-xs"> · {Math.round(nutrientes(alimento, porcoes).kcal)} kcal · {Math.round(nutrientes(alimento, porcoes).prot)} g prot.</span>
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                                </>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {/* Adicionar alimento: o motor não reequilibra; o quadro abaixo mostra o efeito no dia. */}
                  <div className="mt-3 print:hidden">
                    <button
                      type="button"
                      onClick={(ev) => {
                        seguraTela(ev.currentTarget);
                        setAdicionando(adicionando === ri ? null : ri);
                        setBuscaAdicionar("");
                        setTrocando(null);
                        if (adicionando !== ri) trackEvent("meal_add_opened", { placement });
                      }}
                      aria-expanded={adicionando === ri}
                      className="text-sm text-[#BA9E50] hover:text-white underline underline-offset-2 min-h-[44px]"
                    >
                      {adicionando === ri ? "fechar" : "+ adicionar alimento"}
                    </button>
                    {adicionando === ri && (
                      <div className="mt-2 pl-3 border-l-2" style={{ borderColor: "#BA9E50" }}>
                        <input
                          type="search"
                          value={buscaAdicionar}
                          onChange={(ev) => setBuscaAdicionar(ev.target.value)}
                          placeholder="Buscar alimento (ex.: banana, queijo)"
                          aria-label={`Buscar alimento para adicionar no ${r.nome.toLowerCase()}`}
                          className="w-full bg-transparent border border-white/25 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/60"
                        />
                        {(() => {
                          const semAcento = (x: string) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
                          const q = semAcento(buscaAdicionar.trim());
                          const lista = opcoesParaAdicionar(r.momento, pedido, r.itens.map((x) => x.alimentoId)).filter((op) => !q || semAcento(op.nome).includes(q));
                          const jaNoPrato = q && r.itens.some((x) => semAcento(ALIMENTO_CARDAPIO_POR_ID.get(x.alimentoId)?.nome ?? "").includes(q));
                          if (lista.length === 0)
                            return (
                              <p className="text-gray-400 text-sm py-2">
                                {jaNoPrato ? "Esse alimento já está nesta refeição: use o + ao lado dele para aumentar a quantidade." : "Nenhum alimento do banco com esse nome cabe na sua dieta e nas suas restrições."}
                              </p>
                            );
                          return (
                        <ul className="space-y-1 py-2 max-h-72 overflow-y-auto">
                          {lista
                            .map((op) => {
                              const n1 = nutrientes(op, 1);
                              return (
                                <li key={op.id}>
                                  <button
                                    type="button"
                                    onClick={(ev) => {
                                      seguraTela(ev.currentTarget);
                                      marcaMudanca(ri, `Adicionou ${rotuloPorcao(op, 1)} de ${op.nome.toLowerCase()}`);
                                      setCardapio((c) => (c ? adicionaItem(c, ri, op.id, 1) : c));
                                      setAdicionando(null);
                                      setVariedade(null);
                                      trackEvent("meal_item_added", { placement });
                                    }}
                                    className="text-gray-300 hover:text-white text-sm py-1.5 min-h-[40px] text-left"
                                  >
                                    + {rotuloPorcao(op, 1)} de {op.nome.toLowerCase()}
                                    <span className="text-gray-500 text-xs"> · {Math.round(n1.kcal)} kcal · {Math.round(n1.prot)} g prot.</span>
                                  </button>
                                </li>
                              );
                            })}
                        </ul>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                  {mudanca?.ri === ri && <QuadroMudanca cardapio={cardapio} mudanca={mudanca} onFechar={() => setMudanca(null)} />}
                </div>
              );
            })}
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mt-4 max-w-2xl">{NOTA_TOLERANCIA}</p>

          {/* Por que assim */}
          <div className="border-l-2 pl-4 mt-6" style={{ borderColor: "#BA9E50" }}>
            <p className="text-white text-sm font-semibold mb-1">Por que o cardápio ficou assim?</p>
            <p className="text-gray-300 text-sm leading-relaxed">{porQueAssim(pedido)}</p>
          </div>

          {/* Semana — na impressão sai a versão lida, abaixo; aqui só a interativa */}
          {semana && (
            <div className="hidden print:block border-t border-white/10 mt-7 pt-6" data-testid="semana-impressa">
              <h3 className="font-bold text-lg mb-3" style={h}>Sua semana</h3>
              {DIAS_SEMANA.map((dia, i) => {
                const igualAnterior = i > 0 && semana[i] === semana[i - 1];
                return (
                  <div key={dia} className="mb-3">
                    <p className="text-sm font-semibold">{dia}{igualAnterior ? " — igual ao dia anterior" : ` · ≈ ${Math.round(totalDia(semana[i]).kcal)} kcal`}</p>
                    {!igualAnterior && semana[i].refeicoes.map((r) => (
                      <p key={r.momento} className="text-sm">
                        {r.nome}:{" "}
                        {r.itens.map((it) => { const a = ALIMENTO_CARDAPIO_POR_ID.get(it.alimentoId)!; return `${rotuloPorcao(a, it.porcoes)} de ${a.nome.toLowerCase()}`; }).join(", ")}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
          <div className="border-t border-white/10 mt-7 pt-6 print:hidden">
            <h3 className="text-white font-bold text-lg mb-1" style={h}>
              Quer montar sua semana?
            </h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed max-w-xl">
              Quanto você gosta de variar? Repetir não é defeito — cardápio que
              repete é cardápio que dá para cozinhar.
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {(
                [
                  ["repetir", "Prefiro repetir"],
                  ["um-pouco", "Um pouco de variedade"],
                  ["bastante", "Bastante variedade"],
                ] as [Variedade, string][]
              ).map(([id, rotulo]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={variedade === id}
                  onClick={() => {
                    setVariedade(id);
                    trackEvent("weekly_plan_generated", { placement, variedade: id });
                  }}
                  className={chip(variedade === id)}
                >
                  {variedade === id && <Check />}
                  {rotulo}
                </button>
              ))}
            </div>

            {semana && (
              <div className="space-y-2">
                {DIAS_SEMANA.map((dia, i) => {
                  const igualAnterior = i > 0 && semana[i] === semana[i - 1];
                  return (
                    <details key={dia} className="border border-white/10">
                      <summary className="cursor-pointer px-4 py-3 text-gray-200 text-sm min-h-[44px] flex items-center justify-between">
                        <span className="font-medium">{dia}</span>
                        <span className="text-gray-500 text-xs">
                          {igualAnterior ? "igual ao dia anterior" : `≈ ${Math.round(totalDia(semana[i]).kcal)} kcal`}
                        </span>
                      </summary>
                      <div className="px-4 pb-3 space-y-1">
                        {semana[i].refeicoes.map((r) => (
                          <p key={r.momento} className="text-gray-400 text-sm">
                            <span className="text-gray-300">{r.nome}:</span>{" "}
                            {r.itens
                              .map((it) => {
                                const a = ALIMENTO_CARDAPIO_POR_ID.get(it.alimentoId)!;
                                return `${rotuloPorcao(a, it.porcoes)} de ${a.nome.toLowerCase()}`;
                              })
                              .join(", ")}
                          </p>
                        ))}
                      </div>
                    </details>
                  );
                })}
              </div>
            )}
          </div>

          {/* Lista de compras */}
          {compras && (
            <div className="border-t border-white/10 mt-7 pt-6">
              <h3 className="text-white font-bold text-lg mb-4" style={h}>
                Sua lista de compras da semana
              </h3>
              {[...new Set(compras.map((c) => c.categoria))].map((cat) => (
                <div key={cat} className="mb-4">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-2" style={{ color: "#BA9E50" }}>
                    {cat}
                  </p>
                  <ul className="space-y-1">
                    {compras
                      .filter((c) => c.categoria === cat)
                      .map((c) => (
                        <li key={c.alimentoId}>
                          <button
                            type="button"
                            aria-pressed={comprados.includes(c.alimentoId)}
                            onClick={() => {
                              if (comprados.length === 0) trackEvent("shopping_list_generated", { placement });
                              setComprados((x) =>
                                x.includes(c.alimentoId) ? x.filter((y) => y !== c.alimentoId) : [...x, c.alimentoId]
                              );
                            }}
                            className={`text-sm min-h-[40px] text-left flex items-center gap-2 ${
                              comprados.includes(c.alimentoId) ? "text-gray-500 line-through" : "text-gray-300"
                            }`}
                          >
                            <span aria-hidden="true">{comprados.includes(c.alimentoId) ? "☑" : "☐"}</span>
                            {c.nome} — {c.quantidade}
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Ações */}
          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 mt-7 pt-5 print:hidden">
            <button type="button" onClick={copiaCardapio} className={chip(false)}>
              {copiado ? "Copiado" : "Copiar cardápio"}
            </button>
            <button
              type="button"
              onClick={() => {
                trackEvent("meal_plan_saved", { placement, formato: "impressao" });
                window.print();
              }}
              className={chip(false)}
            >
              Imprimir / salvar PDF
            </button>
            <button type="button" onClick={() => outraVersao(pedido)} className={chip(false)}>
              Gerar outra versão
            </button>
            {/* Volta às perguntas sem apagar nada: quem só quer mudar um hábito não deveria recomeçar. */}
            <button
              type="button"
              onClick={() => {
                setCardapio(null);
                setVariedade(null);
                setE((a) => ({ ...a, etapa: "habituais", momentoIdx: 0 }));
              }}
              className={chip(false)}
            >
              Ajustar respostas
            </button>
          </div>
          <button
            type="button"
            onClick={recomeca}
            className="text-gray-500 hover:text-gray-300 text-sm underline underline-offset-4 decoration-1 mt-3 min-h-[44px] print:hidden transition-colors"
          >
            Recomeçar do zero (apaga suas respostas)
          </button>
          {semVariacao && (
            <p className="text-gray-400 text-sm mt-3 print:hidden" role="status">
              {SEM_VARIACAO}
            </p>
          )}
          <p className="text-gray-500 text-xs mt-2 print:hidden">Suas respostas ficam salvas neste dispositivo, no seu navegador.</p>

          {/* Metodologia */}
          <div className="border-t border-white/10 mt-6 pt-5 print:hidden">
            <button
              type="button"
              onClick={() => {
                if (!metodoAberto) trackEvent("meal_methodology_open", { placement });
                setMetodoAberto(!metodoAberto);
              }}
              aria-expanded={metodoAberto}
              className="text-white text-sm font-semibold underline underline-offset-4 decoration-1 hover:opacity-80 transition-opacity min-h-[44px] text-left"
              style={{ textDecorationColor: "#BA9E50" }}
            >
              Como fazemos os cálculos?
            </button>
            {metodoAberto && (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-300 max-w-2xl">
                <p>
                  A distribuição de macros usa exatamente a mesma cascata da{" "}
                  <Link href="/ferramentas/calculadora-macros" className="underline underline-offset-2 hover:text-white">
                    Calculadora de Macros
                  </Link>{" "}
                  — proteína por peso corporal primeiro, gordura como fração da
                  energia, carboidrato com o restante. Os valores dos alimentos
                  vêm da TACO 4ª ed. (NEPA/Unicamp) quando o alimento está nela,
                  com o estado (cru, cozido, grelhado) declarado em cada item;
                  os que a TACO não tem e os industrializados usam valor típico
                  de rótulo ou estimativa, sinalizados no item.
                </p>
                <p>
                  As porções são caseiras de propósito: o motor só trabalha em
                  múltiplos de 1 ovo, 1 fatia, 1 concha — nunca "137 g de
                  banana" — e aceita uma diferença de até 8% da meta, que é
                  menor que a variação de quem pesa tudo. Substituições trocam
                  dentro do mesmo grupo com a porção recalculada pelas
                  calorias, não pelo peso.
                </p>
                <p className="text-gray-400">
                  Nada aqui é gerado por inteligência artificial em tempo real:
                  as mesmas respostas produzem sempre o mesmo cardápio, e cada
                  regra pode ser auditada. Última revisão dos dados: agosto de
                  2026.
                </p>
              </div>
            )}
          </div>

          {/**
           * Quem quer ganhar massa não termina no cardápio: o superávit é
           * metade da equação — o músculo vem do estímulo. O ciclo da dieta
           * fecha entregando a pessoa na trilha do treino, não num beco.
           */}
          {pedido.objetivo === "ganhar" && (
            <div className="border border-[#BA9E50]/50 bg-[#BA9E50]/[0.06] p-5 mt-6 print:hidden">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-1.5" style={{ color: "#BA9E50" }}>
                Próximo passo
              </p>
              <p className="text-gray-200 text-sm leading-relaxed mb-3">
                Seu cardápio dá o superávit e a proteína. Mas o músculo vem do
                estímulo: sem treino de força progredindo, o excedente vira
                gordura, não massa magra. O caminho do treino começa aqui:
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  href="/treino-para-minha-rotina"
                  onClick={() => trackEvent("meal_training_click", { placement })}
                  className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 text-sm font-semibold min-h-[48px] hover:opacity-90 transition-opacity"
                >
                  Montar minha rotina de treino
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/ferramentas/calculadora-volume-treino"
                  onClick={() => trackEvent("meal_training_click", { placement })}
                  className="text-gray-300 text-sm underline underline-offset-4 decoration-1 decoration-white/30 hover:text-white transition-colors min-h-[44px] inline-flex items-center"
                >
                  Já treino — conferir meu volume
                </Link>
              </div>
            </div>
          )}

          {/* Artigos contextuais */}
          <div className="border-t border-white/10 mt-6 pt-5 print:hidden">
            <p className="text-white text-sm font-semibold mb-3">Talvez isso também ajude você</p>
            <ul className="space-y-2">
              {ARTIGOS_POR_OBJETIVO[pedido.objetivo].map((art) => (
                <li key={art.href}>
                  <Link
                    href={art.href}
                    onClick={() => trackEvent("meal_article_click", { placement })}
                    className="text-gray-300 hover:text-white text-sm underline underline-offset-4 decoration-1 transition-colors"
                    style={{ textDecorationColor: "#BA9E50" }}
                  >
                    {art.titulo} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/*
              CTA — depois de todo o valor.

              A versão anterior era um link cinza dentro de um parágrafo. Quem
              tinha acabado de montar um cardápio inteiro saía por uma porta
              menor do que a que existe no fim do quiz de treino, e sem levar
              nada do que construiu — teria que recomeçar do outro lado.

              A honestidade vem ANTES do botão, e não é enfeite: é ela que faz
              o convite valer. Ferramenta que diz o que não sabe fazer é a
              única que a pessoa acredita quando diz o que sabe.
          */}
          <div className="border border-white/15 bg-gradient-to-b from-white/[0.06] to-transparent p-6 sm:p-8 mt-8 relative print:hidden">
            <div className="absolute top-0 left-0 h-[2px] w-16" style={{ background: "#BA9E50" }} aria-hidden="true" />
            <p className="text-white font-bold text-xl mb-3" style={h}>
              E o treino?
            </p>
            <p className="text-gray-300 leading-relaxed mb-3">
              Você acabou de organizar uma referência de alimentação. Ajustar a
              comida quando o peso trava ou a fome não bate com a conta é
              trabalho do nutricionista. O treino é comigo: ajustar quando a
              rotina muda, quando a carga para de subir ou quando você falta.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              E tem a outra metade: comer para emagrecer sem treinar é perder
              peso e músculo junto.{" "}
              <strong className="text-white">
                A alimentação organiza o resultado. O treino decide quanto dele
                é músculo.
              </strong>
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mb-2">
              <a
                href={getWhatsAppUrl(
                  buildCardapioWhatsApp({
                    objetivo: e.objetivo!,
                    metaKcal: cardapio.metaKcal,
                    refeicoes: e.refeicoes!,
                    dieta: e.dieta!,
                    restricoes: e.restricoes,
                  }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("meal_whatsapp_click", { placement })}
                className="inline-flex items-center justify-center bg-white text-black px-6 py-3.5 text-sm font-semibold tracking-wide hover:bg-gray-100 transition-colors min-h-[52px]"
              >
                Quero o treino que acompanha esse objetivo →
              </a>
              <Link
                href="/consultoria"
                onClick={() => trackEvent("meal_cta_click", { placement })}
                className="inline-flex items-center text-sm text-gray-300 underline underline-offset-4 decoration-1 decoration-white/30 hover:text-white transition-colors min-h-[44px]"
              >
                Ver como funciona o acompanhamento
              </Link>
            </div>

            {/* Dizer para onde o botão leva antes do clique — sair do site sem aviso faz hesitar. */}
            <p className="text-gray-400 text-xs leading-relaxed">
              Abre o WhatsApp com o seu objetivo e a sua meta já escritos — é só
              enviar. Não vai o seu peso nem o que você marcou na tela de saúde.
            </p>
          </div>
        </div>
      )}

      <p className="text-gray-500 text-xs leading-relaxed mt-6 pt-5 border-t border-white/10 max-w-3xl">
        {AVISO_EDUCACIONAL}
      </p>
    </div>
  );
}

/** Casca comum das telas do wizard: título + voltar. */
function Tela({ titulo, onVolta, children }: { titulo: string; onVolta: () => void; children: React.ReactNode }) {
  return (
    <div>
      <button
        type="button"
        onClick={onVolta}
        className="text-gray-500 hover:text-gray-300 text-sm mb-4 min-h-[44px] transition-colors"
      >
        ← Voltar
      </button>
      <h2 className="text-white font-bold text-xl sm:text-2xl leading-tight mb-5" style={h}>
        {titulo}
      </h2>
      {children}
    </div>
  );
}

function Check() {
  return (
    <span aria-hidden="true" style={{ color: "#BA9E50" }}>
      ✓{" "}
    </span>
  );
}

/**
 * O quadro que aparece embaixo da refeição mexida: o dia inteiro agora,
 * contra a meta, e quanto a última mudança somou ou tirou. É a resposta
 * para "como está ficando?" sem precisar rolar até o resumo do topo.
 */
function QuadroMudanca({ cardapio, mudanca, onFechar }: { cardapio: CardapioDia; mudanca: { rotulo: string; antes: Metas }; onFechar: () => void }) {
  const agora = totalDia(cardapio);
  const d = diferencaTotais(mudanca.antes, agora);
  const sinal = (x: number) => (Math.round(x) > 0 ? `+${Math.round(x)}` : `${Math.round(x)}`);
  const linhas: [string, number, number, number, string][] = [
    ["Calorias", agora.kcal, cardapio.metaKcal, d.kcal, "kcal"],
    ["Proteína", agora.prot, cardapio.metaProt, d.prot, "g"],
    ["Carboidratos", agora.carb, cardapio.metaCarb, d.carb, "g"],
    ["Gorduras", agora.gord, cardapio.metaGord, d.gord, "g"],
  ];
  const difMeta = Math.round(agora.kcal - cardapio.metaKcal);
  const dentro = Math.abs(agora.kcal - cardapio.metaKcal) <= cardapio.metaKcal * TOLERANCIA_KCAL;
  return (
    <div className="mt-3 border border-white/20 p-4 print:hidden" style={{ background: "#0d0d0d" }} role="status" aria-live="polite" data-testid="quadro-mudanca">
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-gray-300 text-sm">
          <span className="text-white font-semibold">Como ficou o seu dia</span> · {mudanca.rotulo}
        </p>
        <button type="button" onClick={onFechar} className="text-gray-500 hover:text-white text-xs underline underline-offset-2 shrink-0">
          fechar
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {linhas.map(([nome, valor, meta, delta, un]) => (
          <div key={nome} className="border border-white/10 p-2.5">
            <p className="text-gray-500 text-[11px] uppercase tracking-wider">{nome}</p>
            <p className="text-white font-bold text-lg leading-tight">
              {Math.round(valor)}
              <span className="text-xs font-normal text-gray-400"> {meta > 0 ? `/ ${Math.round(meta)}` : ""} {un}</span>
            </p>
            <p className={`text-xs ${Math.round(delta) === 0 ? "text-gray-500" : "text-[#BA9E50]"}`}>{sinal(delta)} {un}</p>
          </div>
        ))}
      </div>
      <p className="text-gray-400 text-xs mt-3">
        {dentro
          ? `As calorias do dia continuam perto da meta (até ${Math.round(TOLERANCIA_KCAL * 100)}% de diferença).`
          : `O dia está ${Math.abs(difMeta)} kcal ${difMeta > 0 ? "acima" : "abaixo"} da meta. Ajuste uma porção ou outra refeição para compensar, se quiser.`}
      </p>
    </div>
  );
}

/** Painel de metas × previsto. Verde/vermelho de propósito NÃO: diferença pequena é normal. */
function ResumoDia({ cardapio }: { cardapio: CardapioDia }) {
  const t = totalDia(cardapio);
  const linhas: [string, number, number, string][] = [
    ["Calorias", t.kcal, cardapio.metaKcal, "kcal"],
    ["Proteína", t.prot, cardapio.metaProt, "g"],
    ["Carboidratos", t.carb, cardapio.metaCarb, "g"],
    ["Gorduras", t.gord, cardapio.metaGord, "g"],
  ];
  return (
    <div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {linhas.map(([nome, previsto, meta, un]) => (
        <div key={nome} className="border border-white/15 p-4">
          <p className="text-gray-400 text-xs uppercase tracking-wider mb-1.5">{nome}</p>
          <p className="text-white font-bold text-2xl leading-none" style={h}>
            {Math.round(previsto)}
            <span className="text-sm font-normal text-gray-400"> {un}</span>
          </p>
          {meta > 0 && <p className="text-gray-500 text-xs mt-1">meta ≈ {Math.round(meta)} {un}</p>}
        </div>
      ))}
    </div>
    <p className="text-gray-500 text-xs leading-relaxed mt-2 max-w-2xl">{NOTA_MACROS_KCAL}</p>
    </div>
  );
}

/**
 * Artigos por objetivo — todos slugs reais do acervo, conferidos no build
 * pelo teste. O roteamento por resposta é o "SEO interno": quem quer
 * emagrecer sai daqui para o cluster de déficit, não para uma lista genérica.
 */
export const ARTIGOS_POR_OBJETIVO: Record<Objetivo, { href: string; titulo: string }[]> = {
  emagrecer: [
    { href: "/blog/deficit-calorico-como-calcular", titulo: "Déficit calórico: o que é e como calcular" },
    { href: "/blog/cardapio-semanal-emagrecer-com-musculo", titulo: "Cardápio semanal para emagrecer sem perder músculo" },
    { href: "/blog/como-emagrecer-sem-passar-fome-vida-social", titulo: "Como emagrecer sem passar fome tendo vida social" },
  ],
  manter: [
    { href: "/blog/como-contar-calorias", titulo: "Como contar calorias sem enlouquecer" },
    { href: "/blog/dieta-flexivel-iifym", titulo: "Dieta flexível (IIFYM): como funciona" },
  ],
  ganhar: [
    { href: "/blog/calorias-para-ganhar-massa-muscular", titulo: "Quantas calorias para ganhar massa muscular" },
    { href: "/blog/quanta-proteina-por-dia-para-ganhar-massa-muscular", titulo: "Quanta proteína por dia para ganhar massa" },
    { href: "/blog/cardapio-semanal-ganho-de-massa-muscular", titulo: "Cardápio semanal para ganho de massa" },
  ],
  organizar: [
    { href: "/blog/dieta-flexivel-iifym", titulo: "Dieta flexível (IIFYM): como funciona" },
    { href: "/blog/alimentos-ricos-em-proteina", titulo: "Alimentos ricos em proteína: lista completa" },
    { href: "/blog/ultraprocessados-e-emagrecimento", titulo: "Ultraprocessados: por que dificultam seu objetivo" },
  ],
};
