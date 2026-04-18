// Blackhaus — Inbox (hero screen)

function Inbox() {
  const [selected, setSelected] = useState("l1");
  const [filter, setFilter] = useState("all");
  const [aiMode, setAiMode] = useState("handover"); // ai | human | handover
  const [showContext, setShowContext] = useState(true);
  const [draft, setDraft] = useState("");
  const [showAISuggest, setShowAISuggest] = useState(true);

  const lead = BH_DATA.LEADS.find(l => l.id === selected) || BH_DATA.LEADS[0];
  const broker = BH_DATA.BROKERS.find(b => b.id === lead.broker);
  const convo = selected === "l1" ? BH_DATA.CONVO_L1 : BH_DATA.CONVO_L1.slice(0, 8);

  const filteredLeads = useMemo(() => {
    let list = BH_DATA.LEADS;
    if (filter === "unread")    list = list.filter(l => l.unread > 0);
    if (filter === "attention") list = list.filter(l => l.needsAttention);
    if (filter === "hot")       list = list.filter(l => l.temp === "hot");
    if (filter === "ai")        list = list.filter(l => l.aiState === "ai");
    if (filter === "mine")      list = list.filter(l => l.broker === "b1");
    return list;
  }, [filter]);

  return (
    <div className="ix" data-screen-label="Inbox">
      {/* ---------- Column 1: conversation list ---------- */}
      <section className="ix__list">
        <header className="ix__list-hd">
          <div className="ix__list-top">
            <div>
              <div className="ix__list-title serif">Conversas</div>
              <div className="ix__list-sub">12 ativas · 2 precisam atenção</div>
            </div>
            <Btn variant="soft" size="sm" icon={<I.Plus size={13}/>}>Nova</Btn>
          </div>

          <div className="ix__filter">
            {[
              {id: "all", label: "Todas", n: 12},
              {id: "mine", label: "Minhas", n: 4},
              {id: "unread", label: "Não lidas", n: 3},
              {id: "hot", label: "Quentes", n: 4},
              {id: "attention", label: "Atenção", n: 2, ai: true},
              {id: "ai", label: "Com IA", n: 5},
            ].map(f => (
              <button
                key={f.id}
                className={cx("ix__filter-i", filter === f.id && "is-active", f.ai && "ix__filter-i--ai")}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
                <span className="ix__filter-n">{f.n}</span>
              </button>
            ))}
          </div>
        </header>

        <div className="ix__list-body">
          {filteredLeads.map(l => (
            <ConvoItem
              key={l.id}
              lead={l}
              active={l.id === selected}
              onClick={() => setSelected(l.id)}
            />
          ))}
        </div>
      </section>

      {/* ---------- Column 2: conversation thread ---------- */}
      <section className="ix__thread">
        <ThreadHeader
          lead={lead}
          broker={broker}
          aiMode={aiMode}
          setAiMode={setAiMode}
          showContext={showContext}
          setShowContext={setShowContext}
        />

        <ThreadBody convo={convo} lead={lead}/>

        <ThreadComposer
          draft={draft}
          setDraft={setDraft}
          aiMode={aiMode}
          setAiMode={setAiMode}
          showAISuggest={showAISuggest}
          setShowAISuggest={setShowAISuggest}
        />
      </section>

      {/* ---------- Column 3: context rail ---------- */}
      {showContext && <ContextRail lead={lead} broker={broker}/>}
    </div>
  );
}

