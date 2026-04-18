// Blackhaus — app shell
const { useState, useEffect, useMemo, useRef, useCallback } = React;

const TYPE_PAIRS = [
  { id: "editorial", name: "Editorial",  tag: "Atual",      sans: "Inter",          display: "Instrument Serif" },
  { id: "technical", name: "Técnico",    tag: "Vercel-ish", sans: "Geist",          display: "Geist Display" },
  { id: "warm-serif",name: "Humanista",  tag: "Warm",       sans: "Manrope",        display: "Fraunces" },
  { id: "swiss",     name: "Suíço",      tag: "Plex",       sans: "IBM Plex Sans",  display: "IBM Plex Serif" },
  { id: "geometric", name: "Geométrico", tag: "Moderno",    sans: "DM Sans",        display: "DM Serif Display" },
  { id: "contrast",  name: "Contraste",  tag: "Editorial",  sans: "Space Grotesk",  display: "Libre Caslon" },
];

const ROUTES = [
  { id: "inbox",         label: "Inbox",         icon: "Inbox",       badge: 7 },
  { id: "pipeline",      label: "Pipeline",      icon: "Pipeline" },
  { id: "agenda",        label: "Agenda",        icon: "Calendar",    badge: 3 },
  { id: "empreendimentos", label: "Empreendimentos", icon: "Building" },
  { id: "automations",   label: "Automações",    icon: "Automations", hitl: 2 },
  { id: "dashboard",     label: "Dashboard",     icon: "Dashboard" },
];

