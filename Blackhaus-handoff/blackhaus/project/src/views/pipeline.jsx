// Blackhaus — Pipeline
function Pipeline() {
  const stages = [
    { id: "novo", label: "Novo", accent: "#a89e8d" },
    { id: "qualificacao", label: "Qualificação", accent: "#8aa9c7" },
    { id: "visita", label: "Visita", accent: "#d99558" },
    { id: "proposta", label: "Proposta", accent: "#c97a38" },
    { id: "fechado", label: "Fechado", accent: "#6fb28a" },
    { id: "perdido", label: "Perdido", accent: "#4f4839" },
  ];

  // Totals
  const totals = useMemo(() => {
    const t = {};
    for (const s of stages) {
      const leads = BH_DATA.LEADS.filter(l => l.stage === s.id);
      t[s.id] = {
        count: leads.length + (s.id === "novo" ? 4 : s.id === "qualificacao" ? 3 : s.id === "visita" ? 2 : s.id === "fechado" ? 5 : 0),
        value: leads.reduce((a, l) => a + (parseInt(l.budget.replace(/\D/g, "")) || 0), 0) / 1000,
      };
    }
    return t;
  }, []);

  // Extra synthetic leads per stage for visual density
  const extras = {
    novo: [
      { name: "Fernanda Teles", avatar: "FT", color: "#b5621f", preview: "Queria saber sobre financiamento", temp: "cold", origin: "Portal Zap", createdAt: "há 2h" },
      { name: "Diego Ruas", avatar: "DR", color: "#8aa9c7", preview: "Interesse em 3 dorm", temp: "warm", origin: "Indicação", createdAt: "há 5h" },
      { name: "Thiago Vale", avatar: "TV", color: "#a89e8d", preview: "Primeiro imóvel", temp: "cold", origin: "Site", createdAt: "há 1d" },
    ],
    qualificacao: [
      { name: "Sophia Amaral", avatar: "SA", color: "#d99558", preview: "Orçamento confirmado", temp: "warm", origin: "Meta Ads", createdAt: "há 2d" },
      { name: "Henrique Paz", avatar: "HP", color: "#6fb28a", preview: "Financiamento pré-aprovado", temp: "warm", origin: "Indicação", createdAt: "há 3d" },
    ],
    visita: [
      { name: "Lucas Barreto", avatar: "LB", color: "#ef6a3a", preview: "Visita no sábado às 15h", temp: "hot", origin: "Meta Ads", createdAt: "há 4d", visit: "Sáb 15:00" },
    ],
    fechado: [
      { name: "Ana Clara Dias", avatar: "AD", color: "#6fb28a", preview: "Contrato assinado", temp: "warm", origin: "Indicação", createdAt: "há 6d" },
      { name: "Ricardo Moll", avatar: "RM", color: "#c97a38", preview: "Financiamento aprovado", temp: "warm", origin: "Site", createdAt: "há 9d" },
    ],
  };

  return (
    <div className="pp" data-screen-label="Pipeline">
      <header className="pp__hd">
        <div>
          <h1 className="pp__title serif">Pipeline</h1>
          <div className="pp__sub">37 oportunidades ativas · R$ 24,8M em negociação · 6 conversões nos últimos 30 dias</div>
        </div>
        <div className="pp__hd-r">
          <Segmented
            value="mine"
            onChange={()=>{}}
            options={[{value: "mine", label: "Minhas"}, {value: "all", label: "Toda equipe"}]}
          />
          <Btn variant="ghost" size="md" icon={<I.Filter size={13}/>}>Filtrar</Btn>
          <Btn variant="ghost" size="md" icon={<I.Eye size={13}/>}>Visão</Btn>
          <Btn variant="primary" size="md" icon={<I.Plus size={13}/>}>Nova oportunidade</Btn>
        </div>
      </header>

      <div className="pp__board">
        {stages.map(s => (
          <PipelineColumn
            key={s.id}
            stage={s}
            leads={BH_DATA.LEADS.filter(l => l.stage === s.id)}
            extras={extras[s.id] || []}
            total={totals[s.id]}
          />
        ))}
      </div>
    </div>
  );
}

