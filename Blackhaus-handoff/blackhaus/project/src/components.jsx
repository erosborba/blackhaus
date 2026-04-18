// Blackhaus — shared primitives (no styles collisions; all prefixed)

const cx = (...xs) => xs.filter(Boolean).join(" ");

const Avatar = ({ name, color, size = 32, src, ring }) => {
  const initials = (name || "").split(" ").filter(Boolean).slice(0, 2).map(s => s[0]).join("").toUpperCase();
  return (
    <div
      className={cx("bh-avatar", ring && "bh-avatar--ring")}
      style={{
        width: size, height: size,
        background: color ? `linear-gradient(135deg, ${color} 0%, ${color}88 100%)` : "linear-gradient(135deg, #3a2a1a, #6a4a2a)",
        fontSize: Math.max(10, size * 0.36),
      }}
    >
      {initials}
    </div>
  );
};

const Chip = ({ children, tone = "neutral", icon, soft, onClick, title }) => (
  <span className={cx("bh-chip", `bh-chip--${tone}`, soft && "bh-chip--soft")} onClick={onClick} title={title}>
    {icon ? <span className="bh-chip__i">{icon}</span> : null}
    {children}
  </span>
);

const Dot = ({ tone = "neutral", pulse }) => (
  <span className={cx("bh-dot", `bh-dot--${tone}`, pulse && "bh-dot--pulse")} />
);

const AIChip = ({ state = "ai", label }) => {
  const map = {
    ai:       { cls: "ai",       label: label || "IA atendendo" },
    human:    { cls: "human",    label: label || "Humano ativo" },
    handover: { cls: "handover", label: label || "Humano assumiu" },
    waiting:  { cls: "waiting",  label: label || "Aguardando cliente" },
    attention:{ cls: "attn",     label: label || "Precisa atenção" },
    closed:   { cls: "closed",   label: label || "Encerrado" },
  };
  const m = map[state] || map.ai;
  return (
    <span className={`ai-chip ai-chip--${m.cls}`}>
      <span className="ai-orb" />
      <span>{m.label}</span>
    </span>
  );
};

const Temperature = ({ temp, label, size = "sm" }) => (
  <span className={`bh-temp bh-temp--${temp} bh-temp--${size}`}>
    <span className="bh-temp__flame">
      {temp === "hot" && "🔥"}
      {temp === "warm" && "◐"}
      {temp === "cold" && "◯"}
    </span>
    {label}
  </span>
);

const Score = ({ value }) => {
  const pct = Math.max(0, Math.min(100, value));
  const tone = pct >= 80 ? "hot" : pct >= 55 ? "warm" : "cold";
  return (
    <div className={`bh-score bh-score--${tone}`} title={`Score ${pct}`}>
      <svg width="28" height="28" viewBox="0 0 28 28">
        <circle cx="14" cy="14" r="11" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" fill="none"/>
        <circle
          cx="14" cy="14" r="11"
          stroke="currentColor" strokeWidth="2" fill="none"
          strokeDasharray={`${(pct / 100) * 69.11} 100`}
          strokeLinecap="round"
          transform="rotate(-90 14 14)"
        />
      </svg>
      <span className="bh-score__n">{pct}</span>
    </div>
  );
};

const Segmented = ({ options, value, onChange }) => (
  <div className="bh-seg">
    {options.map(o => (
      <button
        key={o.value}
        className={cx("bh-seg__i", value === o.value && "is-active")}
        onClick={() => onChange(o.value)}
      >
        {o.label}
      </button>
    ))}
  </div>
);

const Btn = ({ children, variant = "ghost", size = "md", icon, iconRight, onClick, title, disabled, className }) => (
  <button
    className={cx("bh-btn", `bh-btn--${variant}`, `bh-btn--${size}`, disabled && "is-disabled", className)}
    onClick={onClick} title={title} disabled={disabled}
  >
    {icon && <span className="bh-btn__i">{icon}</span>}
    {children && <span className="bh-btn__t">{children}</span>}
    {iconRight && <span className="bh-btn__i">{iconRight}</span>}
  </button>
);

const KBD = ({ children }) => <span className="bh-kbd">{children}</span>;

const Tooltip = ({ label, children }) => (
  <span className="bh-tip" data-tip={label}>{children}</span>
);

Object.assign(window, { cx, Avatar, Chip, Dot, AIChip, Temperature, Score, Segmented, Btn, KBD, Tooltip });
