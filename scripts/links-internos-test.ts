/**
 * Todo link /blog/<slug> e /videos/<slug> dentro dos artigos precisa existir.
 *
 *   npx tsx scripts/links-internos-test.ts
 *
 * Criado em 30/12/2026: 19 links internos davam 404 (slug renomeado, ou vídeo
 * linkado como se fosse artigo).
 */
import { readFileSync } from "node:fs";
import { blogPosts } from "../lib/blog";

const blog = new Set(blogPosts.map((p) => p.slug));
const videos = new Set([...readFileSync("lib/videos.ts", "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]));
const quebrados: string[] = [];
for (const p of blogPosts) {
  for (const m of `${p.content}${JSON.stringify(p.faq ?? "")}`.matchAll(/(?:href=\\?"|\]\()\/(blog|videos)\/([a-z0-9-]+)/g)) {
    if (!(m[1] === "blog" ? blog : videos).has(m[2])) quebrados.push(`${p.slug} → /${m[1]}/${m[2]}`);
  }
}
console.log(quebrados.length === 0 ? "  ok      nenhum link interno quebrado nos artigos" : `  FALHOU  links quebrados:\n${quebrados.join("\n")}`);
process.exit(quebrados.length === 0 ? 0 : 1);
