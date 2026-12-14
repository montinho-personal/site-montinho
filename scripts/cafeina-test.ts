/**
 * Calculadora de Cafeína. Criado na auditoria de 14/12/2026.
 * Fontes: EFSA 2015 (400 mg/dia adulto, 200 mg dose única, 200 mg gestante,
 * 3 mg/kg menor), ISSN 2021 (3 a 6 mg/kg), Gardiner 2023 (8,8 h e 13,2 h).
 * Rode: npx tsx scripts/cafeina-test.ts
 */
import { readFileSync } from "node:fs";
import {
  BEBIDAS, HORAS_ANTES_CAFE, HORAS_ANTES_PRE_TREINO, LIMITE_DIA_ADULTO, LIMITE_DIA_GESTANTE, LIMITE_DOSE_UNICA, LIMITE_MENOR_MG_KG,
  arred5, arred5Cima, doseTreino, horarioLimite, limiteDiario, limiteExibido, parseNumero, porcoesNoLimite, status,
} from "../lib/cafeina";

let falhas = 0;
const ok = (nome: string, cond: boolean) => { if (!cond) { falhas++; console.error("FALHOU:", nome); } else console.log("ok:", nome); };

// Constantes contra a fonte
ok("limites EFSA e ISSN/Gardiner", LIMITE_DIA_ADULTO === 400 && LIMITE_DOSE_UNICA === 200 && LIMITE_DIA_GESTANTE === 200 && LIMITE_MENOR_MG_KG === 3 && HORAS_ANTES_CAFE === 8.8 && HORAS_ANTES_PRE_TREINO === 13.2);
const mg = Object.fromEntries(BEBIDAS.map((b) => [b.id, b.mg]));
ok("teor das bebidas (EFSA)", mg.coado === 90 && mg.expresso === 80 && mg.cha === 50 && mg.cola === 40 && mg.energetico === 80 && mg.chocolate === 25);
ok("chá sem 'mate' (a EFSA só mede chá preto)", BEBIDAS.find((b) => b.id === "cha")!.nome === "Chá preto");

// Leitura dos números
ok("parseNumero: 70, 70,5, 1.000, 1.299,9", parseNumero("70") === 70 && parseNumero("70,5") === 70.5 && parseNumero("1.000") === 1000 && parseNumero("1.299,9") === 1299.9);
ok("parseNumero: vazio, abc, 0x40, 1e3 → null", parseNumero("") === null && parseNumero("  ") === null && parseNumero("abc") === null && parseNumero("0x40") === null && parseNumero("1e3") === null);

// Limites
ok("limite: adulto 400, gestante 200, menor 50 kg 150, menor 30 kg 90", limiteDiario("adulto", 70) === 400 && limiteDiario("gestante", 70) === 200 && limiteDiario("menor", 50) === 150 && limiteDiario("menor", 30) === 90);
ok("menor 49,9 kg: 149,7 aparece como 145", limiteExibido("menor", 49.9) === 145);
ok("menor 49,9 kg, 150 mg: acima de 145 (era 'acima em 0 mg')", status(150, limiteExibido("menor", 49.9)) === "acima" && 150 - limiteExibido("menor", 49.9) === 5);
ok("menor 49,9 kg, 147 mg: acima (era 'perto')", status(147, limiteExibido("menor", 49.9)) === "acima");
ok("400 mg cabe; 401 passa; 300 é dentro; 301 é perto", status(400, 400) === "perto" && status(401, 400) === "acima" && status(300, 400) === "dentro" && status(301, 400) === "perto");
ok("4 coados = 360 perto; + 1 chá = 410 acima em 10", status(360, 400) === "perto" && 410 - 400 === 10 && status(410, 400) === "acima");

