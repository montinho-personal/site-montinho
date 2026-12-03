/**
 * Testes da mensagem pré-preenchida por situação de follow-up.
 *   npx tsx scripts/crm-copy-test.ts
 *
 * O que se protege: (1) o preenchimento — variável vazia apaga o fragmento
 * inteiro e não deixa rastro; (2) todo texto respeita as regras da casa
 * (sem CREF, sem preço fora da variável, uma pergunta só, curto, sem "{" ou
 * "[[" sobrando com dados cheios ou vazios); (3) o grupo da tela Hoje leva à
 * situação certa; (4) o contexto real de um lead vira variáveis certas.
 */
import { SITUACOES, SITUACOES_CONTEUDO, SITUACOES_SEM_PERGUNTA, TEXTOS } from "../lib/crm/copy-textos";
import { LINKS } from "../lib/crm/links";
import { VARIAVEIS, contextoDoContato, saudacaoDe, escolherSituacao, formatarDiaHora, mensagemPara, objetivoUsavel, perguntaDaMensagem, preencher, type Sinais } from "../lib/crm/copy";
import type { Base, Catalogo } from "../lib/crm/dados";

let falhas = 0;
const ok = (nome: string, cond: boolean, detalhe = "") => {
  console.log(`  ${cond ? "ok    " : "FALHOU"}  ${nome}${cond || !detalhe ? "" : `\n           ${detalhe}`}`);
  if (!cond) falhas++;
};
const bloco = (t: string) => console.log("\n" + "=".repeat(64) + "\n" + t + "\n" + "=".repeat(64));

bloco("1. PREENCHIMENTO");
ok("variável simples", preencher("Oi, {nome}!", { nome: "Ana" }) === "Oi, Ana!");
ok("fragmento some com variável vazia", preencher("Vi que você chegou pela página [[«{pagina}»]] do site.", { pagina: "" }) === "Vi que você chegou pela página do site.");
ok("fragmento fica com variável cheia", preencher("Vi [[a página «{pagina}»]].", { pagina: "Alphaville" }) === "Vi a página «Alphaville».");
ok("fragmento com duas variáveis exige as duas", preencher("A[[ {x} e {y}]].", { x: "1", y: "" }) === "A.");
ok("fragmento sem variável fica", preencher("[[oi]] {nome}", { nome: "B" }) === "oi B");
ok("espaço antes de pontuação some", preencher("Falou {x} .", { x: "" }) === "Falou.");
ok("quebra de linha dupla se mantém, tripla não", preencher("a\n\n\n\nb", {}) === "a\n\nb");
ok("variável desconhecida vira vazio", preencher("x {nada} y", {}) === "x y");

