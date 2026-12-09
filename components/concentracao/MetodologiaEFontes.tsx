"use client";

import { trackEvent } from "@/lib/analytics";
import { FONTES, linkDaFonte } from "@/lib/concentracao/fontes";

/**
 * "Como fazemos os cálculos" e "Fontes", com medição de abertura.
 *
 * O conteúdo fica no HTML desde o primeiro byte (details/summary), como o
 * FAQ do site. O clique numa fonte registra qual fonte foi aberta — é
 * conteúdo nosso, não dado de quem leu.
 */
const h = { fontFamily: "var(--font-titulo), Georgia, serif" } as const;
const ln = "underline underline-offset-4 decoration-1 decoration-white/30 hover:text-white transition-colors";

export default function MetodologiaEFontes({ placement }: { placement: string }) {
  return (
    <div className="space-y-6">
      <details className="border border-white/15 p-5 sm:p-6" onToggle={(e) => { if ((e.currentTarget as HTMLDetailsElement).open) trackEvent("methodology_open", { placement }); }}>
        <summary className="cursor-pointer list-none min-h-[44px] flex items-center justify-between gap-3">
          <span className="text-white font-bold text-xl" style={h}>Como fazemos os cálculos</span>
          <span aria-hidden="true" className="text-[#BA9E50] text-2xl leading-none">+</span>
        </summary>
        <div className="mt-4 space-y-4 text-gray-300 leading-relaxed">
          <div className="border border-white/10 bg-black/40 p-4 font-mono text-sm text-gray-200 leading-relaxed">
            concentração (mg/mL) = quantidade total (mg) ÷ volume final (mL)<br />
            volume (mL) = marca U-100 ÷ 100<br />
            quantidade contida (mg) = concentração (mg/mL) × volume (mL)<br />
            volume (mL) = quantidade já prescrita (mg) ÷ concentração (mg/mL); marca = volume × 100
          </div>
          <p className="leading-relaxed mb-3">
            A quarta é a terceira lida de trás para frente, e só recebe a quantidade que já foi prescrita para você. A ferramenta nunca sugere quanto usar nem arredonda para uma marca &quot;certa&quot;: quando a quantidade não cai numa marquinha inteira, ela diz isso e manda confirmar com quem prescreveu. Um teste automatizado reprova o projeto se aparecer uma função que receba uma quantidade desejada.
          </p>
          <p className="leading-relaxed mb-3">
            A conferência de instrução compara a quantidade informada com a quantidade contida na marca informada, com tolerância de 2% para absorver arredondamento. Quando não bate, a ferramenta diz que não bate e manda confirmar com o prescritor ou farmacêutico. Ela não sugere a marca “certa”.
          </p>
          <p className="leading-relaxed">
            Todo cálculo acontece no seu navegador. Nenhum valor digitado é enviado, armazenado ou registrado em analytics.
          </p>
        </div>
      </details>

      <div>
        <h3 className="text-white font-bold text-xl mb-3" style={h}>Fontes</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Cada fonte sustenta uma afirmação específica da página. Só agência reguladora, ISMP e norma técnica: nada de fórum, rede social ou vendedor. Quando o endereço exato do documento ainda não foi conferido, o link leva ao site do órgão e o documento fica citado pelo título — link quebrado numa página de saúde é pior do que citação sem link.
        </p>
        <ol className="space-y-4">
          {FONTES.map((f, i) => (
            <li key={f.id} className="text-sm leading-relaxed">
              <p className="text-gray-200">
                <span className="text-gray-500 mr-2">{i + 1}.</span>
                {f.urlConferida ? (
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className={ln} onClick={() => trackEvent("source_open", { placement, fonte: f.id })}>{f.titulo}</a>
                ) : (
                  <span className="text-gray-200">{f.titulo}</span>
                )}
                <span className="text-gray-400"> — </span>
                <a href={linkDaFonte(f)} target="_blank" rel="noopener noreferrer" className={ln} onClick={() => trackEvent("source_open", { placement, fonte: f.id })}>{f.orgao}</a>
                <span className="text-gray-400">, {f.ano}.</span>
              </p>
              <p className="text-gray-400 mt-1">Sustenta: {f.sustenta}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