// Dose de treino
const d70 = doseTreino(70);
ok("70 kg: 140 / 210 / 420 / 630", d70.minima === 140 && d70.de === 210 && d70.ate === 420 && d70.excessiva === 630);
ok("66,7 kg: ponta de baixo aparece 205 (200,1 para cima)", arred5Cima(doseTreino(66.7).de) === 205);
ok("49,9 kg: ponta de baixo 150 e mínima 100 (para cima); de cima 295", arred5Cima(doseTreino(49.9).de) === 150 && arred5Cima(doseTreino(49.9).minima) === 100 && arred5(doseTreino(49.9).ate) === 295);
ok("arred5Cima não sobe múltiplo exato (210 fica 210)", arred5Cima(210) === 210 && arred5Cima(140) === 140);

// Sono
ok("horário: 23:00 → 14:12 e 09:48; 07:00 − 13,2 h → 17:48; 00:30 − 8,8 h → 15:42", horarioLimite("23:00", 8.8) === "14:12" && horarioLimite("23:00", 13.2) === "09:48" && horarioLimite("07:00", 13.2) === "17:48" && horarioLimite("00:30", 8.8) === "15:42");
ok("horário inválido → null", horarioLimite("24:00", 1) === null && horarioLimite("", 8.8) === null && horarioLimite("7:5", 1) === null);

// Tabela da página
ok("porções no limite, para baixo", porcoesNoLimite(90) === 4 && porcoesNoLimite(80) === 5 && porcoesNoLimite(50) === 8 && porcoesNoLimite(40) === 10 && porcoesNoLimite(25) === 16 && porcoesNoLimite(70) === 5);

// Componente e página
const comp = readFileSync("components/cafeina/CalculadoraCafeina.tsx", "utf8");
const pag = readFileSync("app/ferramentas/calculadora-cafeina/page.tsx", "utf8");
ok("status e barra pelo limite exibido", /limiteExibido\(res\.perfil, res\.peso\)/.test(comp) && !/limiteDiario\(/.test(comp));
ok("'mais um café passa' só quando passa", /res\.total \+ 90 > lim/.test(comp));
ok("aviso de dose única para suplemento acima de 200 mg", /res\.extra > LIMITE_DOSE_UNICA/.test(comp) && /data-testid="aviso-dose-unica"/.test(comp));
ok("aviso da ponta de baixo pelo número da tela", /arred5Cima\(dose\.de\) > LIMITE_DOSE_UNICA/.test(comp));
ok("aviso quando a ponta de cima passa dos 400 do dia", /arred5\(dose\.ate\) > LIMITE_DIA_ADULTO/.test(comp));
ok("pré-treino e horário dele só para adulto", /hPre && res\.perfil === "adulto"/.test(comp));
ok("sem orientação individual ('comece por baixo e veja como você reage')", !/veja como você reage/.test(comp));
ok("CTA fala em treino, sem plano de cafeína", /o treino acontecer toda semana/.test(comp) && !/plano para você/.test(comp));
ok("sem orientação de suplemento: decisão com médico ou nutricionista", /decisão com médico ou nutricionista/.test(comp) && /equivaleriam/.test(comp));
ok("página: FDA e Health Canada, não 'maioria dos órgãos'", /Health Canada/.test(pag) && !/maioria dos órgãos/.test(pag));
ok("aria-live fora do bloco inteiro", !/tabIndex=\{-1\} aria-live/.test(comp) && /data-testid="status-cafeina"/.test(comp));
ok("tabela usa porcoesNoLimite", /porcoesNoLimite\(b\.mg\)/.test(pag) && !/400 \/ b\.mg/.test(pag));
ok("FAQ cita 400 mg, 8,8 e 13,2", /400 mg/.test(pag) && /8,8/.test(pag) && /13,2/.test(pag));

ok("status e diferença pelo total da tela (sem 'acima em 0 mg')", /status\(totalTela, lim\)/.test(comp) && /totalTela - lim/.test(comp));
ok("resultado não fica sob o cabeçalho (scroll-mt)", /scroll-mt-24 mt-6/.test(comp) && /preventScroll: true/.test(comp));
ok("botões de 44 px, desativados nos limites", /w-11 h-11/.test(comp) && /disabled=\{\(qtd\[b\.id\] \?\? 0\) === 0\}/.test(comp));
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
console.log("TUDO OK");
