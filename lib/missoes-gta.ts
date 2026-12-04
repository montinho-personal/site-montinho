/**
 * Links para o blog Missões Secretas GTA, que também é do Montinho (pedido de
 * 04/12/2026). Só nos artigos de GTA, um bloco por página.
 *
 * Rastreamento nos dois lados:
 * - UTM no endereço: o GA4 do Missões Secretas vê de qual artigo veio
 *   (utm_content = slug do artigo + destino);
 * - evento "click_missoes_gta" no GA4 deste site (components/analytics/AnalyticsTracker.tsx).
 */
export const MISSOES_GTA_HOME = "https://missoessecretasgta.com.br/";
export const MISSOES_GTA_APP = "https://missoessecretasgta.com.br/app/";

export function urlMissoesGta(destino: "home" | "app", slug: string): string {
  const base = destino === "app" ? MISSOES_GTA_APP : MISSOES_GTA_HOME;
  const q = new URLSearchParams({
    utm_source: "montinhopersonal",
    utm_medium: "referral",
    utm_campaign: "artigos_gta",
    utm_content: `${slug}_${destino}`,
  });
  return `${base}?${q.toString()}`;
}

/** Parágrafo que entra antes do "Leia também" dos artigos de GTA. */
export function blocoMissoesGta(slug: string): string {
  return `<p><strong>Missões e segredos do GTA 6:</strong> estão no <a href="${urlMissoesGta("home", slug)}" target="_blank" rel="noopener">Missões Secretas GTA</a>, que também tem <a href="${urlMissoesGta("app", slug)}" target="_blank" rel="noopener">app para acompanhar pelo celular</a>.</p>`;
}
