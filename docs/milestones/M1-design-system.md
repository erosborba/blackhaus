# M1 — Design System & Application Shell

**Status:** ⚪ Não iniciado
**Pré-requisito:** M0 completo
**Objetivo:** Construir o design system base + a "casca" do app (sidebar, topbar, navegação, layout autenticado, command palette).

---

## Critério de "pronto"

- [ ] Storybook (ou rota `/playground`) com 20+ componentes
- [ ] Layout autenticado funcional (sidebar + topbar + content area)
- [ ] Navegação entre páginas placeholder (Inbox, Pipeline, Agenda, Empreendimentos, Gestão)
- [ ] Command palette ⌘K abre, busca em ações mock
- [ ] Dark mode + light mode funcionam, tokens consistentes
- [ ] Responsivo (mobile collapsa sidebar, navegação por gaveta)
- [ ] Microinterações implementadas (transição de páginas, hover states)
- [ ] Acessibilidade básica (keyboard nav, focus rings, ARIA)

---

## Tarefas

### 1. Setup do design system
- [ ] Storybook 8 em `packages/ui/`
- [ ] Resolver tipografia (Inter Variable + Inter Tight + JetBrains Mono via `next/font`)
- [ ] Tema dark/light com next-themes
- [ ] Estrutura `packages/ui/src/components/{primitive,domain}/`

### 2. Componentes primitivos
- [ ] **Button** — primary, secondary, ghost, danger, icon, com loading state
- [ ] **Input** — text, search, prefix/suffix, error state
- [ ] **Textarea** — auto-grow
- [ ] **Select / Combobox** — single/multi, busca, command-style
- [ ] **Checkbox**, **Radio**, **Switch**
- [ ] **Badge** — status, tag, count
- [ ] **Avatar** — fallback iniciais, group
- [ ] **Card** — default, interactive, dense
- [ ] **Dialog**, **Sheet**, **Drawer**
- [ ] **Popover**, **Tooltip**, **DropdownMenu**, **ContextMenu**
- [ ] **Tabs** — segmented + underline
- [ ] **Toast** com sonner
- [ ] **Skeleton** — text, avatar, card, list-item
- [ ] **EmptyState** — ilustração + título + texto + CTA
- [ ] **Kbd**
- [ ] **Separator**, **ScrollArea** com scrollbar discreta
- [ ] **Spinner**, **ProgressBar**

### 3. Componentes complexos
- [ ] **CommandPalette** (cmdk) com ações mock
- [ ] **DataTable** com TanStack Table — sort, filter, pagination, virtualização
- [ ] **Calendar / DatePicker** — agenda usará depois

### 4. Application Shell
- [ ] **AppLayout** (sidebar + topbar + main)
- [ ] **Sidebar** colapsável com:
  - logo
  - navegação principal (Inbox, Pipeline, Agenda, Empreendimentos, HITL, Gestão)
  - botão de criar (lead, nota)
  - footer com user
- [ ] **Topbar** com:
  - breadcrumbs / título da página
  - busca rápida
  - notificações
  - command palette trigger (⌘K)
  - troca de organização
- [ ] **PageHeader** padrão (title, description, actions)
- [ ] **MobileNav** (gaveta para mobile)

### 5. Páginas placeholder com layout
- [ ] `/inbox` — placeholder com layout 3-column (lista | thread | painel)
- [ ] `/pipeline` — placeholder Kanban
- [ ] `/agenda` — placeholder calendário
- [ ] `/empreendimentos` — placeholder grid
- [ ] `/hitl` — placeholder fila
- [ ] `/gestao` — placeholder dashboard

### 6. Microinterações
- [ ] Transições de página com Framer Motion (fade + slide sutil)
- [ ] Hover states com timing consistente
- [ ] Skeleton → conteúdo com fade
- [ ] Sidebar collapse animation
- [ ] Toast in/out

### 7. Atalhos de teclado
- [ ] `⌘K` — command palette
- [ ] `g i` — go to inbox
- [ ] `g p` — go to pipeline
- [ ] `g a` — go to agenda
- [ ] `g e` — go to empreendimentos
- [ ] `?` — atalhos visíveis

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
