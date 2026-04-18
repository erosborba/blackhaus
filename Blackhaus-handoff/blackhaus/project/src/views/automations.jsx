// Blackhaus — Automations + Human-in-the-loop
function Automations() {
  const [tab, setTab] = useState("hitl");
  return (
    <div className="au" data-screen-label="Automations">
      <header className="au__hd">
        <div>
          <h1 className="au__title serif">Automações & IA</h1>
          <div className="au__sub">Follow-ups, lembretes e intervenções · 2 decisões pendentes · 18 disparadas hoje</div>
        </div>
        <div className="au__hd-r">
          <Segmented
            value={tab} onChange={setTab}
            options={[
              {value:"hitl", label:"Decisões da IA"},
              {value:"scheduled", label:"Agendadas"},
              {value:"templates", label:"Playbooks"},
            ]}
          />
          <Btn variant="primary" size="md" icon={<I.Plus size={13}/>}>Novo playbook</Btn>
        </div>
      </header>

      <div className="au__body">
        {tab === "hitl" && <HITL/>}
        {tab === "scheduled" && <Scheduled/>}
        {tab === "templates" && <Templates/>}
      </div>
    </div>
  );
}

function HITL() {
  return (
    <div className="au__hitl">
      <div className="au__hitl-hd ai-glow">
        <span className="ai-chip"><span className="ai-orb"/>Human-in-the-loop</span>
        <div className="au__hitl-t">A IA está em dúvida sobre <strong>2 respostas</strong>. Revise, corrija ou assuma a conversa.</div>
      </div>

      <HITLItem
        name="Eduardo Farias"
        lead="l2"
        reason="Pergunta fora do escopo dos documentos"
        confidence={62}
        question={"Vocês aceitam o meu apartamento como permuta no financiamento da Casa das Perdizes?"}
        draft={"Olá, Eduardo. A Construtora Inbau aceita permuta em alguns empreendimentos, porém o processo é avaliado caso a caso pela incorporadora. Posso pedir para o Rafael te ligar para detalhar?"}
        alternatives={[
          "Aceitamos permuta. Pode me mandar os dados do seu imóvel que eu avalio com a incorporadora?",
          "Ainda não tenho essa informação confirmada. Vou transferir para o Rafael, sua corretora responsável.",
        ]}
      />

      <HITLItem
        name="Roberto Campos"
        lead="l8"
        reason="Negociação de desconto acima da alçada automática"
        confidence={41}
        question={"Consigo fechar por R$ 2.25M em vez dos R$ 2.40M?"}
        draft={"Roberto, muito obrigado pela proposta. O valor publicado é R$ 2,40M. Posso checar com a gerência se há espaço de negociação e te dou retorno ainda hoje."}
        alternatives={[
          "Preciso validar com a gerência. Te retorno em até 2 horas com uma resposta.",
          "Vamos marcar 15 min para alinhar uma contraproposta?"
        ]}
      />
    </div>
  );
}

function HITLItem({ name, reason, confidence, question, draft, alternatives }) {
  const [selected, setSelected] = useState(0);
  const lead = BH_DATA.LEADS.find(l => l.name === name);
  return (
    <div className="au__hi">
      <div className="au__hi-hd">
        <div className="au__hi-hd-l">
          {lead && <Avatar name={lead.name} color={lead.color} size={36}/>}
          <div>
            <div className="au__hi-name">{name}</div>
            <div className="au__hi-reason">
              <span className="au__hi-dot"/> {reason}
            </div>
          </div>
        </div>
        <div className="au__hi-conf">
          <div className="au__hi-conf-l">Confiança da IA</div>
          <div className="au__hi-conf-bar">
            <div className={cx("au__hi-conf-fill", confidence < 60 && "is-low")} style={{width: `${confidence}%`}}/>
          </div>
          <div className="au__hi-conf-v mono">{confidence}%</div>
        </div>
      </div>

      <div className="au__hi-q">
        <span className="caps">Pergunta do cliente</span>
        <div className="au__hi-q-text">{question}</div>
      </div>

      <div className="au__hi-d">
        <div className="au__hi-d-hd">
          <span className="ai-chip"><span className="ai-orb"/>Rascunho da IA</span>
          <div className="au__hi-d-acts">
            <button className="au__hi-opt" onClick={() => setSelected(0)}><span className={cx("au__hi-opt-r", selected===0 && "is-on")}/>Rascunho</button>
            {alternatives.map((a, i) => (
              <button key={i} className="au__hi-opt" onClick={() => setSelected(i+1)}>
                <span className={cx("au__hi-opt-r", selected===i+1 && "is-on")}/>Alternativa {i+1}
              </button>
            ))}
          </div>
        </div>
        <div className="au__hi-d-text">
          {selected === 0 ? draft : alternatives[selected-1]}
        </div>
      </div>

      <div className="au__hi-acts">
        <Btn variant="danger" size="sm" icon={<I.Stop size={12}/>}>Assumir conversa</Btn>
        <div style={{flex:1}}/>
        <Btn variant="ghost" size="sm" icon={<I.Edit size={12}/>}>Editar</Btn>
        <Btn variant="primary" size="sm" icon={<I.Send size={12}/>}>Aprovar & enviar</Btn>
      </div>
    </div>
  );
}