function PipelineColumn({ stage, leads, extras, total }) {
  const allCards = [...leads.map(l => ({ real: l })), ...extras.map(e => ({ fake: e }))];
  return (
    <div className="pp__col">
      <header className="pp__col-hd">
        <div className="pp__col-hd-l">
          <span className="pp__col-dot" style={{background: stage.accent}}/>
          <span className="pp__col-label">{stage.label}</span>
          <span className="pp__col-n mono">{total.count}</span>
        </div>
        <button className="pp__col-add"><I.Plus size={13}/></button>
      </header>
      <div className="pp__col-sub">R$ {(total.value).toFixed(1)}M · ticket médio 680k</div>

      <div className="pp__col-body">
        {allCards.map((c, i) => c.real
          ? <PipelineCard key={c.real.id} lead={c.real} />
          : <PipelineFake key={i} l={c.fake} />
        )}
      </div>
    </div>
  );
}

function PipelineCard({ lead }) {
  const dev = BH_DATA.DEVS.find(d => d.id === lead.devs?.[0]);
  const broker = BH_DATA.BROKERS.find(b => b.id === lead.broker);
  return (
    <div className={cx("pp__card", lead.needsAttention && "pp__card--attn", lead.temp === "hot" && "pp__card--hot")}>
      <div className="pp__card-top">
        <div className="pp__card-name">{lead.name}</div>
        <Score value={lead.score}/>
      </div>
      <div className="pp__card-meta">
        <span className="pp__card-origin">{lead.origin}</span>
        <span className="pp__card-budget mono">{lead.budget}</span>
      </div>
      {dev && (
        <div className="pp__card-dev">
          <span className="pp__card-dev-img" style={{background: dev.image}}/>
          <span>{dev.name}</span>
        </div>
      )}
      <div className="pp__card-foot">
        <div className="pp__card-foot-l">
          <Avatar name={broker?.name} color={broker?.color} size={18}/>
          <span className="pp__card-foot-n">{broker?.name.split(" ")[0]}</span>
        </div>
        <div className="pp__card-sig">
          {lead.aiState === "ai" && <span className="pp__sig pp__sig--ai"><span className="ai-orb"/> IA</span>}
          {lead.aiState === "human" && <span className="pp__sig pp__sig--human">humano</span>}
          {lead.aiState === "handover" && <span className="pp__sig pp__sig--hand">assumida</span>}
          {lead.aiState === "waiting" && <span className="pp__sig">aguarda</span>}
          {lead.visitAt && !lead.visitAt.includes("Realizada") && (
            <span className="pp__sig pp__sig--cal"><I.Calendar size={9}/> {lead.visitAt.split("·")[0]}</span>
          )}
        </div>
      </div>
      {lead.needsAttention && (
        <div className="pp__card-attn">
          <I.Sparkle size={10}/> {lead.needsAttentionReason}
        </div>
      )}
    </div>
  );
}

function PipelineFake({ l }) {
  return (
    <div className={cx("pp__card", l.temp === "hot" && "pp__card--hot")}>
      <div className="pp__card-top">
        <div className="pp__card-name">{l.name}</div>
        <Score value={l.temp === "hot" ? 85 : l.temp === "warm" ? 62 : 38}/>
      </div>
      <div className="pp__card-meta">
        <span className="pp__card-origin">{l.origin}</span>
        <span className="pp__card-budget mono">{l.createdAt}</span>
      </div>
      <div className="pp__card-foot">
        <div className="pp__card-foot-l">
          <Avatar name={l.name} color={l.color} size={18}/>
          <span className="pp__card-foot-n">{l.preview}</span>
        </div>
        {l.visit && <span className="pp__sig pp__sig--cal"><I.Calendar size={9}/> {l.visit}</span>}
      </div>
    </div>
  );
}

window.Pipeline = Pipeline;
