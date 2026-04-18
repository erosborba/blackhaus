// Blackhaus — icons. Thin, 1.5px stroke, 20×20 viewBox. Copper-friendly.
const Icon = ({ children, size = 16, className = "", style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const I = {
  Inbox: (p) => <Icon {...p}><path d="M3 11l2-6h10l2 6"/><path d="M3 11v5h14v-5"/><path d="M3 11h4l1 2h4l1-2h4"/></Icon>,
  Pipeline: (p) => <Icon {...p}><rect x="3" y="4" width="3" height="12" rx="1"/><rect x="8.5" y="4" width="3" height="8" rx="1"/><rect x="14" y="4" width="3" height="5" rx="1"/></Icon>,
  Calendar: (p) => <Icon {...p}><rect x="3" y="4" width="14" height="13" rx="2"/><path d="M3 8h14M7 2v4M13 2v4"/></Icon>,
  Building: (p) => <Icon {...p}><path d="M4 17V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v12"/><path d="M12 9h3a1 1 0 0 1 1 1v7"/><path d="M2 17h16"/><path d="M7 8h2M7 11h2M7 14h2"/></Icon>,
  Dashboard: (p) => <Icon {...p}><path d="M3 12a7 7 0 0 1 14 0"/><path d="M10 12l3-3"/><circle cx="10" cy="12" r="0.8" fill="currentColor"/></Icon>,
  Automations: (p) => <Icon {...p}><path d="M4 10h4l1.5-3 2 6 1.5-3h3"/><circle cx="16" cy="10" r="1.2"/></Icon>,
  Human: (p) => <Icon {...p}><circle cx="10" cy="7" r="3"/><path d="M4 17c.8-3 3.2-5 6-5s5.2 2 6 5"/></Icon>,
  Search: (p) => <Icon {...p}><circle cx="9" cy="9" r="5"/><path d="M13 13l4 4"/></Icon>,
  Settings: (p) => <Icon {...p}><circle cx="10" cy="10" r="2.5"/><path d="M10 3v2M10 15v2M3 10h2M15 10h2M5.5 5.5l1.5 1.5M13 13l1.5 1.5M5.5 14.5L7 13M13 7l1.5-1.5"/></Icon>,
  Plus: (p) => <Icon {...p}><path d="M10 4v12M4 10h12"/></Icon>,
  Chevron: (p) => <Icon {...p}><path d="M7 4l6 6-6 6"/></Icon>,
  ChevronDown: (p) => <Icon {...p}><path d="M4 7l6 6 6-6"/></Icon>,
  Send: (p) => <Icon {...p}><path d="M3 10l14-6-5 14-3-6-6-2z"/></Icon>,
  Paperclip: (p) => <Icon {...p}><path d="M14 7l-6 6a3 3 0 1 0 4 4l7-7a5 5 0 0 0-7-7L5 10a7 7 0 1 0 10 10"/></Icon>,
  Mic: (p) => <Icon {...p}><rect x="8" y="3" width="4" height="9" rx="2"/><path d="M5 10a5 5 0 0 0 10 0M10 15v3"/></Icon>,
  Phone: (p) => <Icon {...p}><path d="M4 5c0 7 4 11 11 11l2-3-4-2-2 2-4-4 2-2-2-4-3 2z"/></Icon>,
  Check: (p) => <Icon {...p}><path d="M4 10l4 4 8-8"/></Icon>,
  CheckDouble: (p) => <Icon {...p}><path d="M2 10l4 4 8-8M9 14l1 1 8-8"/></Icon>,
  Clock: (p) => <Icon {...p}><circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/></Icon>,
  Flame: (p) => <Icon {...p}><path d="M10 17c-3 0-5-2-5-5 0-3 3-4 3-7 2 1 5 4 5 7 2-1 2-3 2-3 2 2 2 5 0 7s-3 1-5 1z"/></Icon>,
  Sparkle: (p) => <Icon {...p}><path d="M10 3l1.5 4.5L16 9l-4.5 1.5L10 15l-1.5-4.5L4 9l4.5-1.5z"/></Icon>,
  Pause: (p) => <Icon {...p}><rect x="5" y="4" width="3" height="12" rx="1"/><rect x="12" y="4" width="3" height="12" rx="1"/></Icon>,
  Play: (p) => <Icon {...p}><path d="M6 4l10 6-10 6z"/></Icon>,
  Stop: (p) => <Icon {...p}><rect x="5" y="5" width="10" height="10" rx="1.5"/></Icon>,
  MoreH: (p) => <Icon {...p}><circle cx="5" cy="10" r="1" fill="currentColor"/><circle cx="10" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></Icon>,
  ArrowUp: (p) => <Icon {...p}><path d="M10 16V4M5 9l5-5 5 5"/></Icon>,
  ArrowRight: (p) => <Icon {...p}><path d="M4 10h12M11 5l5 5-5 5"/></Icon>,
  ArrowDown: (p) => <Icon {...p}><path d="M10 4v12M5 11l5 5 5-5"/></Icon>,
  Pin: (p) => <Icon {...p}><path d="M10 2l4 4-2 1-1 5-3-3-5 5 5-5-3-3 5-1 1-2z"/></Icon>,
  MapPin: (p) => <Icon {...p}><path d="M10 17c4-4 6-7 6-10a6 6 0 1 0-12 0c0 3 2 6 6 10z"/><circle cx="10" cy="7" r="2"/></Icon>,
  Filter: (p) => <Icon {...p}><path d="M3 5h14l-5 7v5l-4-2v-3z"/></Icon>,
  Tag: (p) => <Icon {...p}><path d="M3 3h7l7 7-7 7-7-7z"/><circle cx="7" cy="7" r="1" fill="currentColor"/></Icon>,
  Edit: (p) => <Icon {...p}><path d="M4 14l9-9 3 3-9 9-4 1z"/></Icon>,
  File: (p) => <Icon {...p}><path d="M5 2h8l3 3v13H5z"/><path d="M13 2v4h3"/></Icon>,
  Home: (p) => <Icon {...p}><path d="M3 10l7-6 7 6v7a1 1 0 0 1-1 1h-3v-5H7v5H4a1 1 0 0 1-1-1z"/></Icon>,
  Bell: (p) => <Icon {...p}><path d="M5 14V9a5 5 0 0 1 10 0v5l2 2H3z"/><path d="M8 17a2 2 0 0 0 4 0"/></Icon>,
  User: (p) => <Icon {...p}><circle cx="10" cy="7" r="3"/><path d="M4 17c1-3 3.5-4.5 6-4.5s5 1.5 6 4.5"/></Icon>,
  Users: (p) => <Icon {...p}><circle cx="7" cy="7" r="2.5"/><circle cx="14" cy="8" r="2"/><path d="M2 16c.5-2.5 2.5-4 5-4s4.5 1.5 5 4M12 14c.5-1.5 2-2.5 3.5-2.5S18 12 18.5 14"/></Icon>,
  Link: (p) => <Icon {...p}><path d="M8 12l4-4M6 14a3 3 0 0 1 0-4l2-2M12 8l2-2a3 3 0 0 1 4 4l-2 2"/></Icon>,
  Layers: (p) => <Icon {...p}><path d="M10 2l8 4-8 4-8-4z"/><path d="M2 10l8 4 8-4M2 14l8 4 8-4"/></Icon>,
  Bolt: (p) => <Icon {...p}><path d="M11 2L4 11h4l-1 7 7-9h-4z"/></Icon>,
  TrendUp: (p) => <Icon {...p}><path d="M3 15l5-5 3 3 6-6"/><path d="M13 7h4v4"/></Icon>,
  Dot: (p) => <svg width={p?.size ?? 8} height={p?.size ?? 8} viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" fill="currentColor"/></svg>,
  Whats: (p) => <Icon {...p}><path d="M3 17l1.5-4A7 7 0 1 1 7 16.5z"/><path d="M7 8c0 3 2 5 5 5l1.5-1.5-2-1-1 .5c-1-.3-1.7-1-2-2l.5-1-1-2z"/></Icon>,
  Mail: (p) => <Icon {...p}><rect x="3" y="5" width="14" height="10" rx="1.5"/><path d="M3 6l7 5 7-5"/></Icon>,
  Eye: (p) => <Icon {...p}><path d="M2 10s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z"/><circle cx="10" cy="10" r="2.5"/></Icon>,
};

window.I = I;
