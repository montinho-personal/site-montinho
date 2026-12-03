import Link from "next/link";
import { notFound } from "next/navigation";
import { exigirUsuario } from "@/lib/crm/auth";
import { base, catalogo, urlWhatsAppContato } from "@/lib/crm/dados";
import { mensagemPara } from "@/lib/crm/copy";
import { ehContratoPacote, pacoteDoCliente } from "@/lib/crm/visao";
import { ehEstimado, ltvPorConfianca, mrrDoContrato, diasEntre } from "@/lib/crm/metricas";
import { Badge, Btn, Campo, Card, Detalhes, Input, Pagina, Select, Stat, Tabela, Textarea, brl, dataBr, dataHoraBr, dataInput } from "@/components/crm/ui";
import { cancelarCliente, concluirTarefa, criarEnviosIniciais, criarTarefa, definirPacote, gerarCodigoIndicacao, marcarRecebido, registrarAtividade, registrarReceita, removerAula, renovarContrato } from "../../actions";
import { descreverRitmo, formatarDatas, resumoDoPacote, ritmoDoPacote } from "@/lib/crm/aulas";
import ColarAulas from "@/components/crm/ColarAulas";
import { ENVIOS_INICIAIS } from "@/lib/crm/onboarding";
import { painelOnboarding } from "@/lib/crm/onboarding-dados";
import { ROTULO_ESTADO, ROTULO_SITUACAO } from "@/lib/crm/onboarding-fluxo";
import { iniciarOnboarding } from "../../onboarding/actions";