/* ============ Convo item ============ */
function ConvoItem({ lead, active, onClick }) {
  const tempTone = lead.temp === "hot" ? "hot" : lead.temp === "warm" ? "warm" : "cold";
  const showGlow = lead.aiState === "ai" || lead.aiState === "handover";
  return (
    <button className={cx("ix__c", active && "is-active", showGlow && lead.aiState === "ai" && "ix__c--ai")} onClick={onClick}>
      <div className="ix__c-l">
        <Avatar name={lead.name} color={lead.color} size={38}/>
        {lead.aiState === "ai" && <span className="ix__c-orb ix__c-orb--ai" />}
        {lead.aiState === "handover" && <span className="ix__c-orb ix__c-orb--hand" />}
      </div>
      <div className="ix__c-m">
        <div className="ix__c-row">
          <span className="ix__c-name">{lead.name}</span>
          <span className="ix__c-time mono">{lead.lastMessageAt}</span>
        </div>
        <div className="ix__c-row ix__c-row--sub">
          <span className={cx("ix__c-preview", lead.unread > 0 && "is-unread")}>
            {lead.aiState === "ai" && <span className="ix__c-prefix">IA ·</span>}
            {lead.preview}
          </span>
          {lead.unread > 0 && <span className="ix__c-unread">{lead.unread}</span>}
        </div>
        <div className="ix__c-tags">
          <span className={`ix__c-pill ix__c-pill--${tempTone}`}>
            <Dot tone={tempTone}/> {lead.stageLabel}
          </span>
          {lead.needsAttention && (
            <span className="ix__c-pill ix__c-pill--attn">
              <I.Sparkle size={10}/> Atenção
            </span>
          )}
          {lead.visitAt && !lead.needsAttention && (
            <span className="ix__c-pill ix__c-pill--neutral">
              <I.Calendar size={10}/> {lead.visitAt.replace("·", "·")}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

/* ============ Thread header ============ */
function ThreadHeader({ lead, broker, aiMode, setAiMode, showContext, setShowContext }) {
  return (
    <header className="ix__hd">
      <div className="ix__hd-l">
        <Avatar name={lead.name} color={lead.color} size={40}/>
        <div>
          <div className="ix__hd-name">
            {lead.name}
            <span className="ix__hd-phone mono">{lead.phone}</span>
          </div>
          <div className="ix__hd-meta">
            <span className="ix__hd-origin"><I.Whats size={11}/> {lead.origin}</span>
            <span className="ix__hd-sep">·</span>
            <span>Corretor: <span style={{color: "var(--text-1)"}}>{broker.name}</span></span>
            <span className="ix__hd-sep">·</span>
            <span>Estágio: <span style={{color: "var(--text-1)"}}>{lead.stageLabel}</span></span>
          </div>
        </div>
      </div>

      <div className="ix__hd-r">
        {/* AI state switcher — the centerpiece */}
        <div className={cx("ix__ai-ctl", `ix__ai-ctl--${aiMode}`, "ai-glow")}>
          <div className="ix__ai-ctl-state">
            <div className="ix__ai-ctl-orb">
              <span className="ix__ai-ctl-orb-inner"/>
            </div>
            <div>
              <div className="ix__ai-ctl-label">
                {aiMode === "ai" && "IA atendendo"}
                {aiMode === "human" && "Você está atendendo"}
                {aiMode === "handover" && "Você assumiu"}
              </div>
              <div className="ix__ai-ctl-sub">
                {aiMode === "ai" && "Respostas automáticas baseadas em 4 empreendimentos"}
                {aiMode === "human" && "IA em standby, observando o contexto"}
                {aiMode === "handover" && "IA pausada · pode retomar a qualquer momento"}
              </div>
            </div>
          </div>
          <div className="ix__ai-ctl-btns">
            {aiMode === "ai" && (
              <Btn variant="soft" size="sm" icon={<I.Pause size={12}/>} onClick={() => setAiMode("handover")}>Assumir</Btn>
            )}
            {aiMode === "handover" && (
              <Btn variant="ai" size="sm" icon={<I.Sparkle size={12}/>} onClick={() => setAiMode("ai")}>Devolver à IA</Btn>
            )}
            {aiMode === "human" && (
              <Btn variant="ai" size="sm" icon={<I.Sparkle size={12}/>} onClick={() => setAiMode("ai")}>Ativar IA</Btn>
            )}
          </div>
        </div>

        <Btn variant="ghost" size="md" icon={<I.Phone size={14}/>} title="Ligar"/>
        <Btn variant="ghost" size="md" icon={<I.MoreH size={14}/>}/>
        <Btn
          variant={showContext ? "soft" : "ghost"}
          size="md"
          icon={<I.Layers size={14}/>}
          onClick={() => setShowContext(v => !v)}
          title="Contexto"
        />
      </div>
    </header>
  );
}

/* ============ Thread body ============ */
function ThreadBody({ convo, lead }) {
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lead?.id]);

  return (
    <div className="ix__body" ref={scrollRef}>
      <div className="ix__summary ai-glow">
        <div className="ix__summary-hd">
          <span className="ai-chip"><span className="ai-orb"/>Resumo da IA</span>
          <span className="ix__summary-time mono">atualizado há 3 min</span>
        </div>
        <div className="ix__summary-body">{lead.summary}</div>
        <div className="ix__summary-next">
          <I.ArrowRight size={12}/>
          <span className="caps">próximo passo</span>
          <span className="ix__summary-next-t">{lead.nextAction}</span>
        </div>
      </div>

      <div className="ix__day"><span>ontem</span></div>

      {convo.map((m, i) => <Message key={i} m={m} />)}

      <div className="ix__day"><span>hoje</span></div>

      {/* typing indicator — subtle */}
      <div className="ix__typing">
        <div className="ix__typing-dots"><span/><span/><span/></div>
        <span>Camila está digitando…</span>
      </div>
    </div>
  );
}

function Message({ m }) {
  if (m.from === "event") {
    return (
      <div className={cx("ix__event", `ix__event--${m.subtype}`)}>
        <span className="ix__event-line"/>
        <span className="ix__event-body">
          {m.subtype === "scheduled" && <I.Calendar size={11}/>}
          {m.subtype === "handover" && <I.Human size={11}/>}
          {m.text}
        </span>
        <span className="ix__event-line"/>
      </div>
    );
  }

  const fromMe = m.from === "broker" || m.from === "ai";
  const isAI = m.from === "ai";

  if (m.type === "attach") {
    return (
      <div className={cx("ix__row", fromMe && "ix__row--me")}>
        {!fromMe && <div className="ix__row-av"><Avatar name="Camila Rezende" color="#d99558" size={26}/></div>}
        <div className={cx("ix__bub ix__bub--attach", fromMe && "ix__bub--me", isAI && "ix__bub--ai ai-glow")}>
          <div className="ix__attach">
            <div className="ix__attach-ico"><I.File size={16}/></div>
            <div>
              <div className="ix__attach-label">{m.label}</div>
              <div className="ix__attach-meta">{m.meta}</div>
            </div>
          </div>
          <div className="ix__bub-foot">
            {isAI && <span className="ix__bub-ai"><span className="ai-orb"/>IA</span>}
            <span className="mono ix__bub-t">{m.t}</span>
            {fromMe && <I.CheckDouble size={11}/>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cx("ix__row", fromMe && "ix__row--me")}>
      {!fromMe && <div className="ix__row-av"><Avatar name="Camila Rezende" color="#d99558" size={26}/></div>}
      <div className={cx("ix__bub", fromMe && "ix__bub--me", isAI && "ix__bub--ai ai-glow")}>
        <div className="ix__bub-text">{m.text}</div>
        <div className="ix__bub-foot">
          {isAI && <span className="ix__bub-ai"><span className="ai-orb"/>IA</span>}
          {m.from === "broker" && <span className="ix__bub-who">Beatriz</span>}
          <span className="mono ix__bub-t">{m.t}</span>
          {fromMe && <I.CheckDouble size={11}/>}
        </div>
      </div>
    </div>
  );
}

/* ============ Composer ============ */
function ThreadComposer({ draft, setDraft, aiMode, setAiMode, showAISuggest, setShowAISuggest }) {
  return (
    <div className="ix__comp">
      {showAISuggest && aiMode !== "ai" && (
        <div className="ix__sugg ai-glow">
          <div className="ix__sugg-hd">
            <span className="ai-chip"><span className="ai-orb"/>Sugestões da IA</span>
            <button className="ix__sugg-x" onClick={() => setShowAISuggest(false)}>×</button>
          </div>
          <div className="ix__sugg-list">
            {BH_DATA.AI_SUGGESTIONS.map((s, i) => (
              <button key={i} className="ix__sugg-i" onClick={() => setDraft(s)}>
                <span className="ix__sugg-idx mono">{i + 1}</span>
                <span>{s}</span>
                <span className="ix__sugg-kbd"><KBD>⌘{i+1}</KBD></span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="ix__comp-box">
        <div className="ix__comp-tabs">
          <button className="is-active">WhatsApp</button>
          <button>Nota interna</button>
        </div>
        <textarea
          className="ix__comp-ta"
          placeholder="Escreva para Camila…  (⌘↵ enviar · / comandos · @ mencionar)"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={2}
        />
        <div className="ix__comp-foot">
          <div className="ix__comp-tools">
            <button title="Anexo"><I.Paperclip size={15}/></button>
            <button title="Áudio"><I.Mic size={15}/></button>
            <button title="Templates"><I.Layers size={15}/></button>
            <button title="Agendar envio"><I.Clock size={15}/></button>
            <span className="ix__comp-sep"/>
            <button title="Inserir empreendimento" className="ix__comp-ins">
              <I.Building size={13}/> <span>Haus Ipiranga</span>
            </button>
          </div>
          <div className="ix__comp-send">
            <Btn variant="ghost" size="sm" icon={<I.Sparkle size={12}/>} onClick={() => setShowAISuggest(true)}>IA sugere</Btn>
            <Btn variant="primary" size="sm" icon={<I.Send size={12}/>}>Enviar  <KBD>⌘↵</KBD></Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ Context rail (right) ============ */
function ContextRail({ lead, broker }) {
  const devs = lead.devs.map(id => BH_DATA.DEVS.find(d => d.id === id)).filter(Boolean);
  return (
    <aside className="ix__ctx">
      <div className="ix__ctx-hd">
        <Avatar name={lead.name} color={lead.color} size={56}/>
        <div className="ix__ctx-name">{lead.name}</div>
        <div className="ix__ctx-sub">{lead.phone}</div>
        <div className="ix__ctx-acts">
          <Tooltip label="Abrir perfil"><button className="ix__ctx-a"><I.User size={13}/></button></Tooltip>
          <Tooltip label="Email"><button className="ix__ctx-a"><I.Mail size={13}/></button></Tooltip>
          <Tooltip label="Ligar"><button className="ix__ctx-a"><I.Phone size={13}/></button></Tooltip>
          <Tooltip label="Fixar"><button className="ix__ctx-a"><I.Pin size={13}/></button></Tooltip>
        </div>
      </div>

      {/* Heat + score */}
      <div className="ix__ctx-stat">
        <div className="ix__ctx-stat-i">
          <Score value={lead.score}/>
          <div>
            <div className="ix__ctx-stat-v">{lead.score}</div>
            <div className="ix__ctx-stat-l">Score IA</div>
          </div>
        </div>
        <div className="ix__ctx-stat-i">
          <div className={`ix__ctx-flame ix__ctx-flame--${lead.temp}`}>
            {lead.temp === "hot" ? "🔥" : lead.temp === "warm" ? "◐" : "◯"}
          </div>
          <div>
            <div className="ix__ctx-stat-v">{lead.tempLabel}</div>
            <div className="ix__ctx-stat-l">Temperatura</div>
          </div>
        </div>
      </div>

      <Section label="Perfil comercial">
        <Field k="Origem" v={lead.origin}/>
        <Field k="Corretor" v={<span className="ix__ctx-broker"><Avatar name={broker.name} color={broker.color} size={16}/> {broker.name}</span>}/>
        <Field k="Orçamento" v={lead.budget}/>
        <Field k="Horizonte" v={lead.horizon}/>
        <Field k="Estágio" v={<Chip tone="copper">{lead.stageLabel}</Chip>}/>
      </Section>

      <Section label="Interesses">
        <div className="ix__ctx-tags">
          {lead.interests.map(i => <Chip key={i} tone="neutral" soft>{i}</Chip>)}
        </div>
      </Section>

      {lead.objections?.length > 0 && (
        <Section label="Objeções detectadas">
          <div className="ix__ctx-tags">
            {lead.objections.map(o => <Chip key={o} tone="warn">{o}</Chip>)}
          </div>
        </Section>
      )}

      <Section label={`Empreendimentos (${devs.length})`}>
        {devs.map(d => (
          <div className="ix__ctx-dev" key={d.id}>
            <div className="ix__ctx-dev-img" style={{background: d.image}}/>
            <div className="ix__ctx-dev-m">
              <div className="ix__ctx-dev-n">{d.name}</div>
              <div className="ix__ctx-dev-s">{d.neighborhood} · {d.typologies[0]}</div>
            </div>
            <button className="ix__ctx-dev-go"><I.Chevron size={12}/></button>
          </div>
        ))}
      </Section>

      <Section label="Próximos passos">
        <div className="ix__ctx-task">
          <div className="ix__ctx-task-ico"><I.Calendar size={13}/></div>
          <div>
            <div className="ix__ctx-task-t">Visita · Haus Ipiranga</div>
            <div className="ix__ctx-task-s">sáb 18/04 · 10:30 · com Beatriz</div>
          </div>
          <Chip tone="ok">confirmada</Chip>
        </div>
        <div className="ix__ctx-task">
          <div className="ix__ctx-task-ico ix__ctx-task-ico--ai ai-glow"><I.Bolt size={13}/></div>
          <div>
            <div className="ix__ctx-task-t">Lembrete automático</div>
            <div className="ix__ctx-task-s">sex 17/04 · 10:30 · IA enviará endereço + PIN</div>
          </div>
          <Chip tone="neutral">agendado</Chip>
        </div>
      </Section>
    </aside>
  );
}

function Section({ label, children }) {
  return (
    <div className="ix__ctx-sec">
      <div className="caps ix__ctx-sec-h">{label}</div>
      <div className="ix__ctx-sec-b">{children}</div>
    </div>
  );
}
function Field({ k, v }) {
  return (
    <div className="ix__ctx-f">
      <span className="ix__ctx-f-k">{k}</span>
      <span className="ix__ctx-f-v">{v}</span>
    </div>
  );
}

window.Inbox = Inbox;
