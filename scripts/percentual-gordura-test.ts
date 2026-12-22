/**
 * Calculadora de Percentual de Gordura (lib/percentual-gordura.ts).
 *   npx tsx scripts/percentual-gordura-test.ts
 *
 * Valores esperados refeitos à mão pelo avaliador físico na auditoria de
 * 22/12/2026, com as equações publicadas (Marinha em cm, Jackson e Pollock
 * 3 e 7 dobras, Siri), sem olhar o código.
 */
import * as fs from "fs";
import { dobras3, dobras7, faixaDe, marinha, naTela, parseNumero, partesDoPeso, somaMaxima } from "../lib/percentual-gordura";

let falhas = 0;
const ok = (c: boolean, m: string) => { if (!c) { falhas++; console.log("FALHOU:", m); } else console.log("ok:", m); };
const perto = (a: number | null, b: number, tol = 0.02) => a !== null && Math.abs(a - b) <= tol;

// Fita (Marinha, cm)
ok(perto(marinha("homem", 178, 38, 88, null), 18.70), "Marinha H 178/38/88 = 18,70%");
ok(perto(marinha("homem", 180, 40, 76, null), 6.61), "Marinha H magro 180/40/76 = 6,61%");
ok(perto(marinha("homem", 170, 40, 115, null), 35.56), "Marinha H alto 170/40/115 = 35,56%");
ok(perto(marinha("homem", 175.5, 37.5, 90.5, null), 21.28), "Marinha H decimais = 21,28%");
ok(perto(marinha("mulher", 163, 33, 75, 98), 28.98), "Marinha M 163/33/75/98 = 28,98%");
ok(perto(marinha("mulher", 168, 32, 65, 90), 18.74), "Marinha M magra = 18,74%");
ok(perto(marinha("mulher", 160, 36, 105, 125), 54.03), "Marinha M alta = 54,03% (constantes métricas, não as de polegada)");
ok(perto(marinha("homem", 175, 38, 85, null), 16.94), "Marinha H 175/38/85 = 16,94%");
ok(perto(marinha("mulher", 165, 32, 72, 98), 27.43), "Marinha M 165/32/72/98 = 27,43%");

// Dobras (Jackson e Pollock + Siri)
ok(perto(dobras3("homem", 60, 30), 17.95), "JP3 H Σ60, 30 anos = 17,95%");
ok(perto(dobras3("homem", 25, 22), 6.62), "JP3 H Σ25, 22 anos = 6,62%");
ok(perto(dobras3("homem", 120, 50), 35.13), "JP3 H Σ120, 50 anos = 35,13%");
ok(perto(dobras3("mulher", 70, 30), 27.30), "JP3 M Σ70, 30 anos = 27,30%");
ok(perto(dobras3("mulher", 35, 25), 15.19), "JP3 M Σ35, 25 anos = 15,19%");
ok(perto(dobras7("homem", 120, 35), 18.03), "JP7 H Σ120, 35 anos = 18,03%");
ok(perto(dobras7("homem", 50, 25), 6.47), "JP7 H Σ50, 25 anos = 6,47%");
ok(perto(dobras7("mulher", 150, 40), 28.72), "JP7 M Σ150, 40 anos = 28,72%");
ok(perto(dobras7("mulher", 80, 28), 17.24), "JP7 M Σ80, 28 anos = 17,24%");

// Bordas
const r = marinha("homem", 175, 40, 45, null);
ok(r === null || r < 2, "cintura − pescoço = 5 cm não vira resultado válido (a tela barra abaixo de 2%)");
ok(marinha("homem", 175, 40, 40, null) === null, "cintura igual ao pescoço: sem log de zero");
ok(somaMaxima("dobras7", "homem") === 395 && somaMaxima("dobras7", "mulher") === 419, "teto da soma de 7 dobras no vértice da equação");
ok(somaMaxima("dobras3", "homem") === 258 && somaMaxima("dobras3", "mulher") === 215, "teto da soma de 3 dobras no vértice da equação");
ok(dobras7("homem", 395, 80) > dobras7("homem", 560, 80), "(por que o teto existe: depois do vértice, mais dobra dá menos gordura)");

// Arredondamento: faixa e kg com o número da tela
ok(faixaDe(naTela(20.04), "homem").id === faixaDe(20, "homem").id, "20,04% aparece 20,0 e fica na faixa de 20,0");
ok(faixaDe(naTela(4.99), "homem").id === faixaDe(5, "homem").id, "4,99% aparece 5,0 e fica na faixa de 5,0");
const p = partesDoPeso(70, 12.5);
ok(Math.abs(p.gordura + p.magra - 70) < 1e-9, "gordura + massa magra = peso mostrado (70 kg a 12,5%)");
const p2 = partesDoPeso(80, 18.7);
ok(p2.gordura === 15 && p2.magra === 65, "80 kg a 18,7%: 15,0 + 65,0");

// Leitura de número
ok(parseNumero("80,5") === 80.5 && parseNumero("1.75") === 1.75 && parseNumero(" 75 ") === 75, "vírgula e ponto decimal");
ok(parseNumero("1e2") === null && parseNumero("0x10") === null && parseNumero("abc") === null && parseNumero("") === null, "notação científica, hexadecimal e texto recusados");

// Componente e página
const comp = fs.readFileSync("components/gordura/CalculadoraGordura.tsx", "utf8");
ok(/pct = naTela\(pct\)/.test(comp), "o componente classifica o número arredondado");
ok(/somaMaxima\(metodo, sexo\)/.test(comp), "o componente barra soma de dobras acima do vértice");
ok(!/tabIndex=\{-1\} aria-live/.test(comp) && /sr-only" aria-live="polite"/.test(comp), "aria-live só no resumo");
ok(/A cintura precisa ser maior que o pescoço/.test(fs.readFileSync("components/gordura/CalculadoraGordura.tsx", "utf8")), "cintura ≤ pescoço tem mensagem própria");
ok(/scroll-mt-24/.test(fs.readFileSync("components/gordura/CalculadoraGordura.tsx", "utf8")), "resultado não fica sob o cabeçalho fixo");
ok(/setSexo\(s\); setRes\(null\); setErro\(null\)/.test(comp), "trocar o sexo limpa o erro");
const pag = fs.readFileSync("app/ferramentas/calculadora-percentual-de-gordura/page.tsx", "utf8");
ok(/abaixo de \$\{ate\}%/.test(pag), "primeira faixa diz 'abaixo de', como o motor (<)");

console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
process.exit(falhas ? 1 : 0);
