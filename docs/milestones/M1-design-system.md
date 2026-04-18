# M1 — Design System & Application Shell

**Status:** 🟡 Em andamento
**Pré-requisito:** M0 completo
**Objetivo:** Construir o design system base + a "casca" do app (sidebar, topbar, navegação, layout autenticado, command palette).

---

## Critério de "pronto"

- [ ] Storybook (ou rota `/playground`) com 20+ componentes
- [ ] Layout autenticado funcional (sidebar + topbar + content area)
- [ ] Navegação entre páginas placeholder (Inbox, Pipeline, Agenda, Empreendimentos, Gestão)
- [x] Command palette ⌘K abre, busca em ações mock
- [ ] Dark mode + light mode funcionam, tokens consistentes
- [ ] Responsivo (mobile collapsa sidebar, navegação por gaveta)
- [ ] Microinterações implementadas (transição de páginas, hover states)
- [ ] Acessibilidade básica (keyboard nav, focus rings, ARIA)

---

## Tarefas

### 1. Setup do design system
- [ ] Storybook 8 em `packages/ui/` _(adiado — `/playground` cobre por ora)_
- [x] Resolver tipografia (Inter + Inter Tight + JetBrains Mono via `next/font`) _(feito em M0 #5)_
- [x] Tema dark/light com next-themes
- [x] Estrutura `packages/ui/src/components/{primitive,domain}/` + `utils/cn.ts` (clsx + tailwind-merge + cva + @radix-ui/react-slot)

### 2. Componentes primitivos
- [x] **Button** — primary, secondary, ghost, danger, icon × sm/md/lg, loading, asChild (Slot)
- [x] **Input** — h-9, startSlot/endSlot, disabled, error (aria-invalid)
- [x] **Textarea** — auto-grow via scrollHeight, `maxRows` opcional
- [x] **Select** (single) — Radix wrapper com trigger estilizado casando o Input, grupos, label, separator, estado de erro; **Combobox** (busca) pendente — construir sobre `Command` existente
- [x] **Checkbox**, **Radio**, **Switch** (Radix wrappers)
- [x] **Badge** — 6 variantes (neutral/brand/success/warning/danger/info) × sm/md + dot
- [x] **Avatar** — sizes sm/md/lg/xl, fallback com iniciais (palette determinística) + `AvatarGroup` com overflow
- [x] **Card** — default, interactive, flat + composition (Header/Title/Description/Body/Footer)
- [x] **Dialog** — Radix wrapper com Overlay blur + Header/Body/Footer + close button; **Sheet**, **Drawer** pendentes
- [x] **Tooltip** — Radix wrapper, delay 300ms, arrow opcional; **DropdownMenu** — Radix wrapper (item, separator, shortcut, sub, checkbox); **Popover** — Radix wrapper com `arrow` opcional; **ContextMenu** pendente
- [x] **Tabs** — segmented + underline (Radix wrapper com context pra variante)
- [x] **Toast** com sonner (via `Toaster` em `apps/web/src/components/shell/toaster.tsx`, tokens do DS)
- [x] **Skeleton** — base + `SkeletonText` (linhas) + `SkeletonAvatar`; card/list-item compõem a partir da base
- [x] **EmptyState** — icon + title + description + action/secondaryAction (em `@blackhaus/ui` shell)
- [x] **Kbd**
- [x] **Separator** — horizontal/vertical + opcional label; **ScrollArea** pendente
- [x] **Spinner** (SVG, sizes sm/md/lg, currentColor); **ProgressBar** pendente

### 3. Componentes complexos
- [x] **CommandPalette** (cmdk) com ações mock — primitivo `Command` em `@blackhaus/ui` + `CommandPalette`/`CommandPaletteControlled` em `apps/web`
- [ ] **DataTable** com TanStack Table — sort, filter, pagination, virtualização
- [ ] **Calendar / DatePicker** — agenda usará depois

### 4. Application Shell
- [x] **AppLayout** (sidebar + topbar + main) — route group `(app)` + `AppShell` client composite
- [x] **Sidebar** colapsável com logo, navegação principal, botão "+ Novo", footer com user
- [x] **Topbar** com org switcher, busca rápida (⌘K stub), notificações, theme toggle, menu user
- [x] **PageHeader** padrão (title, description, actions) — em `@blackhaus/ui`
- [x] **MobileNav** (Sheet via Radix Dialog + Framer Motion, slide lateral)

### 5. Páginas placeholder com layout
- [x] `/inbox` — layout 3-column (lista | thread | painel) com Skeletons
- [x] `/pipeline` — placeholder Kanban (5 colunas, cards mock)
- [x] `/agenda` — placeholder calendário (7×5 grid)
- [x] `/empreendimentos` — grid 3-col de Cards interactive
- [x] `/hitl` — fila vertical com avatar + reason + ação
- [x] `/gestao` — 4 KPI tiles + card de funil com Skeleton

### 6. Microinterações
- [x] Transições de página com Framer Motion (fade + slide sutil, 3px)
- [x] Sidebar collapse animation (width + labels via Framer Motion)
- [x] MobileNav slide + overlay fade (AnimatePresence)
- [ ] Skeleton → conteúdo com fade _(quando dados reais entrarem)_
- [x] Toast in/out via sonner (integrado na CommandPalette — items "Criar" disparam `toast.success`)

### 7. Atalhos de teclado
- [x] `⌘K` / `Ctrl+K` — abre CommandPalette
- [x] `g i` / `g p` / `g a` / `g e` / `g h` / `g g` — navegação
- [x] `?` — dialog de atalhos
- [x] `[` — toggle sidebar collapse

### 8. QA visual
- [ ] Revisão de cada componente em dark e light
- [ ] Revisão de responsividade
- [ ] Lighthouse / axe sem violações críticas
- [ ] Print de cada tela em `docs/design/screenshots/M1/`

---

## Entregável visual

Demo navegável (sem dados reais) onde dá para clicar em tudo e ver a casca do produto. **Aqui já dá para "vender" o produto.**

---

## Notas

- Fugir de ícones genéricos do Lucide soltos. Combinar ícone + texto + densidade.
- Ainda **sem dados reais** — tudo mock. Conexão com Supabase começa em M2.
- Foco obsessivo em polish. Cada estado importa.