bloco("2. TEXTOS — REGRAS DA CASA");
const cheias = Object.fromEntries(VARIAVEIS.map((v) => [v, "X"])) as Record<string, string>;
cheias.nome = "Ana"; cheias.dias = "3"; cheias.renova_em = "7"; cheias.valor = "R$ 399"; cheias.dia_hora = "amanhã às 7h"; cheias.pagina = "Personal Trainer Alphaville";
cheias.aulas = "20"; cheias.datas = "06/08, 07/08, 10/08, 11/08, 13/08, 14/08, 15/08, 24/08, 25/08, 26/08, 28/08, 12/09, 14/09, 15/09, 17/09, 19/09, 22/09, 24/09, 26/09, 29/09";
cheias.assunto = "por que a balança não muda"; cheias.link = "https://www.montinhopersonal.com.br/c/K7PQ2M4XRT";
cheias.pergunta = "como funciona o acompanhamento"; cheias.objetivo = "emagrecer"; cheias.plano = "2 aulas por semana"; cheias.servico = "consultoria online"; cheias.indicador = "Bruna"; cheias.local = "academia do condomínio"; cheias.cidade = "Barueri";
const vazias = Object.fromEntries(VARIAVEIS.map((v) => [v, ""])) as Record<string, string>;
vazias.nome = "Ana";
// O link é estrutural, não opcional: uma mensagem de conteúdo sem link não
// existe. Ele entra nas duas versões para que "vazia" teste o texto em volta.
vazias.link = "https://www.montinhopersonal.com.br/c/K7PQ2M4XRT";
const emojis = (t: string) => (t.match(/\p{Extended_Pictographic}/gu) ?? []).length;
// O Starter é texto do Montinho palavra por palavra (01/10/2026), com preço e
// sem pergunta no fim por escolha dele; fica fora das regras de forma.
const TEXTO_DO_MONTINHO = new Set<string>(["proposta_starter"]);
for (const s of SITUACOES) {
  if (TEXTO_DO_MONTINHO.has(s)) continue;
  const modelo = TEXTOS[s];
  ok(`${s}: existe`, typeof modelo === "string" && modelo.length > 20);
  ok(`${s}: usa só variáveis conhecidas`, [...modelo.matchAll(/\{(\w+)\}/g)].every((m) => (VARIAVEIS as readonly string[]).includes(m[1])), modelo);
  ok(`${s}: não cita CREF`, !/cref|confef/i.test(modelo));
  ok(`${s}: não tem preço fora da variável`, !/R\$\s*\d/.test(modelo));
  ok(`${s}: sem falsa urgência`, !/só hoje|últimas? vagas?|promoção|desconto/i.test(modelo));
  ok(`${s}: no máximo um emoji`, emojis(modelo) <= 1);
  const c = preencher(modelo, cheias);
  const v = preencher(modelo, vazias);
  for (const [rot, t] of [["cheia", c], ["vazia", v]] as const) {
    ok(`${s} (${rot}): nada sobrou`, !/[{}\[\]]/.test(t), t);
    // Duas espécies, duas regras opostas. Follow-up existe para puxar
    // resposta e termina em pergunta. Conteúdo existe para não pedir nada:
    // uma pergunta ali seria a cobrança que a mensagem anterior prometeu não
    // fazer, e o teste é quem impede que ela volte por distração.
    if (SITUACOES_SEM_PERGUNTA.has(s)) {
      ok(`${s} (${rot}): não pergunta nada`, !t.includes("?"), t);
      // Terminar no link é o que faz a mensagem acabar ali de verdade: o que
      // vier depois do endereço vira um "p.s." que pede alguma coisa.
      ok(`${s} (${rot}): termina num link`, /https?:\/\/\S+$/.test(t.trimEnd()), t);
    } else {
      ok(`${s} (${rot}): uma pergunta só`, (t.match(/\?/g) ?? []).length === 1, t);
      ok(`${s} (${rot}): termina na pergunta`, t.trimEnd().endsWith("?"), t);
    }
    ok(`${s} (${rot}): cabe numa tela (≤ 400)`, t.length <= 400, `${t.length} chars`);
    ok(`${s} (${rot}): sem espaço duplo ou aspas vazias`, !/ {2}|«»|\(\)/.test(t), t);
    // O respiro entre os blocos é o que faz a mensagem ser lida de relance no celular.
    ok(`${s} (${rot}): parágrafos separados por linha em branco`, t.includes("\n\n"), JSON.stringify(t));
    ok(`${s} (${rot}): nenhuma quebra solta (sempre linha em branco)`, !/[^\n]\n[^\n]/.test(t), JSON.stringify(t));
    ok(`${s} (${rot}): nenhum parágrafo com mais de 220 chars`, t.split("\n\n").every((p) => p.length <= 220), t.split("\n\n").map((p) => p.length).join("/"));
    ok(`${s} (${rot}): nenhum parágrafo vazio`, t.split("\n\n").every((p) => p.trim().length > 0), JSON.stringify(t));
    ok(`${s} (${rot}): não usa o nome da pessoa`, !t.includes("Ana"), t);
  }
  ok(`${s}: vazia não termina frase com preposição`, !/\b(pela|pelo|sobre|no|na|de|do|da|em|para)\s*[.?!]/i.test(preencher(modelo, vazias)), preencher(modelo, vazias));
}

bloco("2A. LINKS ESCRITOS DENTRO DO TEXTO");
/*
 * URL solta em mensagem é o que quebra sem avisar: o dia em que alguém
 * renomear a rota, o WhatsApp vai continuar saindo com o link velho e
 * ninguém vai perceber, porque nada compila errado. Estas asserções são o
 * aviso.
 */