function useHashRoute(initial = "inbox") {
  const [route, setRoute] = useState(() => {
    const h = (window.location.hash || "").replace("#/", "").replace("#", "");
    return h || initial;
  });
  useEffect(() => {
    const on = () => {
      const h = (window.location.hash || "").replace("#/", "").replace("#", "");
      setRoute(h || initial);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  const go = useCallback((id) => { window.location.hash = "#/" + id; }, []);
  return [route, go];
}

function Sidebar({ route, go }) {
  return (
    <aside className="bh-side">
      <div className="bh-side__brand">
        <div className="bh-side__logo">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="2" y="2" width="18" height="18" rx="4" fill="url(#bh_g)" stroke="rgba(255,235,205,0.18)" />
            <path d="M6 15.5V6.5h3.2a2.2 2.2 0 0 1 0 4.4M6 10.9h3.7a2.3 2.3 0 0 1 0 4.6H6z" stroke="#1a0e05" strokeWidth="1.6" strokeLinejoin="round" fill="none"/>
            <defs>
              <linearGradient id="bh_g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e9a55f"/>
                <stop offset="100%" stopColor="#8a4e17"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="bh-side__wordmark">
          <div className="bh-side__name">Blackhaus</div>
          <div className="bh-side__org">Imobiliária Cardeal</div>
        </div>
        <button className="bh-side__switch" title="Trocar organização"><I.ChevronDown size={14}/></button>
      </div>

      <div className="bh-side__search">
        <I.Search size={14}/>
        <input placeholder="Buscar" />
        <span className="bh-side__kbd"><KBD>⌘K</KBD></span>
      </div>

      <nav className="bh-side__nav">
        {ROUTES.map(r => {
          const Ico = I[r.icon];
          const active = route === r.id;
          return (
            <button key={r.id} className={cx("bh-side__link", active && "is-active")} onClick={() => go(r.id)}>
              <span className="bh-side__ico"><Ico size={16}/></span>
              <span className="bh-side__label">{r.label}</span>
              {r.badge ? <span className="bh-side__badge">{r.badge}</span> : null}
              {r.hitl ? <span className="bh-side__badge bh-side__badge--ai">{r.hitl}</span> : null}
            </button>
          );
        })}
      </nav>

      <div className="bh-side__section">
        <div className="caps bh-side__cap">Corretores</div>
        <div className="bh-side__brokers">
          {BH_DATA.BROKERS.map(b => (
            <div className="bh-side__broker" key={b.id}>
              <Avatar name={b.name} color={b.color} size={20}/>
              <span className="bh-side__bname">{b.name.split(" ")[0]}</span>
              <span className="bh-side__bdot"><Dot tone={b.id === "b1" ? "ok" : b.id === "b3" ? "warn" : "cold"}/></span>
            </div>
          ))}
        </div>
      </div>

      <div className="bh-side__foot">
        <Avatar name="Beatriz Vieira" color="#c97a38" size={28}/>
        <div className="bh-side__me">
          <div className="bh-side__mname">Beatriz Vieira</div>
          <div className="bh-side__mrole">Corretora · Sênior</div>
        </div>
        <button className="bh-side__settings"><I.Settings size={15}/></button>
      </div>
    </aside>
  );
}

function App() {
  const [route, go] = useHashRoute("inbox");
  const [aiPresence, setAiPresence] = useState(() => localStorage.getItem("bh_ai_presence") || "protagonist");
  const [typePair, setTypePair] = useState(() => localStorage.getItem("bh_type_pair") || "editorial");
  const [tweaksOpen, setTweaksOpen] = useState(false);

  useEffect(() => {
    document.body.dataset.aiPresence = aiPresence === "protagonist" ? "protagonist" : "subtle";
    localStorage.setItem("bh_ai_presence", aiPresence);
  }, [aiPresence]);

  useEffect(() => {
    document.body.dataset.typePair = typePair;
    localStorage.setItem("bh_type_pair", typePair);
  }, [typePair]);

  // Tweaks wiring
  useEffect(() => {
    const listener = (e) => {
      if (e?.data?.type === "__activate_edit_mode") setTweaksOpen(true);
      if (e?.data?.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", listener);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", listener);
  }, []);

  const view = useMemo(() => {
    switch (route) {
      case "inbox":         return <Inbox/>;
      case "pipeline":      return <Pipeline/>;
      case "agenda":        return <Agenda/>;
      case "empreendimentos": return <Empreendimentos/>;
      case "automations":   return <Automations/>;
      case "dashboard":     return <Dashboard/>;
      default:              return <Inbox/>;
    }
  }, [route]);

  return (
    <div className="app" data-screen-label={"App — " + route}>
      <Sidebar route={route} go={go}/>
      <main className="bh-main">{view}</main>
      {tweaksOpen && (
        <div className="bh-tweaks">
          <div className="bh-tweaks__hd">
            <span className="serif">Tweaks</span>
            <button className="bh-tweaks__x" onClick={() => setTweaksOpen(false)}>×</button>
          </div>

          <div className="bh-tweaks__sec">
            <div className="caps">Tipografia</div>
            <div className="bh-type-list">
              {TYPE_PAIRS.map(p => (
                <button
                  key={p.id}
                  className={cx("bh-type-card", typePair === p.id && "is-active")}
                  data-type-pair={p.id}
                  onClick={() => {
                    setTypePair(p.id);
                    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { typePair: p.id } }, "*");
                  }}
                >
                  <div className="bh-type-card__hd">
                    <div className="bh-type-card__dot"/>
                    <span className="bh-type-card__name">{p.name}</span>
                    <span className="bh-type-card__tag">{p.tag}</span>
                  </div>
                  <div className="bh-type-card__display serif">Blackhaus</div>
                  <div className="bh-type-card__body">
                    <span className="bh-type-card__sans">{p.sans}</span>
                    <span className="bh-type-card__sep">·</span>
                    <span className="bh-type-card__serif serif">{p.display}</span>
                  </div>
                  <div className="bh-type-card__sample">
                    Camila Rezende · visita agendada amanhã · 10:30
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bh-tweaks__sec">
            <div className="caps">Presença da IA</div>
            <Segmented
              options={[{value: "subtle", label: "Discreta"}, {value: "protagonist", label: "Protagonista"}]}
              value={aiPresence}
              onChange={(v) => {
                setAiPresence(v);
                window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { aiPresence: v } }, "*");
              }}
            />
            <div className="bh-tweaks__hint">Controla a intensidade do glow, tinting e marcadores da IA em todo o produto.</div>
          </div>
        </div>
      )}
    </div>
  );
}

window.App = App;
