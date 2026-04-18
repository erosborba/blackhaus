// Blackhaus — Dashboard (gestor)
function Dashboard() {
  return (
    <div className="db" data-screen-label="Dashboard">
      <header className="db__hd">
        <div>
          <h1 className="db__title serif">Saúde operacional</h1>
          <div className="db__sub">Imobiliária Cardeal · últimos 30 dias · comparado a período anterior</div>
        </div>
        <div className="db__hd-r">
          <Segmented value="30" onChange={()=>{}} options={[{value:"7",label:"7d"},{value:"30",label:"30d"},{value:"90",label:"90d"}]}/>
          <Btn variant="ghost" size="md" icon={<I.ArrowDown size={13}/>}>Exportar</Btn>
        </div>
      </header>

      <div className="db__body">
        {/* Row 1 — headline metrics */}
        <div className="db__kpis">
          <KPI label="Tempo 1ª resposta" value="47s" delta="-34%" good hint="Mediana · IA respondeu em até 1 min em 94% dos leads"/>
          <KPI label="Leads atendidos" value="214" delta="+18%" good split={[{l:"IA",v:82,tone:"ai"},{l:"humano",v:18}]}/>
          <KPI label="Visitas agendadas" value="38" delta="+12%" good/>
          <KPI label="Taxa de conversão" value="14,2%" delta="+3,1pp" good hint="Leads → proposta"/>
          <KPI label="No-show" value="11%" delta="-4pp" good invert/>
        </div>

        {/* Row 2 — funnel + response */}
        <div className="db__row">
          <div className="db__card db__card--funnel">
            <div className="db__card-hd">
              <div>
                <div className="caps">Funil comercial</div>
                <div className="db__card-t serif">Conversão por estágio</div>
              </div>
              <Chip tone="copper" soft>abril 2026</Chip>
            </div>
            <div className="db__funnel">
              {[
                {l:"Novos", v: 214, pct: 100, tone:"neutral"},
                {l:"Qualificados", v: 148, pct: 69, tone:"info"},
                {l:"Visitas agendadas", v: 82, pct: 38, tone:"copper"},
                {l:"Visitas realizadas", v: 62, pct: 29, tone:"copper"},
                {l:"Propostas", v: 34, pct: 16, tone:"warm"},
                {l:"Fechados", v: 18, pct: 8.4, tone:"ok"},
              ].map(s => (
                <div className="db__f-row" key={s.l}>
                  <div className="db__f-l">
                    <span className="db__f-lbl">{s.l}</span>
                    <span className="db__f-pct mono">{s.pct}%</span>
                  </div>
                  <div className="db__f-bar">
                    <div className={`db__f-fill db__f-fill--${s.tone}`} style={{width: `${s.pct}%`}}/>
                    <span className="db__f-n mono">{s.v}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="db__card">
            <div className="db__card-hd">
              <div>
                <div className="caps">Resposta diária</div>
                <div className="db__card-t serif">Mediana · IA vs Humano</div>
              </div>
            </div>
            <Sparkline/>
            <div className="db__legend">
              <span className="db__legend-i"><span className="db__legend-d" style={{background:"var(--copper-400)"}}/>IA · 32s</span>
              <span className="db__legend-i"><span className="db__legend-d" style={{background:"var(--text-2)"}}/>Humano · 6m12s</span>
            </div>
          </div>
        </div>

        {/* Row 3 — brokers + bottlenecks */}
        <div className="db__row">
          <div className="db__card">
            <div className="db__card-hd">
              <div>
                <div className="caps">Conversão por corretor</div>
                <div className="db__card-t serif">Visita → Proposta · 30d</div>
              </div>
            </div>
            <div className="db__brokers">
              {[
                {b: BH_DATA.BROKERS[0], leads: 62, visits: 22, prop: 9, rate: 41},
                {b: BH_DATA.BROKERS[1], leads: 48, visits: 16, prop: 6, rate: 37},
                {b: BH_DATA.BROKERS[2], leads: 55, visits: 18, prop: 5, rate: 28},
                {b: BH_DATA.BROKERS[3], leads: 39, visits: 12, prop: 3, rate: 25},
              ].map((r) => (
                <div className="db__broker" key={r.b.id}>
                  <Avatar name={r.b.name} color={r.b.color} size={28}/>
                  <div className="db__broker-n">
                    <div>{r.b.name}</div>
                    <div className="db__broker-s mono">{r.leads} leads · {r.visits} visitas · {r.prop} propostas</div>
                  </div>
                  <div className="db__broker-bar">
                    <div className="db__broker-fill" style={{width: `${r.rate*2}%`}}/>
                  </div>
                  <span className="db__broker-rate mono">{r.rate}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="db__card">
            <div className="db__card-hd">
              <div>
                <div className="caps">Disciplina & gargalos</div>
                <div className="db__card-t serif">Onde o funil está travando</div>
              </div>
              <Chip tone="warm" soft>3 alertas</Chip>
            </div>
            <div className="db__alerts">
              <Alert tone="danger" title="9 propostas sem follow-up há 3+ dias" sub="R$ 8,2M em valor · Beatriz (3), Tomás (4), Helena (2)"/>
              <Alert tone="warn" title="Tempo de resposta no turno noturno aumentou 42%" sub="Entre 20h–23h · revisar cobertura automática"/>
              <Alert tone="info" title="Haus Ipiranga · taxa de no-show 18%" sub="2pp acima da média · revisar fluxo de lembretes"/>
              <Alert tone="ok" title="Disciplina geral: 82 / 100" sub="+6 pts vs mês passado · metas cumpridas em 5 de 6 critérios"/>
            </div>
          </div>
        </div>

        {/* Row 4 — by empreendimento */}
        <div className="db__card db__card--wide">
          <div className="db__card-hd">
            <div>
              <div className="caps">Desempenho por empreendimento</div>
              <div className="db__card-t serif">Leads → Visita → Proposta</div>
            </div>
          </div>
          <table className="db__tbl">
            <thead>
              <tr>
                <th>Empreendimento</th>
                <th>Leads</th>
                <th>Visitas</th>
                <th>No-show</th>
                <th>Propostas</th>
                <th>Conversão</th>
                <th>Ticket médio</th>
                <th style={{width:"180px"}}>Funil</th>
              </tr>
            </thead>
            <tbody>
              {[
                {d: BH_DATA.DEVS[0], leads: 84, visits: 26, ns: 11, prop: 9, conv: 10.7, ticket: "R$ 612k"},
                {d: BH_DATA.DEVS[1], leads: 52, visits: 19, ns: 6, prop: 7, conv: 13.4, ticket: "R$ 1.48M"},
                {d: BH_DATA.DEVS[2], leads: 48, visits: 14, ns: 4, prop: 5, conv: 10.4, ticket: "R$ 742k"},
                {d: BH_DATA.DEVS[3], leads: 30, visits: 3, ns: 0, prop: 0, conv: 0, ticket: "—"},
              ].map(r => (
                <tr key={r.d.id}>
                  <td>
                    <div className="db__tbl-dev">
                      <span className="db__tbl-img" style={{background: r.d.image}}/>
                      <span>{r.d.name}</span>
                    </div>
                  </td>
                  <td className="mono">{r.leads}</td>
                  <td className="mono">{r.visits}</td>
                  <td className="mono">{r.ns}</td>
                  <td className="mono">{r.prop}</td>
                  <td className="mono" style={{color: r.conv >= 12 ? "#9fd4b5" : r.conv >= 8 ? "var(--text-0)" : "var(--text-3)"}}>{r.conv}%</td>
                  <td className="mono">{r.ticket}</td>
                  <td><MiniFunnel a={r.leads} b={r.visits} c={r.prop}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KPI({ label, value, delta, good, hint, invert, split }) {
  const deltaGood = invert ? !good : good;
  return (
    <div className="db__kpi">
      <div className="db__kpi-l">{label}</div>
      <div className="db__kpi-row">
        <div className="db__kpi-v">{value}</div>
        <div className={cx("db__kpi-d", deltaGood ? "is-good" : "is-bad")}>
          {deltaGood ? "↑" : "↓"} {delta}
        </div>
      </div>
      {hint && <div className="db__kpi-h">{hint}</div>}
      {split && (
        <div className="db__kpi-split">
          {split.map(s => (
            <div key={s.l} className="db__kpi-sp">
              <div className="db__kpi-sp-bar">
                <div className={cx("db__kpi-sp-fill", s.tone === "ai" && "is-ai")} style={{width: `${s.v}%`}}/>
              </div>
              <div className="db__kpi-sp-lbl"><span>{s.l}</span><span className="mono">{s.v}%</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Sparkline() {
  // Two curves — IA (fast) and humano
  const w = 400, h = 90;
  const ai = [38,32,28,44,30,24,36,28,32,26,30,34,28,30,32];
  const hu = [420,380,390,360,430,420,380,360,372,390,382,400,380,372,380];
  const max = 500;
  const pts = (vals) => vals.map((v, i) => `${(i/(vals.length-1))*w},${h - (v/max)*h*0.9 - 4}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="db__spark">
      <defs>
        <linearGradient id="sp_c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d99558" stopOpacity="0.25"/>
          <stop offset="1" stopColor="#d99558" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon fill="url(#sp_c)" points={`0,${h} ${pts(ai)} ${w},${h}`}/>
      <polyline fill="none" stroke="#d99558" strokeWidth="1.5" points={pts(ai)}/>
      <polyline fill="none" stroke="rgba(168,158,141,0.5)" strokeWidth="1.2" strokeDasharray="3 3" points={pts(hu)}/>
    </svg>
  );
}

function Alert({ tone, title, sub }) {
  return (
    <div className={`db__alert db__alert--${tone}`}>
      <span className={`db__alert-dot db__alert-dot--${tone}`}/>
      <div>
        <div className="db__alert-t">{title}</div>
        <div className="db__alert-s">{sub}</div>
      </div>
      <button className="db__alert-go"><I.Chevron size={12}/></button>
    </div>
  );
}

function MiniFunnel({ a, b, c }) {
  return (
    <div className="db__mf">
      <div className="db__mf-seg" style={{flex: a || 1}}/>
      <div className="db__mf-seg db__mf-seg--b" style={{flex: b || 0.01}}/>
      <div className="db__mf-seg db__mf-seg--c" style={{flex: c || 0.01}}/>
    </div>
  );
}

window.Dashboard = Dashboard;