const urls = Object.values(TEXTOS).flatMap((t) => [...t.matchAll(/https?:\/\/[^\s]+/g)].map((m) => m[0]));
ok("toda URL aponta para o site do Montinho", urls.every((u) => u.startsWith("https://www.montinhopersonal.com.br/")), urls.join(" "));
// Só o link controlado: a URL direta não deixa rastro, porque a mensagem sai
// pelo WhatsApp e o referrer não chega do outro lado.
ok("toda URL é link controlado (/l/...)", urls.every((u) => /montinhopersonal\.com\.br\/l\//.test(u)), urls.join(" "));
ok("todo link controlado citado existe em LINKS", urls.every((u) => {
  const slug = u.split("/l/")[1]?.replace(/[.,;!?]+$/, "") ?? "";
  return slug in LINKS;
}), urls.join(" "));
ok("nenhuma URL termina em pontuação colada", urls.every((u) => !/[.,;]$/.test(u)), urls.join(" "));

bloco("2B. SAUDAÇÃO PELO HORÁRIO DE BRASÍLIA");
/*
 * O servidor da Vercel roda em UTC. Sem fixar o fuso, "boa noite" começaria
 * às 21h de Brasília e o "bom dia" apareceria no meio da madrugada.
 */
const emBrasilia = (iso: string) => saudacaoDe(new Date(iso));
ok("05h59 ainda é bom dia", emBrasilia("2026-09-15T05:59:00-03:00") === "Bom dia");
ok("11h59 ainda é bom dia", emBrasilia("2026-09-15T11:59:00-03:00") === "Bom dia");
ok("12h00 vira boa tarde", emBrasilia("2026-09-15T12:00:00-03:00") === "Boa tarde");
ok("17h59 ainda é boa tarde", emBrasilia("2026-09-15T17:59:00-03:00") === "Boa tarde");
ok("18h00 vira boa noite", emBrasilia("2026-09-15T18:00:00-03:00") === "Boa noite");
ok("00h30 é bom dia", emBrasilia("2026-09-15T00:30:00-03:00") === "Bom dia");
// A prova de que o fuso é lido: 23h UTC é 20h em Brasília.
ok("23h UTC = 20h aqui = boa noite", saudacaoDe(new Date("2026-09-15T23:00:00Z")) === "Boa noite");
ok("11h UTC = 8h aqui = bom dia", saudacaoDe(new Date("2026-09-15T11:00:00Z")) === "Bom dia");
ok("toda mensagem começa com a saudação, sem nome", Object.entries(TEXTOS).filter(([k]) => !TEXTO_DO_MONTINHO.has(k)).every(([, t]) => t.startsWith("[[{saudacao}! ]]")), Object.entries(TEXTOS).filter(([k]) => !TEXTO_DO_MONTINHO.has(k)).filter(([, t]) => !t.startsWith("[[{saudacao}! ]]")).map(([k]) => k).join(", "));
ok("nenhum texto usa {nome}: muito contato vem salvo com nome de empresa ou apelido", Object.values(TEXTOS).every((t) => !t.includes("{nome}")), Object.entries(TEXTOS).filter(([, t]) => t.includes("{nome}")).map(([k]) => k).join(", "));

bloco("3. GRUPO → SITUAÇÃO");
const base: Sinais = {
  pergunta: "", indicador: "", pagina: "", anuncio: false, jaContatado: false, respondeu: false, followUpsNoCiclo: 0, pacoteTerminou: false, propostaEnviada: false, diasProposta: null, etapa: null,
  exigeExperimental: true, experimentalAgendada: false, experimentalRealizada: false, experimentalNoShow: false,
  cliente: undefined, renovaEm: null, diasDeCliente: null, diasForaDeTreino: null, jaIndicou: false,
};
const S = (x: Partial<Sinais>): Sinais => ({ ...base, ...x });
ok("novo, só clicou, com página → site", escolherSituacao("novo_sem_contato", S({ pagina: "Consultoria Online" })) === "primeiro_contato_site");
ok("novo, escreveu dúvida → dúvida vence página", escolherSituacao("novo_sem_contato", S({ pagina: "X", pergunta: "quanto custa?" })) === "primeiro_contato_duvida");
ok("novo, indicado → indicação vence página", escolherSituacao("novo_sem_contato", S({ pagina: "X", indicador: "Bruna" })) === "primeiro_contato_indicacao");
ok("novo, anúncio sem página → anúncio", escolherSituacao("novo_sem_contato", S({ anuncio: true })) === "primeiro_contato_anuncio");
ok("novo, nada → genérico", escolherSituacao("novo_sem_contato", S({})) === "primeiro_contato_generico");
ok("proposta há 3 dias → follow-up 1", escolherSituacao("proposta_sem_follow_up", S({ propostaEnviada: true, diasProposta: 3 })) === "proposta_follow_up_1");
ok("proposta há 9 dias → follow-up 2 (último toque)", escolherSituacao("proposta_sem_follow_up", S({ propostaEnviada: true, diasProposta: 9 })) === "proposta_follow_up_2");
ok("negociação antiga", escolherSituacao("negociacao_antiga", S({ etapa: "negociacao" })) === "negociacao_parada");
ok("experimental próxima → confirmar", escolherSituacao("experimental_proxima", S({})) === "experimental_confirmar");
ok("experimental passou → sem registro", escolherSituacao("experimental_sem_registro", S({})) === "experimental_sem_registro");
ok("pós-experimental → proposta", escolherSituacao("pos_experimental_sem_proposta", S({ experimentalRealizada: true })) === "pos_experimental_proposta");
// O ponto da jornada: quem já falou e ainda não comprou não recebe "vamos marcar o primeiro dia".
// No presencial o degrau é a aula experimental; no online e no flexível, o plano.
ok("quente, presencial, sem experimental → convite para a experimental", escolherSituacao("quente", S({ jaContatado: true, exigeExperimental: true })) === "convite_experimental");
ok("quente, online, sem proposta → convite para o plano", escolherSituacao("quente", S({ jaContatado: true, exigeExperimental: false })) === "convite_proposta");
ok("quente, presencial, experimental já marcada → confirmar, não convidar de novo", escolherSituacao("quente", S({ jaContatado: true, exigeExperimental: true, experimentalAgendada: true })) === "experimental_confirmar");
ok("quente, experimental realizada → proposta", escolherSituacao("quente", S({ jaContatado: true, exigeExperimental: true, experimentalRealizada: true })) === "pos_experimental_proposta");
ok("quente, faltou na experimental → remarcar", escolherSituacao("quente", S({ jaContatado: true, exigeExperimental: true, experimentalNoShow: true })) === "experimental_no_show");
ok("quente com proposta de 1 dia → ainda o próximo passo", escolherSituacao("quente", S({ jaContatado: true, propostaEnviada: true, diasProposta: 1, exigeExperimental: false })) === "convite_proposta");
ok("serviço indefinido assume presencial (não queima a experimental)", escolherSituacao("quente", S({ jaContatado: true })) === "convite_experimental");
ok("quente com proposta de 3 dias → follow-up 1", escolherSituacao("quente", S({ jaContatado: true, propostaEnviada: true, diasProposta: 3 })) === "proposta_follow_up_1");
ok("tarefa de follow-up em lead com proposta → follow-up da proposta", escolherSituacao("follow_up_atrasado", S({ jaContatado: true, propostaEnviada: true, diasProposta: 4 })) === "proposta_follow_up_1");
ok("tarefa de follow-up em negociação → negociação parada", escolherSituacao("follow_up_hoje", S({ jaContatado: true, propostaEnviada: true, etapa: "negociacao" })) === "negociacao_parada");
ok("tarefa em lead nunca contatado → primeiro contato", escolherSituacao("follow_up_hoje", S({ pagina: "X" })) === "primeiro_contato_site");
ok("parado sem proposta → segundo toque", escolherSituacao("parado", S({ jaContatado: true })) === "segundo_toque");
// Fase 1 — T1: quem respondeu nunca recebe "segundo toque" (a cobrança de quem não respondeu).
ok("parado que já respondeu → próximo passo, não segundo toque", escolherSituacao("parado", S({ jaContatado: true, respondeu: true })) === "convite_experimental");
ok("respondeu e está esperando, sem proposta → próximo passo", escolherSituacao("respondeu_aguardando_voce", S({ jaContatado: true, respondeu: true, exigeExperimental: false })) === "convite_proposta");
ok("respondeu depois da proposta → conversa da proposta, não cobrança 2", escolherSituacao("respondeu_aguardando_voce", S({ jaContatado: true, respondeu: true, propostaEnviada: true, diasProposta: 9 })) === "proposta_follow_up_1");
ok("sem grupo, contatado e sem resposta → segundo toque continua", escolherSituacao(null, S({ jaContatado: true })) === "segundo_toque");
// Fase 1 — T2: o follow-up 2 da proposta vem por tempo OU por contagem, nunca antes do 1.
ok("proposta há 3 dias, 0 follow-ups → follow-up 1", escolherSituacao("proposta_sem_follow_up", S({ jaContatado: true, propostaEnviada: true, diasProposta: 3 })) === "proposta_follow_up_1");
ok("proposta há 3 dias, 2 follow-ups no ciclo → follow-up 2 (devolve a decisão)", escolherSituacao("proposta_sem_follow_up", S({ jaContatado: true, propostaEnviada: true, diasProposta: 3, followUpsNoCiclo: 2 })) === "proposta_follow_up_2");
ok("proposta há 9 dias, 1 follow-up → follow-up 2 por tempo", escolherSituacao("proposta_sem_follow_up", S({ jaContatado: true, propostaEnviada: true, diasProposta: 9, followUpsNoCiclo: 1 })) === "proposta_follow_up_2");
ok("online: 1 follow-up → Starter", escolherSituacao("proposta_sem_follow_up", S({ jaContatado: true, propostaEnviada: true, diasProposta: 3, followUpsNoCiclo: 1, online: true })) === "proposta_starter");
ok("online: 0 follow-up, 3 dias → follow-up 1", escolherSituacao("proposta_sem_follow_up", S({ jaContatado: true, propostaEnviada: true, diasProposta: 3, followUpsNoCiclo: 0, online: true })) === "proposta_follow_up_1");
ok("online: Starter já enviado → follow-up 2", escolherSituacao("proposta_sem_follow_up", S({ jaContatado: true, propostaEnviada: true, diasProposta: 4, followUpsNoCiclo: 2, online: true, starterEnviado: true })) === "proposta_follow_up_2");
ok("online respondeu à proposta → Starter", escolherSituacao("respondeu_aguardando_voce", S({ jaContatado: true, propostaEnviada: true, respondeu: true, online: true })) === "proposta_starter");
ok("presencial não recebe Starter", escolherSituacao("proposta_sem_follow_up", S({ jaContatado: true, propostaEnviada: true, diasProposta: 3, followUpsNoCiclo: 1 })) === "proposta_follow_up_1");
ok("parado depois da experimental → proposta", escolherSituacao("parado", S({ jaContatado: true, experimentalRealizada: true })) === "pos_experimental_proposta");
ok("sem próxima ação, nunca contatado → primeiro contato", escolherSituacao("sem_proxima_acao", S({})) === "primeiro_contato_generico");
const cli = (status: string, renovaEm: number | null, extra: Partial<Sinais> = {}) => S({ cliente: { status, renewal_date: null } as never, renovaEm, diasDeCliente: 200, ...extra });
ok("renovação próxima", escolherSituacao("renovacao_proxima", cli("ativo", 7)) === "renovacao_proxima");
ok("renovação vencida", escolherSituacao("renovacao_vencida", cli("ativo", -3)) === "renovacao_vencida");
// 19/10/2026: aluna só da consultoria online não tem horário na agenda.
ok("online: renovação vencida sem falar de horário", escolherSituacao("renovacao_vencida", { ...cli("ativo", -3), clienteOnline: true }) === "renovacao_vencida_online" && !/hor[áa]rio|agenda/i.test(TEXTOS.renovacao_vencida_online));
ok("online: renovação próxima sem falar de horário", escolherSituacao(null, { ...cli("ativo", 10), clienteOnline: true, diasDeCliente: 80 }) === "renovacao_proxima_online" && !/hor[áa]rio|agenda/i.test(TEXTOS.renovacao_proxima_online));
ok("presencial continua com o texto do horário", escolherSituacao("renovacao_vencida", cli("ativo", -3)) === "renovacao_vencida" && /hor[áa]rio/.test(TEXTOS.renovacao_vencida));
// 19/10/2026: o Montinho não quer oferecer a pausa na mensagem de renovação.
ok("renovação vencida não oferece pausa", !/pausa/i.test(TEXTOS.renovacao_vencida) && !/pausa/i.test(TEXTOS.renovacao_vencida_online));
ok("pacote continua com o texto do pacote, mesmo online", escolherSituacao("renovacao_pacote", { ...cli("ativo", -3), clienteOnline: true, pacoteTerminou: true }) === "renovacao_pacote");
ok("tarefa em cliente ativo com renovação vencida → vencida", escolherSituacao("follow_up_atrasado", cli("ativo", -3)) === "renovacao_vencida");
/*
 * Reativação: o tempo fora decide o que dá para dizer. Na base de 15/09/2026
 * as saídas iam de 11 dias (pausa) a 727 (outra vida) — a mesma frase para as
 * duas pontas erraria em uma delas.
 */
ok("pausa de 11 dias → conversa de pausa, não de sumiço", escolherSituacao("follow_up_hoje", cli("pausado", null, { diasForaDeTreino: 11 })) === "reativacao_pausa_recente");
ok("fora há 79 dias → reativação padrão", escolherSituacao("follow_up_hoje", cli("cancelado", null, { diasForaDeTreino: 79 })) === "reativacao_pausado");
ok("fora há 727 dias → mensagem de reencontro", escolherSituacao(null, cli("cancelado", null, { diasForaDeTreino: 727 })) === "reativacao_antiga");
ok("fora há 365 dias ainda é reativação padrão (limite)", escolherSituacao(null, cli("cancelado", null, { diasForaDeTreino: 365 })) === "reativacao_pausado");
ok("sem data de saída → reativação padrão", escolherSituacao(null, cli("cancelado", null)) === "reativacao_pausado");
// Depois da venda: quem acabou de entrar não recebe conversa de renovação.
ok("aluno de 3 dias → boas-vindas", escolherSituacao(null, cli("ativo", 27, { diasDeCliente: 3 })) === "boas_vindas");
ok("aluno de 3 dias com renovação vencida → vencida ainda vence", escolherSituacao(null, cli("ativo", -2, { diasDeCliente: 3 })) === "renovacao_vencida");
ok("aluno no meio do ciclo, renovação longe → não é conversa de renovação", escolherSituacao(null, cli("ativo", 60, { jaIndicou: true })) === "check_in_aluno");
ok("aluno sem renovação registrada → check-in, não renovação", escolherSituacao(null, cli("ativo", null, { jaIndicou: true })) === "check_in_aluno");
ok("aluno antigo que nunca indicou → pedido de indicação", escolherSituacao(null, cli("ativo", null, { diasDeCliente: 120 })) === "pedido_indicacao");
ok("aluno antigo que já indicou → check-in, não pede de novo", escolherSituacao(null, cli("ativo", null, { diasDeCliente: 120, jaIndicou: true })) === "check_in_aluno");
ok("aluno novo nunca vira pedido de indicação", escolherSituacao(null, cli("ativo", null, { diasDeCliente: 5 })) === "boas_vindas");

bloco("4. PERGUNTA DA MENSAGEM");
ok("frase fixa sem complemento → vazio", perguntaDaMensagem("Olá, Montinho! Li a página da Consultoria Online e fiquei com uma dúvida: Ref: CXTXF") === "");
ok("frase fixa com complemento → complemento", perguntaDaMensagem("Olá, Montinho! Li a página da Consultoria Online e fiquei com uma dúvida: funciona para quem tem hérnia? Ref: CXTXF") === "funciona para quem tem hérnia?");
ok("texto livre → o texto, sem Ref", perguntaDaMensagem("quanto custa o online? Ref: ABCDE") === "quanto custa o online?");
ok("frase genérica do site → vazio", perguntaDaMensagem("Olá, Montinho! Vim pelo seu site e tenho interesse no seu acompanhamento. Gostaria de saber como funciona e qual opção é mais indicada para mim.") === "");
ok("vazio → vazio", perguntaDaMensagem(null) === "");

bloco("4b. VARIÁVEIS QUE VÊM SUJAS DO BANCO");
// A dúvida quase sempre termina em "?" — colada em «sua dúvida: "..."» viraria "?." e uma segunda pergunta.
const comPergunta = preencher(TEXTOS.primeiro_contato_duvida, { ...vazias, pergunta: "funciona pra quem tem hérnia de disco" });
ok("dúvida citada não vira segunda pergunta", (comPergunta.match(/\?/g) ?? []).length === 1, comPergunta);
ok("dúvida citada aparece entre aspas", comPergunta.includes('"funciona pra quem tem hérnia de disco"'), comPergunta);
// `interesse` é campo livre: às vezes guarda a rota inteira, que não cabe numa frase.
ok("objetivo curto passa", objetivoUsavel("emagrecer") === "emagrecer");
ok("objetivo com travessão é descartado", objetivoUsavel("Consultoria online — dúvida sobre a página") === "");
ok("objetivo longo é descartado", objetivoUsavel("quero emagrecer e melhorar meu condicionamento para a corrida") === "");
ok("objetivo vazio é vazio", objetivoUsavel(null) === "");
// Ele tem alunos com objetivos diferentes; supor o objetivo errado é pior do que não citar nenhum.
for (const s of SITUACOES) ok(`${s}: não coloca objetivo na boca da pessoa`, !TEXTOS[s].includes("{objetivo}"), TEXTOS[s]);

bloco("5. DIA E HORA");
const agora = new Date("2026-09-09T15:00:00-03:00");
ok("hoje", formatarDiaHora("2026-09-09T18:30:00-03:00", agora) === "hoje às 18h30");
ok("amanhã cheia", formatarDiaHora("2026-09-10T07:00:00-03:00", agora) === "amanhã às 7h");
ok("outro dia", /^sex, 11\/09, às 7h$/.test(formatarDiaHora("2026-09-11T07:00:00-03:00", agora)), formatarDiaHora("2026-09-11T07:00:00-03:00", agora));
ok("meia-noite UTC não vira outro dia", formatarDiaHora("2026-09-10T02:00:00Z", agora) === "hoje às 23h");

bloco("6. CONTEXTO REAL");
const cat = {
  servicos: [{ id: "s-on", code: "online", nome: "Consultoria online" }, { id: "s-pr", code: "presencial", nome: "Personal presencial" }],
  planos: [{ id: "p1", service_id: "s-on", nome: "Consultoria trimestral · 12 semanas" }],
  etapas: [{ id: "e-prop", code: "proposta" }, { id: "e-neg", code: "negociacao" }],
  fontes: [], pipelines: [], motivos: [], templates: [], usuarios: [], config: {},
} as unknown as Catalogo;
const b = {
  contatos: [
    { id: "c1", nome: "Denise Dos Silva", cidade: null, referred_by_contact_id: null },
    { id: "c2", nome: "Bruna Rodrigues", cidade: "Barueri", referred_by_contact_id: null },
    { id: "c3", nome: "Elisa Cruz", cidade: "São Paulo", referred_by_contact_id: "c2" },
  ],
  leads: [
    { id: "l1", contact_id: "c1", service_id: "s-on", interesse: "Consultoria online — dúvida sobre a página", status: "aberto", source_code: "google_ads", handoff_id: "h1", referred_by_contact_id: null, last_contact_at: null, first_response_at: null, last_reply_at: null, created_at: "2026-09-09T13:51:00Z" },
    { id: "l3", contact_id: "c3", service_id: "s-on", interesse: "emagrecer", status: "aberto", source_code: "referral_client", handoff_id: null, referred_by_contact_id: null, last_contact_at: "2026-09-05T12:00:00Z", first_response_at: "2026-09-04T12:00:00Z", last_reply_at: null, created_at: "2026-09-03T12:00:00Z" },
  ],
  oportunidades: [
    { id: "o3", lead_id: "l3", contact_id: "c3", stage_id: "e-prop", service_id: "s-on", plan_id: "p1", expected_value: 399, proposal_value: 399, proposal_sent_at: "2026-09-05T12:00:00Z", won_at: null, lost_at: null, created_at: "2026-09-03T12:00:00Z" },
  ],
  experimentais: [{ id: "t1", contact_id: "c2", lead_id: null, scheduled_at: "2026-09-10T10:00:00Z", local: "academia do Tamboré", status: "agendada" }],
  tarefas: [], clientes: [{ id: "k2", contact_id: "c2", status: "ativo", service_id: "s-on", current_plan_id: "p1", renewal_date: "2026-09-16", cancelled_at: null, updated_at: "2026-09-01" }],
  contratos: [], receitas: [],
  atividades: [
    { id: "a1", lead_id: "l1", contact_id: "c1", tipo: "lead_created", metadata: { mensagem_whatsapp: "Olá, Montinho! Li a página da Consultoria Online e fiquei com uma dúvida: Ref: CXTXF" } },
    { id: "a3", lead_id: "l3", contact_id: "c3", tipo: "lead_created", metadata: { mensagem_whatsapp: "Olá, Montinho! Li a página da Consultoria Online e fiquei com uma dúvida: dá pra fazer em casa? Ref: ABCDE" } },
  ],
  handoffs: [{ id: "h1", contact_id: "c1", lead_id: "l1", page_title: "Consultoria Online de Treino | Personal Trainer Online — Montinho | Montinho Personal Trainer", gclid: "x", gbraid: null, wbraid: null, created_at: "2026-09-09T13:51:00Z" }],
  toques: [], gastos: [], historicoEtapas: [],
} as unknown as Base;


/* Pacote flexível renova pelo número de aulas (pedido do Montinho, 03/12/2026):
   a data antiga do cliente não pode virar "renovação vencida". */
{
  const bp = { ...b, clientes: [{ ...(b.clientes[0] as object), renewal_date: "2026-08-01" }],
    contratos: [{ id: "kp", client_id: "k2", plan_id: "p-pacote-sem-cadastro", status: "ativo", inicio: "2026-08-01", sessoes_contratadas: 10, valor: 700, ciclo_meses: 1 }],
    aulas: [{ id: "s1", client_id: "k2", contract_id: "kp", data: "2026-08-05" }] } as unknown as Base;
  const cp = contextoDoContato(bp, cat, { contactId: "c2" }, agora);
  ok("pacote: data antiga não gera renovação vencida", cp.sinais.renovaEm === null && cp.sinais.pacoteTerminou === false, String(cp.sinais.renovaEm));
}
const d = contextoDoContato(b, cat, { contactId: "c1", leadId: "l1" }, agora);
ok("Denise: primeiro nome", d.vars.nome === "Denise");
ok("Denise: página limpa", d.vars.pagina === "Consultoria Online de Treino", d.vars.pagina);
ok("Denise: dúvida vazia (só clicou)", d.sinais.pergunta === "");
ok("Denise: interesse com travessão não vira objetivo", d.vars.objetivo === "", d.vars.objetivo);
ok("Denise: veio de anúncio", d.sinais.anuncio === true);
ok("Denise: serviço em minúsculas", d.vars.servico === "consultoria online");
ok("Denise: cai em primeiro contato pelo site", escolherSituacao("novo_sem_contato", d.sinais) === "primeiro_contato_site");
const md = mensagemPara(b, cat, { contactId: "c1", leadId: "l1" }, "novo_sem_contato", agora);
ok("Denise: mensagem cita a página", md.texto.includes("Consultoria Online de Treino"), md.texto);
ok("Denise: mensagem não tem resto de variável", !/[{}\[\]]/.test(md.texto), md.texto);

const e = contextoDoContato(b, cat, { contactId: "c3", leadId: "l3" }, agora);
ok("Elisa: dias desde a proposta = 4", e.vars.dias === "4", e.vars.dias);
ok("Elisa: valor formatado", /^R\$\s?399$/.test(e.vars.valor), e.vars.valor);
ok("Elisa: indicada pela Bruna", e.vars.indicador === "Bruna");
ok("Elisa: proposta → follow-up 1", escolherSituacao("proposta_sem_follow_up", e.sinais) === "proposta_follow_up_1");
ok("Elisa: dúvida guardada com o '?' original", e.sinais.pergunta === "dá pra fazer em casa?", e.sinais.pergunta);
ok("Elisa: variável de citação sai sem o '?'", e.vars.pergunta === "dá pra fazer em casa", e.vars.pergunta);
const mDuvida = mensagemPara(b, cat, { contactId: "c3", leadId: "l3" }, "novo_sem_contato", agora);
ok("citação da dúvida não cria segunda pergunta", (mDuvida.texto.match(/\?/g) ?? []).length === 1, mDuvida.texto);
const me = mensagemPara(b, cat, { contactId: "c3", leadId: "l3" }, "proposta_sem_follow_up", agora);
ok("Elisa: mensagem fala dos dias", me.texto.includes("4"), me.texto);

const br = contextoDoContato(b, cat, { contactId: "c2", clientId: "k2" }, agora);
ok("Bruna: renova em 7 dias", br.vars.renova_em === "7", br.vars.renova_em);
ok("Bruna: plano", br.vars.plano === "Consultoria trimestral · 12 semanas");
ok("Bruna: experimental formatada", br.vars.dia_hora === "amanhã às 7h", br.vars.dia_hora);
ok("Bruna: local", br.vars.local === "academia do Tamboré");
ok("Bruna (consultoria online) sem grupo → renovação próxima, texto online", escolherSituacao(null, br.sinais) === "renovacao_proxima_online");

console.log("\n" + "=".repeat(64));
if (falhas) { console.log(`${falhas} TESTE(S) FALHARAM`); process.exit(1); }
console.log("TODOS OS TESTES PASSARAM");
