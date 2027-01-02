/**
 * Capa no padrão do site (AGENTS.md, "Capa de artigo"): papel creme, título em
 * duas linhas (vermelho e preto), subtítulo, três etiquetas mostarda, desenho
 * chapado à direita e o logo em preto. 1536 × 1024, WebP.
 *   node scripts/capa-padrao.mjs            # gera todas de CAPAS
 *   node scripts/capa-padrao.mjs <slug>     # gera uma
 * Para uma capa nova, acrescente um item em CAPAS. Olhe o resultado antes de publicar.
 */
import { createRequire } from "module";
import sharp from "sharp";
import { readFileSync } from "fs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const OUT = new URL("../public/blog-images", import.meta.url).pathname;
const LOGO = readFileSync(new URL("../public/logo.svg", import.meta.url), "utf8");
const V = "#D8402A", P = "#151515", M = "#E0A82E";

const DESENHOS = {
  luva: `<svg viewBox="0 0 400 400"><path d="M110 60h130a70 70 0 0 1 70 70v90a60 60 0 0 1-60 60H150a60 60 0 0 1-60-60V80a20 20 0 0 1 20-20z" fill="${V}"/><path d="M60 150a40 40 0 0 1 40-40h10v110H90a30 30 0 0 1-30-30z" fill="${V}" stroke="${P}" stroke-width="10"/><path d="M110 60h130a70 70 0 0 1 70 70v90a60 60 0 0 1-60 60H150a60 60 0 0 1-60-60" fill="none" stroke="${P}" stroke-width="10"/><rect x="120" y="290" width="160" height="70" rx="10" fill="${M}" stroke="${P}" stroke-width="10"/><path d="M160 140h100" stroke="${P}" stroke-width="10" stroke-linecap="round"/></svg>`,
  cinturao: `<svg viewBox="0 0 400 400"><rect x="20" y="150" width="360" height="100" rx="14" fill="${P}"/><circle cx="200" cy="200" r="105" fill="${M}" stroke="${P}" stroke-width="10"/><circle cx="200" cy="200" r="66" fill="none" stroke="${P}" stroke-width="8"/><path d="M200 152l14 32 35 3-27 23 9 34-31-19-31 19 9-34-27-23 35-3z" fill="${V}" stroke="${P}" stroke-width="6" stroke-linejoin="round"/><rect x="42" y="176" width="40" height="48" rx="6" fill="${M}"/><rect x="318" y="176" width="40" height="48" rx="6" fill="${M}"/></svg>`,
  tenis: `<svg viewBox="0 0 400 400"><path d="M40 250l20-90c30 20 60 20 80 0l90 60c40 26 90 24 120 50v20H40z" fill="${V}" stroke="${P}" stroke-width="10" stroke-linejoin="round"/><rect x="30" y="288" width="340" height="30" rx="12" fill="${P}"/><path d="M150 176l-22 28M186 200l-22 28M222 224l-22 28" stroke="${P}" stroke-width="10" stroke-linecap="round"/><circle cx="300" cy="110" r="46" fill="${M}" stroke="${P}" stroke-width="10"/><path d="M300 84v28l18 12" fill="none" stroke="${P}" stroke-width="9" stroke-linecap="round"/></svg>`,
  trofeu: `<svg viewBox="0 0 400 400"><path d="M110 80H70a20 20 0 0 0-20 20v20a70 70 0 0 0 70 70" fill="none" stroke="${P}" stroke-width="14"/><path d="M290 80h40a20 20 0 0 1 20 20v20a70 70 0 0 1-70 70" fill="none" stroke="${P}" stroke-width="14"/><path d="M110 50h180v110a90 90 0 0 1-180 0z" fill="${M}" stroke="${P}" stroke-width="10"/><rect x="180" y="245" width="40" height="50" fill="${P}"/><rect x="120" y="295" width="160" height="60" rx="8" fill="${V}" stroke="${P}" stroke-width="10"/><path d="M200 88l12 26 28 3-21 19 6 28-25-15-25 15 6-28-21-19 28-3z" fill="${V}" stroke="${P}" stroke-width="6" stroke-linejoin="round"/></svg>`,
  podio: `<svg viewBox="0 0 400 400"><rect x="140" y="170" width="120" height="170" fill="${V}" stroke="${P}" stroke-width="10"/><rect x="30" y="230" width="110" height="110" fill="${M}" stroke="${P}" stroke-width="10"/><rect x="260" y="260" width="110" height="80" fill="${M}" stroke="${P}" stroke-width="10"/><text x="200" y="262" font-family="Archivo" font-weight="900" font-size="70" text-anchor="middle" fill="${P}">1</text><text x="85" y="305" font-family="Archivo" font-weight="900" font-size="54" text-anchor="middle" fill="${P}">2</text><text x="315" y="318" font-family="Archivo" font-weight="900" font-size="48" text-anchor="middle" fill="${P}">3</text><circle cx="200" cy="96" r="44" fill="${M}" stroke="${P}" stroke-width="10"/><path d="M200 74l7 15 16 2-12 11 4 16-15-9-15 9 4-16-12-11 16-2z" fill="${P}"/></svg>`,
};