export default async function ClientePage({ params }: { params: Promise<{ id: string }> }) {
  const u = await exigirUsuario();
  const { id } = await params;
  const [b, cat, po] = await Promise.all([base(), catalogo(), painelOnboarding()]);
  const c = b.clientes.find((x) => x.id === id); if (!c) notFound();
  const contato = b.contatos.find((x) => x.id === c.contact_id); if (!contato) notFound();
  const contratos = b.contratos.filter((k) => k.client_id === c.id).sort((a, z) => z.inicio.localeCompare(a.inicio));
  const receitas = b.receitas.filter((r) => r.client_id === c.id).sort((a, z) => z.occurred_at.localeCompare(a.occurred_at));
  const ev = receitas.map((r) => ({ clientId: r.client_id, amount: r.amount, tipo: r.tipo, occurredAt: r.occurred_at, status: r.status, confidence: r.confidence }));
  const ltv = ltvPorConfianca(ev, c.id);
  const contratoAtivo = contratos.find((k) => k.status === "ativo");
  const atividades = b.atividades.filter((a) => a.client_id === c.id || a.contact_id === c.contact_id);
  const leads = b.leads.filter((l) => l.contact_id === c.contact_id);
  const indicados = b.contatos.filter((x) => x.referred_by_contact_id === c.contact_id);
  const wa = urlWhatsAppContato(contato.telefone_e164, mensagemPara(b, cat, { contactId: contato.id, clientId: c.id }).texto);
  const plano = cat.planos.find((p) => p.id === c.current_plan_id);
  // Pacote flexível: as aulas do contrato ativo (as antigas, sem contrato, entram pela data).
  const aulas = b.aulas.filter((a) => a.client_id === c.id && (!contratoAtivo || a.contract_id === contratoAtivo.id || (!a.contract_id && a.data >= contratoAtivo.inicio))).sort((a, z) => a.data.localeCompare(z.data));
  const pacote = resumoDoPacote(aulas.length, contratoAtivo?.sessoes_contratadas ?? null);
  const ritmo = ritmoDoPacote(aulas.map((a) => a.data), pacote.restantes);
  const meses = diasEntre(c.first_purchase_at, c.cancelled_at ?? new Date().toISOString()) / 30.44;
  const ro = u.role === "readonly";
  // Primeiros envios: a tarefa mais recente de cada item (aberta ou feita).
  const envios = ENVIOS_INICIAIS.map((titulo) => ({
    titulo,
    tarefa: b.tarefas.filter((t) => t.client_id === c.id && t.tipo === "onboarding" && t.titulo === titulo).sort((a, z) => z.created_at.localeCompare(a.created_at))[0] ?? null,
  }));
  const enviados = envios.filter((e) => e.tarefa?.completed_at).length;
  const faltaCriar = envios.some((e) => !e.tarefa);
  const pendente = faltaCriar || enviados < ENVIOS_INICIAIS.length;
  // Onboarding novo (crm_onboardings). Com ele, o checklist antigo de envios sai de cena:
  // fica só para quem entrou antes e nunca teve o fluxo novo.
  const onbs = po.linhas.filter((l) => l.onb.client_id === c.id);
  const onbAberto = onbs.find((l) => l.onb.status === "em_andamento" || l.onb.status === "pausado") ?? null;
  const onbUltimo = onbAberto ?? onbs[0] ?? null;
  const legado = !onbs.length && envios.some((e) => e.tarefa);
  const modelosAtivos = po.bo.templates.filter((t) => t.ativo);
  const cardOnboarding = (
    <Card titulo="Onboarding" acao={onbUltimo && <Link href={`/crm/onboarding/${onbUltimo.onb.id}`} prefetch={false} className="text-xs underline">abrir</Link>}>
      {onbUltimo ? (
        <>
          <div className="flex items-center justify-between text-sm"><span>{ROTULO_SITUACAO[onbUltimo.situacao].icone} {ROTULO_SITUACAO[onbUltimo.situacao].rotulo}</span><span className="text-zinc-400">{onbUltimo.progresso.pct}%</span></div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-emerald-400" style={{ width: `${onbUltimo.progresso.pct}%` }} /></div>
          {onbUltimo.proxima && <p className="mt-2 text-sm text-zinc-300">Próxima: {ROTULO_ESTADO[onbUltimo.proxima.estado].icone} {onbUltimo.proxima.t.nome}{onbUltimo.proxima.t.due_at ? ` · ${dataBr(onbUltimo.proxima.t.due_at)}` : ""}</p>}
          {!onbAberto && !ro && <form action={iniciarOnboarding} className="mt-3"><input type="hidden" name="client_id" value={c.id} /><Btn pequeno tom="secundario">Iniciar novo onboarding</Btn></form>}
        </>
      ) : ro ? <p className="text-sm text-zinc-400">Sem onboarding.</p> : (
        <form action={iniciarOnboarding} className="space-y-2">
          <input type="hidden" name="client_id" value={c.id} />
          <p className="text-sm text-zinc-400">Cliente sem onboarding{legado ? " no fluxo novo (tem o checklist antigo abaixo)" : ""}.</p>
          <Campo rotulo="Início"><Input type="date" name="inicio" defaultValue={dataInput()} /></Campo>
          {modelosAtivos.length > 1 && <Campo rotulo="Modelo"><Select name="template_id" defaultValue=""><option value="">Automático (serviço/plano)</option>{modelosAtivos.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</Select></Campo>}
          <Btn pequeno>Iniciar onboarding</Btn>
        </form>
      )}
    </Card>
  );
  const refUrl = contato.referral_code ? `https://www.montinhopersonal.com.br/r/${contato.referral_code}` : null;
  const cardEnvios = (
    <Card titulo="Primeiros envios">
      <p className="mb-2 text-sm text-zinc-400">{enviados} de {ENVIOS_INICIAIS.length} enviados</p>
      <ul className="space-y-1.5">
        {envios.map((e) => (
          <li key={e.titulo} className="flex items-center justify-between gap-2 text-sm">
            <span className={e.tarefa?.completed_at ? "text-zinc-500 line-through" : ""}>{e.tarefa?.completed_at ? "✓ " : "○ "}{e.titulo.replace(/^Enviar /, "")}</span>
            {e.tarefa?.completed_at
              ? <span className="shrink-0 text-xs text-zinc-500">{dataBr(e.tarefa.completed_at)}</span>
              : e.tarefa && !ro
                ? <form action={concluirTarefa}><input type="hidden" name="task_id" value={e.tarefa.id} /><Btn pequeno tom="ghost">Enviei</Btn></form>
                : null}
          </li>
        ))}
      </ul>
      {faltaCriar && !ro && (
        <form action={criarEnviosIniciais} className="mt-3"><input type="hidden" name="client_id" value={c.id} /><Btn pequeno tom="secundario">Criar checklist de envios</Btn></form>
      )}
      {wa && enviados < ENVIOS_INICIAIS.length && <p className="mt-2 text-xs text-zinc-500">Mande pelo botão WhatsApp lá em cima e marque aqui.</p>}
    </Card>
  );
  return (
    <Pagina titulo={contato.nome} sub={<span><Badge tom={c.status === "ativo" ? "bom" : "ruim"}>{c.status}</Badge> · cliente desde {dataBr(c.first_purchase_at)} · origem {cat.fontes.find((f) => f.code === c.source_code)?.nome ?? c.source_code}</span>}
      acoes={<>{wa && <Btn href={wa} tom="whatsapp" target="_blank">WhatsApp</Btn>}{leads[0] && <Btn href={`/crm/leads/${leads[0].id}`} tom="secundario">Ver lead</Btn>}</>}>
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat rotulo="LTV realizado" valor={brl(ltv.confirmado)} sub={ltv.estimado > 0 ? `+ ${brl(ltv.estimado)} estimados (sem extrato)` : "líquido de reembolsos"} />
        {/* Pacote não é mensalidade: para quem compra bloco de aulas, o número
            que importa é o valor por aula, não um MRR inventado. */}
        {contratoAtivo && ehContratoPacote(contratoAtivo, cat.planos)
          ? <Stat rotulo="Valor do pacote" valor={brl(contratoAtivo.valor)} sub={contratoAtivo.sessoes_contratadas ? `${brl(contratoAtivo.valor / contratoAtivo.sessoes_contratadas)} por aula · ${contratoAtivo.sessoes_contratadas} aulas` : plano?.nome} />
          : <Stat rotulo="MRR deste cliente" valor={contratoAtivo ? brl(mrrDoContrato(contratoAtivo.valor, contratoAtivo.ciclo_meses)) : "—"} sub={plano?.nome} />}
        <Stat rotulo="Tempo como cliente" valor={`${meses.toFixed(1)} m`} />
        {/* Pacote flexível renova pelo número de aulas, não pela data. */}
        {(() => { const pk = pacoteDoCliente(b, c.id); return pk
          ? <Stat rotulo="Renovação" valor={`${pk.usadas} de ${pk.contratadas} aulas`} sub={pk.usadas >= pk.contratadas ? "pacote terminou" : `faltam ${pk.contratadas - pk.usadas}`} tom={pk.contratadas - pk.usadas <= 2 ? "alerta" : "neutro"} />
          : <Stat rotulo="Renovação" valor={dataBr(c.renewal_date)} tom={c.renewal_date && diasEntre(new Date(), c.renewal_date) <= 14 ? "alerta" : "neutro"} />; })()}
      </div>
      {/* No celular, enquanto falta envio, o card vem antes da receita: é o que se usa no dia do fechamento. */}
      {(onbAberto || (legado && pendente)) && <div className="mb-4 space-y-4 lg:hidden">{onbAberto ? cardOnboarding : cardEnvios}</div>}
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card titulo="Receita">
            <Tabela cabecalho={["Data", "Tipo", "Valor", "Status", ""]} linhas={receitas.map((r) => [dataBr(r.occurred_at), r.tipo, brl(r.amount), ehEstimado(r.confidence) ? <Badge key="s" tom="info">estimado</Badge> : <Badge key="s" tom={r.status === "collected" ? "bom" : r.status === "contracted" ? "alerta" : "neutro"}>{r.status === "collected" ? "recebido" : r.status === "contracted" ? "contratado" : "esperado"}</Badge>, r.status !== "collected" && !ro ? <form key="f" action={marcarRecebido}><input type="hidden" name="revenue_id" value={r.id} /><Btn pequeno tom="ghost">Recebi</Btn></form> : ""])} vazio="Nenhum evento de receita." />
            {!ro && (
              <Detalhes titulo="Registrar receita">
                <form action={registrarReceita} className="grid gap-2 sm:grid-cols-3">
                  <input type="hidden" name="client_id" value={c.id} /><input type="hidden" name="contract_id" value={contratoAtivo?.id ?? ""} />
                  <Select name="tipo" defaultValue="monthly_payment"><option value="monthly_payment">Mensalidade</option><option value="renewal">Renovação</option><option value="upgrade">Upgrade</option><option value="downgrade">Downgrade</option><option value="refund">Reembolso</option><option value="adjustment">Ajuste</option></Select>
                  <Input name="amount" inputMode="decimal" placeholder="Valor (R$)" required />
                  <Input name="occurred_at" type="date" defaultValue={dataInput()} />
                  <Select name="status" defaultValue="collected"><option value="collected">Recebido</option><option value="contracted">Contratado</option><option value="expected">Esperado</option></Select>
                  <Select name="payment_method" defaultValue="pix"><option value="pix">Pix</option><option value="cartao">Cartão</option><option value="mercado_pago">Mercado Pago</option><option value="dinheiro">Dinheiro</option></Select>
                  <Input name="external_ref" placeholder="Id externo (MP, Pix)" />
                  <Btn pequeno className="sm:col-span-3">Registrar</Btn>
                </form>
              </Detalhes>
            )}
          </Card>
          <Card titulo="Contratos">
            <Tabela cabecalho={["Início", "Plano", "Valor", "Ciclo", "Renova", "Status"]} linhas={contratos.map((k) => [dataBr(k.inicio), cat.planos.find((p) => p.id === k.plan_id)?.nome ?? "—", brl(k.valor), `${k.ciclo_meses} m`, dataBr(k.renovacao_prevista), <Badge key="s" tom={k.status === "ativo" ? "bom" : "neutro"}>{k.status}</Badge>])} />
            {!ro && (
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <Detalhes titulo="Renovar / mudar plano">
                  <form action={renovarContrato} className="space-y-2">
                    <input type="hidden" name="client_id" value={c.id} />
                    <Select name="plan_id" defaultValue={c.current_plan_id ?? ""} required><option value="">Plano *</option>{cat.planos.filter((p) => p.ativo).map((p) => <option key={p.id} value={p.id}>{p.nome} · {brl(p.preco)}</option>)}</Select>
                    <div className="grid grid-cols-3 gap-2"><Input name="valor" inputMode="decimal" placeholder="Valor do ciclo *" required defaultValue={contratoAtivo?.valor ?? ""} /><Input name="ciclo_meses" inputMode="numeric" defaultValue={contratoAtivo?.ciclo_meses ?? 1} /><Campo rotulo="Ciclo começa"><Input name="inicio" type="date" defaultValue={c.renewal_date ?? dataInput()} /></Campo></div>
                    <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="recebido" defaultChecked /> Pagamento recebido</label>
                    {/* Duas datas diferentes de propósito: renovar hoje um ciclo que começa mês que vem é o normal, e o dinheiro entrou hoje. */}
                    <Campo rotulo="Recebi em" dica="Quando o dinheiro entrou. Em branco, hoje."><Input name="recebido_em" type="date" defaultValue={dataInput()} max={dataInput()} /></Campo>
                    <Btn pequeno>Renovar</Btn>
                  </form>
                </Detalhes>
                <Detalhes titulo="Pausar / cancelar">
                  <form action={cancelarCliente} className="space-y-2">
                    <input type="hidden" name="client_id" value={c.id} />
                    <Select name="status" defaultValue="cancelado"><option value="cancelado">Cancelar</option><option value="pausado">Pausar</option></Select>
                    <Input name="cancelled_at" type="date" defaultValue={dataInput()} />
                    <Input name="cancel_reason" placeholder="Motivo (comercial, sem dado de saúde)" required />
                    <Btn pequeno tom="perigo">Confirmar</Btn>
                  </form>
                </Detalhes>
              </div>
            )}
          </Card>
          <Card titulo="Aulas do pacote">
            {pacote.contratadas == null ? (
              <p className="text-sm text-zinc-500">Este contrato renova por data, não por aula. Se for pacote flexível, diga quantas aulas foram contratadas abaixo.</p>
            ) : (
              <>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <strong className="text-2xl">{pacote.usadas}</strong>
                  <span className="text-sm text-zinc-400">de {pacote.contratadas} aulas dadas</span>
                  <Badge tom={pacote.terminou ? "alerta" : pacote.restantes! <= 2 ? "info" : "bom"}>
                    {pacote.terminou ? "pacote terminou" : `faltam ${pacote.restantes}`}
                  </Badge>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-emerald-400" style={{ width: `${Math.min(100, (pacote.usadas / pacote.contratadas) * 100)}%` }} />
                </div>
                {/* O ritmo é o que diz quando vender o próximo pacote — e quem está sumindo. */}
                {ritmo.semanas != null && ritmo.semanas > 0 && (
                  <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                    <div><dt className="text-xs text-zinc-500">Treinando há</dt><dd className="font-medium">{ritmo.semanas.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} semanas</dd></div>
                    <div><dt className="text-xs text-zinc-500">Ritmo</dt><dd className="font-medium">{ritmo.porSemana?.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}/semana</dd></div>
                    <div><dt className="text-xs text-zinc-500">Entre aulas</dt><dd className="font-medium">{ritmo.intervaloMedio?.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} dias</dd></div>
                    <div>
                      <dt className="text-xs text-zinc-500">{pacote.terminou ? "Última aula" : "Fecha por volta de"}</dt>
                      <dd className="font-medium">{pacote.terminou ? dataBr(ritmo.ultima) : ritmo.fimPrevisto ? dataBr(ritmo.fimPrevisto) : "—"}</dd>
                    </div>
                  </dl>
                )}
                {ritmo.diasDesdeUltima != null && ritmo.intervaloMedio != null && ritmo.diasDesdeUltima > Math.max(10, ritmo.intervaloMedio * 3) && !pacote.terminou && (
                  <p className="mt-2 text-sm text-amber-300">Última aula há {ritmo.diasDesdeUltima} dias, bem acima do ritmo dele ({descreverRitmo(ritmo)}). Vale perguntar o que aconteceu antes de o pacote esfriar.</p>
                )}
              </>
            )}
            {aulas.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {aulas.map((a, i) => (
                  <li key={a.id} className="flex items-center gap-1 rounded-lg border border-white/10 bg-black/30 px-2 py-1 text-xs text-zinc-300">
                    <span className="text-zinc-600">{i + 1}.</span>{dataBr(a.data)}
                    {!ro && <form action={removerAula}><input type="hidden" name="aula_id" value={a.id} /><input type="hidden" name="client_id" value={c.id} /><button type="submit" aria-label={`Remover aula de ${dataBr(a.data)}`} className="px-1 text-zinc-600 hover:text-rose-300">×</button></form>}
                  </li>
                ))}
              </ul>
            )}
            {!ro && (
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <ColarAulas clientId={c.id} />
                <Detalhes titulo="Tamanho do pacote">
                  <form action={definirPacote} className="flex gap-2">
                    <input type="hidden" name="client_id" value={c.id} />
                    <Input name="sessoes_contratadas" inputMode="numeric" placeholder="Ex.: 20" defaultValue={contratoAtivo?.sessoes_contratadas ?? ""} />
                    <Btn pequeno tom="secundario">Salvar</Btn>
                  </form>
                  <p className="mt-2 text-xs text-zinc-500">Vale para o contrato ativo. Em branco, o cliente volta a renovar por data.</p>
                </Detalhes>
              </div>
            )}
            {aulas.length > 0 && <p className="mt-3 text-xs text-zinc-500">Na mensagem de renovação essas datas vão inteiras, para o aluno conferir: {formatarDatas(aulas.map((a) => a.data))}.</p>}
          </Card>
          <Card titulo="Linha do tempo">
            {atividades.length === 0 ? <p className="text-sm text-zinc-500">Sem registros.</p> : <ol className="space-y-2">{atividades.map((a) => <li key={a.id} className="flex gap-3 text-sm"><span className="w-28 shrink-0 text-xs text-zinc-500">{dataHoraBr(a.ocorreu_em)}</span><span><Badge>{a.tipo}</Badge> {a.descricao}</span></li>)}</ol>}
            {!ro && <form action={registrarAtividade} className="mt-3 flex gap-2"><input type="hidden" name="client_id" value={c.id} /><input type="hidden" name="contact_id" value={contato.id} /><input type="hidden" name="tipo" value="note" /><Input name="descricao" placeholder="Nota comercial" required /><Btn pequeno tom="secundario">Anotar</Btn></form>}
          </Card>
        </div>
        <div className="space-y-4">
          <div className={onbAberto ? "hidden lg:block" : ""}>{cardOnboarding}</div>
          {legado && <div className={pendente && !onbAberto ? "hidden lg:block" : ""}>{cardEnvios}</div>}
          <Card titulo="Contato">
            <ul className="space-y-1 text-sm"><li>{contato.telefone ?? "—"}</li><li>{contato.email ?? "—"}</li><li>{contato.instagram ?? ""}</li><li className="text-zinc-500">{contato.cidade ?? ""}</li></ul>
            <p className="mt-2 text-xs text-zinc-500">Editar dados: pela ficha do lead.</p>
          </Card>
          <Card titulo="Indicações">
            {refUrl ? <p className="break-all text-sm">Link de indicação: <a href={refUrl} className="underline">{refUrl}</a></p> : !ro ? <form action={gerarCodigoIndicacao}><input type="hidden" name="contact_id" value={contato.id} /><Btn pequeno tom="secundario">Gerar link de indicação</Btn></form> : null}
            <p className="mt-2 text-sm">{indicados.length} pessoa(s) indicadas{indicados.length ? ": " + indicados.map((x) => x.nome).join(", ") : ""}</p>
            {contato.referred_by_contact_id && <p className="mt-1 text-xs text-zinc-500">Veio por indicação de {b.contatos.find((x) => x.id === contato.referred_by_contact_id)?.nome}</p>}
            {!ro && <form action={criarTarefa} className="mt-3 space-y-2"><input type="hidden" name="client_id" value={c.id} /><input type="hidden" name="contact_id" value={contato.id} /><input type="hidden" name="tipo" value="pedir_indicacao" /><input type="hidden" name="titulo" value="Pedir indicação" /><Input name="due_at" type="datetime-local" required /><Btn pequeno tom="ghost">Lembrar de pedir indicação</Btn></form>}
          </Card>
          <Card titulo="Relacionamento comercial">
            <ul className="space-y-1 text-sm">
              <li>Status: <Badge tom={c.status === "ativo" ? "bom" : "ruim"}>{c.status}</Badge></li>
              <li>Renovação: {dataBr(c.renewal_date)}</li>
              <li>Pagamentos pendentes: {receitas.filter((r) => r.status !== "collected").length}</li>
            </ul>
            <p className="mt-2 text-xs text-zinc-500">Isto não é "health score": só situação comercial.</p>
          </Card>
        </div>
      </div>
    </Pagina>
  );
}
