// Blackhaus — Agenda
function Agenda() {
  const [view, setView] = useState("week");
  const days = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
  const weekDates = ["12","13","14","15","16","17","18"];
  const hours = Array.from({length: 11}, (_, i) => i + 8);

  // map events per day+hour
  const byDay = useMemo(() => {
    const m = {};
    for (const e of BH_DATA.AGENDA) {
      const d = e.date.split("-")[2];
      (m[d] = m[d] || []).push(e);
    }
    return m;
  }, []);

  return (
    <div className="ag" data-screen-label="Agenda">
      <header className="ag__hd">
        <div>
          <h1 className="ag__title serif">Agenda</h1>
          <div className="ag__sub">Abril 2026 · 14 compromissos esta semana · 2 precisam confirmação</div>
        </div>
        <div className="ag__hd-r">
          <Segmented
            value={view} onChange={setView}
            options={[{value: "day", label: "Dia"}, {value: "week", label: "Semana"}, {value: "month", label: "Mês"}]}
          />
          <Btn variant="ghost" size="md" icon={<I.ArrowUp size={13}/>} title="Hoje">Hoje</Btn>
          <Btn variant="ghost" size="md" icon={<I.Chevron size={13}/>}/>
          <Btn variant="primary" size="md" icon={<I.Plus size={13}/>}>Novo compromisso</Btn>
        </div>
      </header>

      <div className="ag__grid">
        {/* hour gutter */}
        <div className="ag__gutter">
          <div className="ag__gutter-sp"/>
          {hours.map(h => (
            <div key={h} className="ag__gutter-h mono">{String(h).padStart(2,"0")}:00</div>
          ))}
        </div>

        {days.map((d, i) => (
          <div key={d} className={cx("ag__col", weekDates[i] === "17" && "ag__col--today")}>
            <div className="ag__col-hd">
              <span className="ag__col-d">{d}</span>
              <span className={cx("ag__col-n", weekDates[i] === "17" && "is-today")}>{weekDates[i]}</span>
            </div>
            <div className="ag__col-body">
              {hours.map(h => <div key={h} className="ag__slot"/>)}
              {/* events */}
              {(byDay[weekDates[i]] || []).map(e => <AgendaEvent key={e.id} e={e}/>)}
              {/* now marker on today */}
              {weekDates[i] === "17" && <div className="ag__now" style={{top: `${(14.5-8)*44 + 22}px`}}>
                <span className="ag__now-dot"/>
                <span className="ag__now-line"/>
              </div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgendaEvent({ e }) {
  const top = (parseInt(e.time.split(":")[0]) - 8) * 44 + (parseInt(e.time.split(":")[1]) / 60) * 44 + 22;
  const h = (e.duration / 60) * 44;
  const dev = BH_DATA.DEVS.find(d => d.id === e.dev);
  const broker = BH_DATA.BROKERS.find(b => b.id === e.broker);
  const statusMap = {
    confirmed: { cls: "ok", label: "confirmada" },
    pending: { cls: "warn", label: "pendente" },
    done: { cls: "neutral", label: "realizada" },
    noshow: { cls: "danger", label: "no-show" },
  };
  const s = statusMap[e.status];
  return (
    <div
      className={cx("ag__ev", `ag__ev--${e.type}`, `ag__ev--${e.status}`)}
      style={{top: `${top}px`, height: `${h}px`}}
    >
      <div className="ag__ev-top">
        <span className="ag__ev-time mono">{e.time}</span>
        <span className={`ag__ev-status ag__ev-status--${s.cls}`}>{s.label}</span>
      </div>
      <div className="ag__ev-title">{e.title}</div>
      <div className="ag__ev-lead">
        {broker && <Avatar name={broker.name} color={broker.color} size={14}/>}
        <span>{e.lead}</span>
      </div>
    </div>
  );
}

window.Agenda = Agenda;