export const CAPAS = [
  { slug: "ufc-dallas-rodriguez-garcia", l1: "UFC DALLAS", l2: "HORÁRIO", sub: "Card e onde assistir", tags: ["16/01/2027", "22H", "CARD COMPLETO"], desenho: "luva" },
  { slug: "resultado-ufc-dallas-2027", l1: "UFC DALLAS", l2: "RESULTADO", sub: "Quem ganhou cada luta", tags: ["16/01/2027", "13 LUTAS", "DIEGO FERREIRA"], desenho: "cinturao" },
  { slug: "meia-maratona-internacional-de-sao-paulo-2027", l1: "MEIA DE SÃO PAULO", l2: "21 KM", sub: "Horário, percurso e kit", tags: ["24/01/2027", "6H45", "ITAQUERA"], desenho: "tenis" },
  { slug: "arnold-classic-ohio-2027", l1: "ARNOLD CLASSIC", l2: "OHIO 2027", sub: "Horário e brasileiros", tags: ["4 A 7/03", "21H", "11 BRASILEIROS"], desenho: "trofeu" },
  { slug: "resultado-arnold-classic-ohio-2027", l1: "ARNOLD CLASSIC", l2: "RESULTADO", sub: "Campeões por categoria", tags: ["OHIO 2027", "5 E 6/03", "7 CATEGORIAS"], desenho: "podio" },
  { slug: "resultado-meia-maratona-de-sao-paulo-2027", l1: "MEIA DE SÃO PAULO", l2: "RESULTADO", sub: "Vencedores e tempos", tags: ["24/01/2027", "21 KM", "CAMPEÕES"], desenho: "podio" },
];

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";
const FONTES = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75,900&family=Inter:wght@600;800&display=block";

const html = (c, css) => `<!doctype html><meta charset="utf-8"><style>${css}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1536px;height:1024px;background:#F1E6CC;overflow:hidden;position:relative;font-family:Inter,sans-serif;color:${P}}
.t{position:absolute;left:84px;top:84px;width:880px}
.l1{font-family:Archivo;font-stretch:75%;font-weight:900;font-size:${c.l1.length > 13 ? 104 : 128}px;line-height:1;color:${V};white-space:nowrap}
.l2{font-family:Archivo;font-stretch:75%;font-weight:900;font-size:${c.l2.length > 8 ? 196 : 236}px;line-height:1;margin-top:34px;white-space:nowrap}
.sub{font-weight:600;font-size:48px;margin-top:38px;white-space:nowrap}
.tags{display:flex;gap:18px;margin-top:54px}
.tags span{background:${M};border-radius:40px;padding:14px 28px;font-weight:800;font-size:31px;letter-spacing:.02em;white-space:nowrap}
.l1,.l2,.sub,.tags{width:max-content}
.d{position:absolute;right:96px;top:170px;width:420px;height:420px}.d svg{width:100%;height:100%}
</style><div class="t"><div class="l1">${c.l1}</div><div class="l2">${c.l2}</div><div class="sub">${c.sub}</div><div class="tags">${c.tags.map((x) => `<span>${x}</span>`).join("")}</div></div><div class="d">${DESENHOS[c.desenho]}</div>`;

const so = process.argv[2];
const css = await (await fetch(FONTES, { headers: { "User-Agent": UA } })).text();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1536, height: 1024 } });
const logo = await sharp(Buffer.from(LOGO.replace('fill="url(#steel)"', `fill="${P}"`))).resize({ width: 300 }).png().toBuffer();
for (const c of CAPAS.filter((x) => !so || x.slug === so)) {
  await page.setContent(html(c, css), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // O título, o subtítulo e as etiquetas não podem passar da coluna do texto nem encostar no desenho.
  // Título longo encolhe até caber na coluna do texto.
  await page.evaluate(() => {
    for (const e of document.querySelectorAll(".l1,.l2,.sub")) {
      let f = parseFloat(getComputedStyle(e).fontSize);
      while (e.getBoundingClientRect().width > 860 && f > 40) e.style.fontSize = (f -= 4) + "px";
    }
  });
  const larguras = await page.evaluate(() => [...document.querySelectorAll(".l1,.l2,.sub,.tags")].map((e) => Math.round(e.getBoundingClientRect().width)));
  if (Math.max(...larguras) > 900) throw new Error(`${c.slug}: texto largo demais (${larguras.join(", ")} px); encurte ou reduza a fonte.`);
  const base = await page.screenshot({ type: "png" });
  const { height } = await sharp(logo).metadata();
  await sharp(base).composite([{ input: logo, left: 1536 - 300 - 96, top: 1024 - height - 70 }]).webp({ quality: 88 }).toFile(`${OUT}/${c.slug}-capa.webp`);
  console.log("ok", c.slug, larguras.join("/"));
}
await browser.close();
