/**
 * Links para o Missões Secretas GTA (pedido do Montinho, 04/12/2026): só nos
 * artigos de GTA, home e app, sempre com UTM e com evento no GA4. Desde
 * 26/12/2026 há também uma chamada no meio do texto.
 */
import { readFileSync } from "fs";
import { blogPosts } from "../lib/blog";

let falhas = 0;
function ok(nome: string, cond: boolean) {
  console.log(`  ${cond ? "ok    " : "FALHOU"}  ${nome}`);
  if (!cond) falhas++;
}

const GTA = ["gta-6-tem-academia", "como-treinar-no-gta-6", "como-engordar-e-emagrecer-no-gta-6", "jogar-videogame-muito-tempo-faz-mal", "jogar-videogame-gasta-calorias"];
const re = /href="(https:\/\/missoessecretasgta\.com\.br\/[^"]*)"/g;

for (const slug of GTA) {
  const p = blogPosts.find((x) => x.slug === slug);
  const urls = p ? [...p.content.matchAll(re)].map((m) => m[1]) : [];
  ok(`${slug}: chamada no meio, e no fim um link para a home e um para o app`, urls.length === 3 && urls.filter((u) => u.startsWith("https://missoessecretasgta.com.br/?")).length === 2 && urls.some((u) => u.startsWith("https://missoessecretasgta.com.br/app/?")));
  const meio = p ? p.content.indexOf(`utm_content=${slug}_home_meio`) : -1;
  ok(`${slug}: a chamada do meio vem antes das Fontes e tem UTM própria`, meio > 0 && meio < p!.content.indexOf("<h2>Fontes</h2>") && meio > p!.content.indexOf("<h2>"));
  ok(`${slug}: todo link com UTM do artigo`, urls.every((u) => u.includes("utm_source=montinhopersonal") && u.includes("utm_medium=referral") && u.includes("utm_campaign=artigos_gta") && u.includes(`utm_content=${slug}_`)));
}
const fora = blogPosts.filter((p) => !GTA.includes(p.slug) && p.content.includes("missoessecretasgta"));
ok("nenhum outro artigo linka o Missões Secretas", fora.length === 0);
ok("o clique vira evento no GA4", /missoessecretasgta\.com\.br[\s\S]{0,200}click_missoes_gta/.test(readFileSync("components/analytics/AnalyticsTracker.tsx", "utf8")));

console.log(falhas ? `\n${falhas} FALHA(S)\n` : "\nTUDO OK\n");
process.exit(falhas ? 1 : 0);
