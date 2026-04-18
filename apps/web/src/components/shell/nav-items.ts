import {
  Building2,
  Calendar,
  Columns3,
  LayoutDashboard,
  MessageSquare,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  shortcut?: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/inbox', label: 'Inbox', icon: MessageSquare, shortcut: 'g i' },
  { href: '/pipeline', label: 'Pipeline', icon: Columns3, shortcut: 'g p' },
  { href: '/agenda', label: 'Agenda', icon: Calendar, shortcut: 'g a' },
  { href: '/empreendimentos', label: 'Empreendimentos', icon: Building2, shortcut: 'g e' },
  { href: '/hitl', label: 'HITL', icon: Users },
  { href: '/gestao', label: 'Gestão', icon: LayoutDashboard },
] as const;