function Scheduled() {
  const status = {
    scheduled: { cls: "warm", label: "agendado" },
    running: { cls: "ai", label: "rodando agora" },
    needs_review: { cls: "danger", label: "precisa revisão" },
    done: { cls: "ok", label: "concluído" },
    paused: { cls: "neutral", label: "pausado" },
  };
  return (
    <div className="au__sch">
      <div className="au__sch-timeline">
        {BH_DATA.AUTOMATIONS.map(a => {
          const s = status[a.status];
          return (
            <div key={a.id} className={cx("au__sch-row", `au__sch-row--${s.cls}`)}>
              <div className="au__sch-time">
                <div className="au__sch-dot"><span/></div>
                <div className="au__sch-when">{a.when}</div>
              </div>
              <div className="au__sch-card">
                <div className="au__sch-card-t">
                  <span className="au__sch-lead">{a.lead}</span>
                  <Chip tone={s.cls === "ai" ? "copper" : s.cls} soft>
                    {s.cls === "ai" && <span className="ai-orb" style={{width:5,height:5,borderRadius:999,background:"var(--ai-0)",boxShadow:"0 0 4px var(--ai-glow-a)",display:"inline-block",marginRight:4}}/>}
                    {s.label}
                  </Chip>
                </div>
                <div className="au__sch-card-a">{a.action} · <span className="au__sch-tpl">{a.template}</span></div>
                <div className="au__sch-card-f">
                  {a.status === "paused" && <Btn variant="ai" size="sm" icon={<I.Play size={11}/>}>Retomar</Btn>}
                  {a.status === "scheduled" && <Btn variant="ghost" size="sm" icon={<I.Pause size={11}/>}>Pausar</Btn>}
                  {a.status === "needs_review" && <Btn variant="primary" size="sm" icon={<I.Sparkle size={11}/>}>Revisar</Btn>}
                  {(a.status === "running" || a.status === "done") && <Btn variant="ghost" size="sm" icon={<I.Eye size={11}/>}>Ver conversa</Btn>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Templates() {
  const templates = [
    { name: "Qualificação inicial · IA", desc: "Apresenta a imobiliária, coleta orçamento, prazo e interesses.", runs: 142, success: 81, tone: "ai" },
    { name: "Lembrete de visita · 24h", desc: "Confirma visita e envia endereço no dia anterior.", runs: 38, success: 92, tone: "copper" },
    { name: "Follow-up 48h sem resposta", desc: "Reengajamento suave após 2 dias sem interação.", runs: 56, success: 64, tone: "warm" },
    { name: "Reativar proposta em aberto", desc: "Cadência de 3 toques em 7 dias com conteúdo de valor.", runs: 18, success: 55, tone: "warm" },
    { name: "Pós-visita · feedback", desc: "Coleta impressões 2h após a visita.", runs: 22, success: 88, tone: "ok" },
    { name: "Nutrição de lead frio", desc: "Sequência de 30 dias com novidades dos empreendimentos.", runs: 67, success: 42, tone: "cold" },
  ];
  return (
    <div className="au__tpl">
      {templates.map(t => (
        <div key={t.name} className={cx("au__tpl-c", t.tone === "ai" && "au__tpl-c--ai ai-glow")}>
          <div className="au__tpl-hd">
            <div className="au__tpl-n">{t.name}</div>
            {t.tone === "ai" && <span className="ai-chip"><span className="ai-orb"/>IA</span>}
          </div>
          <div className="au__tpl-d">{t.desc}</div>
          <div className="au__tpl-st">
            <div><span className="mono">{t.runs}</span><span>execuções</span></div>
            <div><span className="mono">{t.success}%</span><span>sucesso</span></div>
          </div>
          <div className="au__tpl-f">
            <Btn variant="ghost" size="sm" icon={<I.Edit size={11}/>}>Editar</Btn>
            <Btn variant="soft" size="sm" icon={<I.Play size={11}/>}>Executar</Btn>
          </div>
        </div>
      ))}
    </div>
  );
}

window.Automations = Automations;
