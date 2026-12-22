import * as fs from "fs";
/**
 * Previsor da São Silvestre (lib/sao-silvestre.ts).
 *   npx tsx scripts/sao-silvestre-test.ts
 */
import {
  ARTIGOS_COM_LINK_PREVISOR_SS, ARTIGOS_COM_PREVISOR_SS, DISTANCIA_PROVA_KM, lerTempo, lerTempoNaDistancia, nivel, passaDoLimite, prever, riegel, semanasAteAProva, validaReferencia,
} from "../lib/sao-silvestre";

let falhas = 0;
const ok = (c: boolean, m: string) => { if (!c) { falhas++; console.log("FALHOU:", m); } else console.log("ok:", m); };
const perto = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;

// Riegel: 10 km em 50:00 → 15 km ≈ 76:51 (50 × 1,5^1,06 = 76,85 min)
ok(perto(riegel(3000, 10, 15), 3000 * Math.pow(1.5, 1.06), 0.001), "Riegel aplica o expoente 1,06");
ok(riegel(3000, 10, 10) === 3000, "mesma distância, mesmo tempo");

// Leitura de tempo
ok(lerTempo("25:30") === 1530, "mm:ss");
ok(lerTempo("1:05:30") === 3930, "h:mm:ss");
ok(lerTempo("25:75") === null, "segundos ≥ 60 são inválidos");
ok(lerTempo("abc") === null && lerTempo("") === null, "texto é inválido");
// Teclado numérico do celular não tem ":" — 34 erros em 44 aberturas no celular até 06/10/2026.
ok(lerTempo("25.30") === 1530 && lerTempo("25,30") === 1530 && lerTempo("2530") === 1530, "aceita ponto, vírgula e só dígitos");
ok(lerTempo("25") === 1500 && lerTempo("25 min") === 1500, "número solto vira minutos");
ok(lerTempo("1h05") === 3900 && lerTempo("10530") === 3930 && lerTempo("1.05.30") === 3930, "acima de uma hora sem dois-pontos");

// Sanidade
ok(validaReferencia(600, 5) !== null, "5 km em 10 min é recusado");
ok(lerTempoNaDistancia("1:02", 10)?.seg === 3720 && lerTempoNaDistancia("1.02", 10)?.seg === 3720, "10 km em 1:02 é 1h02, não 1min02");
ok(lerTempoNaDistancia("2:05", 21.0975)?.seg === 7500 && lerTempoNaDistancia("1:50", 21.0975)?.leuHoras === true, "meia em 2:05 é 2h05");
ok(lerTempoNaDistancia("28:30", 5)?.seg === 1710 && lerTempoNaDistancia("58:00", 10)?.leuHoras === false, "mm:ss que já cabe na faixa não muda");
ok(lerTempoNaDistancia("1min02", 10)?.leuHoras === false, "com 'min' escrito, continua minutos");
ok(lerTempo("28'30''") === 1710 && lerTempo("1 hora") === 3600 && lerTempo("2 horas") === 7200 && lerTempo("28 e 30") === 1710, "aspas duplas simples, 'hora' e 'e'");
ok(lerTempo("1 hora e 2 minutos") === 3720, "1 hora e 2 minutos");
ok(validaReferencia(5400, 5) !== null, "5 km em 90 min vira caminhada");
ok(validaReferencia(1800, 5) === null, "5 km em 30 min é aceito");

// Previsão
const p = prever(3000, "10k");
ok(p.faixa.min > p.planoSeg && p.faixa.max > p.faixa.min, "a margem do percurso só acrescenta tempo");
ok(perto(p.paceFaixa.min * DISTANCIA_PROVA_KM, p.faixa.min, 0.001), "pace = tempo / 15 km");
ok(p.cenarios[0].faixa.min === p.faixa.min, "cenário 'manter' é a própria previsão");
ok(p.cenarios[2].faixa.max < p.cenarios[1].faixa.max && p.cenarios[1].faixa.max < p.cenarios[0].faixa.max, "cenários melhores dão tempos menores");
ok(prever(1500, "5k").faixa.min < prever(1800, "5k").faixa.min, "referência mais rápida, previsão mais rápida");
ok(nivel(50 * 60) === "elite" && nivel(80 * 60) === "regular" && nivel(130 * 60) === "caminhada", "faixas de nível");

// Calendário
ok(semanasAteAProva(Date.parse("2026-09-30T10:00:00-03:00")) === 13, "da abertura das inscrições até a prova: 13 semanas");
ok(semanasAteAProva(Date.parse("2027-01-02T00:00:00-03:00")) === 0, "depois da prova: 0");

// Registro
ok(ARTIGOS_COM_LINK_PREVISOR_SS.length <= 8, "registro de link com teto de oito");
ok(ARTIGOS_COM_PREVISOR_SS.length <= 8, "registro do embed com teto de oito");

// Auditoria 21-22/12/2026
ok(validaReferencia(750, 5) !== null, "5 km em 12:30 (2:30/km, mais rápido que o recorde) é recusado");
ok(lerTempo("25,5") === 1530 && lerTempo("25.5") === 1530, "'25,5' é 25 min e meio (25:30), não 25:05");
ok(lerTempo("28.30") === 1710 && lerTempo("25:5") === 1505, "dois dígitos e dois-pontos continuam mm:ss");
ok(passaDoLimite(prever(3600, "5k").faixa) === true, "5 km em 60:00 passa das 3 h e ganha aviso");
ok(passaDoLimite(prever(1500, "5k").faixa) === false, "5 km em 25:00 não tem aviso de limite");
{
  const comp = fs.readFileSync("components/sao-silvestre/PrevisorSaoSilvestre.tsx", "utf8");
  ok(!/faltam \$\{semanas\} semanas` : ""/.test(comp) || /falta 1 semana/.test(comp), "singular de semana");
  ok(/setErro\(null\); \}\}/.test(comp), "trocar de distância limpa o erro");
  ok(/na meia maratona/.test(comp) && /semanas >= 3 \|\| c\.id === "manter"/.test(comp), "'na meia maratona' e sem cenário de melhora a menos de 3 semanas");
  const pag = fs.readFileSync("app/ferramentas/previsor-sao-silvestre/page.tsx", "utf8");
  ok(!/1h10 e 2h/.test(pag) && !/três meses bastam/.test(pag), "sem afirmação sem fonte sobre o pelotão e o prazo");
  ok(!/100ª São Silvestre;/.test(pag), "fonte do tempo limite é o regulamento de 2026");
}

console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
process.exit(falhas ? 1 : 0);
