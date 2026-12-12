import { calcula, horaSemParar, kcalPorRoundExtra, kgPorMes, tabelaHora, tabelaCenarios, MET_ROUND, MET_TECNICA, ARTIGOS_COM_CALCULADORA_MUAY } from "../lib/muaythai";
import { readFileSync as _rf } from "fs";
import { partesNaTela as _p, kgTeto as _kg, aulaValida as _a, roundValido as _r, descansoValido as _d, FONTE_COMPENDIO_MUAY as _F } from "../lib/muaythai";
import { MET_ROLA, MET_TECNICA as JIU_TEC } from "../lib/jiujitsu";

let falhas = 0;
const ok = (nome: string, cond: boolean) => { if (!cond) { falhas++; console.error("FALHOU:", nome); } else console.log("ok:", nome); };

ok("METs iguais aos do jiu-jitsu (mesmo código do Compêndio)", MET_ROUND === MET_ROLA && MET_TECNICA === JIU_TEC);
const r = calcula(70, 60, 5, 3, 1)!;
ok("aula típica: técnica = 60 − 15 − 4", r.minutosTecnica === 41);
ok("kcal = soma das partes", Math.abs(r.kcal - (r.kcalTecnica + r.kcalRound + r.kcalDescanso)) < 1e-9);
ok("aula típica 70 kg entre 400 e 500 kcal", r.kcal > 400 && r.kcal < 500);
ok("rounds que não cabem → null", calcula(70, 30, 10, 3, 1) === null);
ok("0 rounds = só técnica", calcula(70, 60, 0, 3, 1)!.kcalRound === 0);
ok("hora sem parar 70 kg ≈ 757", Math.round(horaSemParar(70)) === 757);
ok("round extra soma positivo", kcalPorRoundExtra(70, 3, 1) > 0);
ok("kg/mês positivo e pequeno", kgPorMes(r, 3) > 0 && kgPorMes(r, 3) < 2);
ok("tabela por hora cresce com o peso", tabelaHora().every((l, i, a) => i === 0 || l.tipica > a[i - 1].tipica));
ok("técnica < típica < sem parar", tabelaHora().every((l) => l.tecnica < l.tipica && l.tipica < l.semParar));
ok("cenários cabem na aula", tabelaCenarios().length === 3);
ok("embute no artigo muay-thai-emagrece", ARTIGOS_COM_CALCULADORA_MUAY.includes("muay-thai-emagrece"));

// Auditoria de 12/12/2026
{
  const r = calcula(70, 60, 5, 3, 1)!;
  const p = _p(r);
  ok("70 kg, 60 min, 5×3/1: partes somam o total (era 190 + 265 contra 460)", p.round + p.tecnica + p.descanso === p.total && p.total === 460);
  const r2 = calcula(250, 180, 20, 1, 3)!;
  const p2 = _p(r2);
  ok("250 kg, 180 min, 20×1/3: descanso entra e as partes somam o total", p2.descanso > 0 && p2.round + p2.tecnica + p2.descanso === p2.total);
  ok("'no máximo' arredonda para baixo (0,0508 → 'menos de 0,1'; 0,656 → 0,6)", _kg(0.0508) === "menos de 0,1" && _kg(0.656) === "0,6");
  ok("minutos só inteiros (aula, round, descanso)", !_a(60.5) && !_r(2.5) && !_d(0.5) && _a(60) && _r(3) && _d(0));
  ok("70 kg, 5×1 com 3 de descanso: round a mais reduz o gasto", kcalPorRoundExtra(70, 1, 3) < 0);
  const comp = _rf("components/muaythai/CalculadoraMuayThai.tsx", "utf8");
  const pag = _rf("app/ferramentas/calculadora-calorias-muay-thai/page.tsx", "utf8");
  ok("15430 é 'ritmo moderado', não 'ritmo de luta'", !/ritmo de luta/.test(_F.resumo + comp + pag + _rf("lib/muaythai.ts", "utf8")) && /ritmo moderado/.test(_F.resumo));
  ok("aria-live só no total", !/<div aria-live="polite">/.test(comp) && /data-testid="total-muaythai"/.test(comp));
  ok("WhatsApp: '1 round forte' e 'só de técnica'", /rounds === 0 \? "só de técnica"/.test(comp));
  ok("sem '— de rounds' com parte zero", /minutosRound > 0 \?/.test(comp) && /minutosTecnica > 0 \?/.test(comp));
  ok("'round a mais' só quando cabe, e texto próprio quando reduz", /cabeOutroRound/.test(comp) && /até reduz o gasto/.test(comp));
  ok("boxe citado na edição de 2024 e nas referências", /edição de 2024/.test(pag) && /FONTE_COMPENDIO_BOXE\]/.test(pag));
  ok("FAQ: 'fica perto de' (593,8 não 'passa de' 595) e '10 rounds' explícitos", !/aula típica passa de/.test(pag) && /ROUNDS_PADRAO \* 2\} rounds fortes/.test(pag));
}

if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
console.log("TUDO OK");
