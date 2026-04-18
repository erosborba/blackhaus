# STATE — Estado atual do projeto

> **Sempre leia este arquivo no início de cada sessão de desenvolvimento.**
> **Sempre atualize este arquivo no final de cada sessão.**

---

## 📍 Onde estamos

**Milestone ativo:** `M1 — Design System & Application Shell`
**Status do milestone:** 🟡 Em andamento (shell navegável + palette + Toast + form primitives + Tabs + Popover + EmptyState + Select single; faltam Combobox, DataTable, Calendar, ProgressBar, ScrollArea, ContextMenu, QA visual)
**Última sessão:** 2026-04-18 (sessão 6)

## ✅ Última tarefa concluída

**M1 — Select (single) primitivo** ✅

- **Dep nova em `@blackhaus/ui`:** `@radix-ui/react-select@^2.1.5`
- **[Select](packages/ui/src/components/primitive/select.tsx)** — thin wrapper do Radix. Reexporta `Root/Group/Value/Portal/Icon`; estiliza `SelectTrigger`, `SelectContent`, `SelectLabel`, `SelectItem`, `SelectSeparator`. Ícone chevron embutido no Trigger via `SelectPrimitive.Icon asChild`
- **SelectTrigger:** casa visualmente com `Input` (h-9, `rounded-md`, `bg-bg-subtle`, border `border-default`, `hover:border-strong`, `focus-visible:ring-2 ring-brand-500`). Prop `error` seta `aria-invalid` + borda danger + ring danger no foco (mesmo pattern do Input). `data-[placeholder]:text-text-tertiary` pinta o placeholder do `SelectValue`. `[&>span]:truncate` corta texto longo
- **SelectContent:** `position="popper"` default, `sideOffset=6`, `w-[var(--radix-select-trigger-width)]` pra casar largura do trigger. ScrollUp/Down buttons com chevrons. Viewport `p-1`. `bg-bg-elevated shadow-elev-3 rounded-md` — mesmo visual do DropdownMenu
- **SelectItem:** indicador check SVG à direita em `text-brand-500`, `data-[highlighted]:bg-bg-hover`, `data-[disabled]:opacity-50`. Padding `pl-2 pr-7` pra reservar espaço do check
- **SelectLabel:** `text-[11px] uppercase tracking-wide text-text-tertiary` — mesmo pattern do DropdownMenuLabel
- **Showcase no `/playground`:** 6 subsections em grid 2-col — default (estágio do lead, placeholder), defaultValue (temperatura), grupos+separator (corretores/IA), item disabled (plano enterprise "em breve"), estado de erro (com mensagem "Campo obrigatório"), disabled
- **Decisão:** ficou só com Select single nesta sessão. Combobox (busca) entra em onda separada e deve ser construído sobre `Command` + `Popover` já existentes em `@blackhaus/ui`
- Validações: `pnpm typecheck` 4/4 ✓, `pnpm lint` ✓ (1 warning pré-existente), `pnpm format:check` ✓, `pnpm build` ✓ — rotas do shell passaram de **155 kB → 161 kB first-load** (+6 kB pelo Radix Select), `/playground` **177 kB → 184 kB** (+7 kB pela nova section)

## ✅ Tarefa concluída na sessão anterior

**M1 — Bloco "form + feedback": Toast, Textarea, Checkbox, Radio, Switch, Tabs, Popover, EmptyState** ✅

- **Deps novas:**
  - `apps/web`: `sonner@^1.7.0`
  - `packages/ui`: `@radix-ui/react-checkbox@^1.1.3`, `@radix-ui/react-radio-group@^1.2.2`, `@radix-ui/react-switch@^1.1.2`, `@radix-ui/react-tabs@^1.1.2`, `@radix-ui/react-popover@^1.1.5`
- **Toast ([apps/web/src/components/shell/toaster.tsx](apps/web/src/components/shell/toaster.tsx)):** wrapper do `sonner` que lê `resolvedTheme` de `next-themes` e aplica tokens do DS via `toastOptions.classNames` (bg-bg-elevated, border-border-subtle, shadow-elev-3, ícones por variante em `success/danger/warning/info`). Montado no `AppShell` após `ShortcutsDialog` e também no `ComponentsShowcase` (playground está fora do `ShellProvider`). **CommandPalette** agora dispara `toast.success(\`${label} criado\`, { description: 'Ação mock — integração real vem em M3+' })` nos items "Novo lead/nota/visita" (substitui o `console.log`). Decisão: sonner fica em `apps/web`, não no `@blackhaus/ui` — menos superfície no DS até ter segundo consumer
- **[Textarea](packages/ui/src/components/primitive/textarea.tsx):** `'use client'` (usa `useRef`/`useEffect` pra auto-grow). Mesmo baseField visual do Input, `px-3 py-2`, `resize-y` padrão. Props `autoGrow` + `maxRows` opcionais — quando ativas, seta `resize-none overflow-hidden` e ajusta `style.height` via `scrollHeight` no onChange + effect dependendo de `props.value`. Clamp por `maxRows * lineHeight + 16px padding`. Mantém `ref` forwardado via `setRefs` (combina ref interna com ref externa)
- **[Checkbox](packages/ui/src/components/primitive/checkbox.tsx):** wrapper do `@radix-ui/react-checkbox`. 4×4 com `rounded-[4px]`, borda `border-strong`, `data-[state=checked]`/`data-[state=indeterminate]` pintando com `bg-brand-500`. Ícone SVG inline (check ou traço indeterminate), escolha baseada em `props.checked === 'indeterminate'`
- **[RadioGroup + RadioGroupItem](packages/ui/src/components/primitive/radio.tsx):** wrapper do `@radix-ui/react-radio-group`. `Root` é `flex flex-col gap-2` por default (override via `className`). `Item` é círculo 4×4 com borda, `Indicator` vira bolinha `h-2 w-2 bg-brand-500`. Padrão firmado: `RadioGroupItem` sem label próprio — label vem do consumidor via `<label>` externo (combinação com texto fica aberta)
- **[Switch](packages/ui/src/components/primitive/switch.tsx):** wrapper do `@radix-ui/react-switch`. `h-5 w-9` rounded-full, thumb `h-4 w-4` translada de `translate-x-0.5` para `translate-x-[18px]` quando checked. Trilho `bg-bg-active` → `bg-brand-500`
- **[Tabs](packages/ui/src/components/primitive/tabs.tsx):** wrapper do `@radix-ui/react-tabs` com **variant** via context interno (`TabsVariantContext`). Duas variantes: `underline` (default, border-b no List, trigger com `border-b-2 border-transparent` → `border-brand-500` quando active, altura 9, `-mb-px` pra encostar na linha do List) e `segmented` (List com `rounded-md border bg-bg-subtle p-1`, trigger com `rounded-sm h-7 px-3`, active vira `bg-bg-elevated text-text-primary shadow-elev-1`). `TabsContent` tem `focus-visible:ring-2` pra navegação por teclado
- **[Popover](packages/ui/src/components/primitive/popover.tsx):** wrapper do `@radix-ui/react-popover`. Reexporta `Root/Trigger/Anchor/Portal/Close`. `PopoverContent` default: `w-64 rounded-md bg-bg-elevated shadow-elev-3 p-3`, `sideOffset=6`, `align="center"`. Prop `arrow` opcional renderiza `PopoverPrimitive.Arrow` com `fill-bg-elevated`. Irmão do DropdownMenu — DropdownMenu é menu semântico, Popover é content genérico anchored
- **[EmptyState](packages/ui/src/components/shell/empty-state.tsx):** componente de shell no `@blackhaus/ui` (não-Radix). `Omit<HTMLAttributes, 'title'>` igual ao PageHeader. Props: `icon` (circle wrapper 10×10 `bg-bg-elevated text-text-tertiary`), `title` (font-display sm/semibold), `description` (text-sm secondary, max-w-sm), `action` + `secondaryAction`. Container `border-dashed border-subtle bg-bg-subtle/40 px-6 py-12`
- **Showcase do `/playground`:** 7 seções novas (Toast com 5 variantes incluindo action/Undo; Textarea: default/disabled/error/autoGrow+maxRows=8; Checkbox: checked/indeterminate/disabled; RadioGroup: plan free/pro/team; Switch: on/disabled; Tabs: underline com 3 abas do painel de lead + segmented com dia/semana/mês; Popover: filtro de temperatura com Checkboxes dentro; EmptyState: lead vazio com CTA "Importar CSV" + "Ver demo"). `Toaster` adicionado no topo do showcase (playground está fora do `ShellProvider`)
- **Gotcha TS:** `EmptyState` precisou de `Omit<HTMLAttributes<HTMLDivElement>, 'title'>` porque `title: ReactNode` colide com `HTMLElement.title: string | undefined` (mesmo pattern já aplicado em `PageHeader`)
- **Build cache gotcha:** primeira tentativa de `pnpm build` falhou com `PageNotFoundError: Cannot find module for page: /playground` — cache velho do `.next` (documentado em `docs/prompts/next-session.md`). Fix: `rm -rf apps/web/.next` → rebuild ✓
- Validações: `pnpm typecheck` 4/4 ✓, `pnpm lint` ✓ (1 warning pré-existente), `pnpm format:check` ✓, `pnpm build` ✓ — rotas do shell passaram de **149 kB → 155 kB first-load** (+6 kB pelo sonner + Radix checkbox/radio/switch/tabs/popover + Textarea/EmptyState), `/playground` **159 kB → 177 kB** (+18 kB pelas 7 novas seções)

## ✅ Tarefa concluída na sessão anterior

**M1 — CommandPalette real com `cmdk`** ✅

- **Dep nova em `@blackhaus/ui`:** `cmdk@^1.1.1`
- **Primitivo [Command](packages/ui/src/components/primitive/command.tsx)** em `@blackhaus/ui`: thin wrapper do `cmdk` seguindo o padrão Radix (forwardRef, `cn()`, sem esconder API). Exporta `Command`, `CommandInput` (com ícone de lupa SVG embutido + border bottom), `CommandList` (max-h 420px, overflow-y-auto), `CommandEmpty`, `CommandGroup` (com estilização do `[cmdk-group-heading]` via child selector), `CommandItem` (`data-[selected=true]:bg-bg-hover`), `CommandSeparator`, `CommandShortcut` (span `ml-auto` pra alinhar `Kbd` à direita). Tipos exportados (`CommandProps`, `CommandItemProps`, etc.)
- **Componente de produto [CommandPalette](apps/web/src/components/shell/command-palette.tsx)** em `apps/web`: dois exports — `CommandPalette` (consome `useShell()` direto, usado no `AppShell`) e `CommandPaletteControlled` (recebe `open`/`onOpenChange` + callbacks opcionais, usado no `/playground` onde não há `ShellProvider`). Ambos delegam pro mesmo `CommandPaletteContent` interno, evitando condicional de hook
- **Grupos implementados:**
  - **Navegação** (6 items de `NAV_ITEMS`): onSelect → `router.push(href)` + fecha. `Kbd` à direita dos items com shortcut (`g i`, `g p`, etc.)
  - **Criar** (mocks): Novo lead, Nova nota, Nova visita — `console.log` por ora (Toast entra quando sonner for adicionado)
  - **Ajustes:** Alternar tema (via `useTheme` de `next-themes`), Recolher/expandir sidebar (label dinâmico), Mostrar atalhos (abre `ShortcutsDialog`)
  - **Buscar** (placeholders disabled): "Buscar em leads…", "Buscar em empreendimentos…" com badge "Em breve"
- **Reset do input ao fechar:** `useEffect` zera `inputValue` quando `open` vira false (filtragem recomeça limpa na próxima abertura)
- **Fonte única de atalhos:** `useKeyboardNav` continua único registrante de shortcuts globais. A palette só **exibe** os atalhos (readonly)
- **Stub removido:** `command-palette-stub.tsx` deletado. `AppShell` agora importa `CommandPalette`
- **Showcase no `/playground`:** seção "CommandPalette" com botão "Abrir palette" controlado por `useState` local + `CommandPaletteControlled`
- **Ícones:** `lucide-react` em todos os items (`Plus`, `FileText`, `CalendarPlus`, `SunMoon`, `PanelLeft`, `Keyboard`, `Search`) + ícones da nav herdados de `NAV_ITEMS`
- **Decisão UX:** width `max-w-xl` (576px, mantido do stub), altura `max-h-[420px]` no `CommandList` (menor que o stub pra não estourar viewport)
- **A11y:** `DialogTitle`/`DialogDescription` `sr-only` pra satisfazer Radix; `cmdk` já dá ARIA correto (setas, Enter, Esc built-in)
- Validações: `pnpm typecheck` 4/4 ✓, `pnpm lint` ✓ (1 warning pré-existente), `pnpm format:check` ✓, `pnpm build` ✓ — rotas do shell passaram de 144 kB → **149 kB first-load** (+5 kB pelo cmdk), `/playground` 151 kB → **159 kB**

## ✅ Tarefa concluída na sessão anterior

**M1 — Application Shell + páginas placeholder + atalhos de teclado** ✅

- **Deps novas em `apps/web`:** `lucide-react@^1.8.0` (icon library), `framer-motion@^12.38.0` (microinterações), `@radix-ui/react-dialog@^1.1.6` (para o `Sheet` que compõe MobileNav com `asChild forceMount`). Decisão: ícones ficam no app, não no DS — mantém `@blackhaus/ui` agnóstico
- **[PageHeader](packages/ui/src/components/shell/page-header.tsx)** em `@blackhaus/ui` (título/descrição/actions). Primeira pasta `components/shell/` no DS. Gotcha: `Omit<HTMLAttributes, 'title'>` para não colidir com `HTMLElement.title`
- **Shell components em `apps/web/src/components/shell/`** (não no DS, porque dependem de `lucide-react`, `next/link`, `usePathname`, `framer-motion`): `Sidebar`, `SidebarContent`, `Topbar`, `MobileNav`, `Sheet`, `Logo`, `NavLink`, `ThemeToggleIcon`, `CommandPaletteStub`, `ShortcutsDialog`, `PageTransition`, `AppShell`
- **`ShellContext`** controla `collapsed` (persistido em localStorage via chave `blackhaus.sidebar.collapsed`), `mobileOpen`, `commandPaletteOpen`, `shortcutsOpen`
- **Sidebar desktop:** `motion.aside` animando `width` entre 240 (expandido) e 56 (colapsado), transition 220ms com easing custom. Items da nav com ícone `lucide` + indicador lateral brand-500 para active. Quando collapsed, cada NavLink vira `Tooltip` com label à direita. Footer: avatar+nome+org, botão Settings, toggle collapse, "powered by Blackhaus" em micro
- **Topbar:** `h-14`, `bg-bg-base/80 backdrop-blur`, org switcher à esquerda, busca central (readonly Input com startSlot Search + endSlot Kbd ⌘K, clique abre CommandPalette), notificações com badge, theme toggle (Sun/Moon), avatar user com dropdown
- **MobileNav:** `Sheet` custom baseado em `@radix-ui/react-dialog` direto (precisa `asChild forceMount` no Content para compor com `motion.div`). Entrada: slide from left (`x: -100% → 0`), overlay fade. Trigger: botão hamburger no topbar visível em `md:hidden`
- **Atalhos de teclado** via hook [useKeyboardNav](apps/web/src/hooks/use-keyboard-nav.ts): `⌘K`/`Ctrl+K` abre palette, `[` toggle sidebar, `?` abre shortcuts dialog, `g` + letra (i/p/a/e/h/g) navega. Ignora contextos de typing (`INPUT`/`TEXTAREA`/`contentEditable`)
- **CommandPaletteStub:** Dialog com Input autofocus + texto "Busca completa em breve". Atalhos de nav como hint. `cmdk` real fica pra sessão dedicada
- **ShortcutsDialog:** lista agrupada por seção (Navegação, Geral) usando `Kbd` do DS
- **PageTransition:** `AnimatePresence mode="wait"` chaveado pelo `pathname`, fade + 3px slide, 180ms
- **Route group `(app)`** com `layout.tsx` montando `AppShell`. Fora do grupo ficam `/` (redirect para `/inbox`) e `/playground` (QA). Sem auth real — M2
- **Páginas placeholder:** `/inbox` (3-column: lista conversas | thread | painel lead, tudo mock+Skeleton), `/pipeline` (5 colunas Kanban horizontais com cards), `/agenda` (grid 7×5 com dias numerados + skeletons esparsos), `/empreendimentos` (grid 3-col de Cards interactive), `/hitl` (fila de 5 items com Avatar + reason + botão Revisar), `/gestao` (4 KPI tiles + funil Skeleton)
- **Rota raiz** (`apps/web/src/app/page.tsx`): `redirect('/inbox')`. Landing de marketing não é escopo de M1
- Validações: `pnpm typecheck` 4/4 ✓, `pnpm lint` ✓ (1 warning pré-existente), `pnpm format:check` ✓ após `pnpm format`, `pnpm build` ✓ — **todas as rotas do shell em 2.71 kB / 144 kB first-load**, `/playground` 5.16 kB / 151 kB, `/` 123 B / 102 kB

## ✅ Tarefa concluída na sessão anterior

**M1 — Segunda onda de primitivos + Radix-backed (Tooltip/DropdownMenu/Dialog)** ✅

- [Badge](packages/ui/src/components/primitive/badge.tsx): cva com 6 variantes (`neutral`/`brand`/`success`/`warning`/`danger`/`info`) × `sm`/`md`, prop `dot` renderiza bolinha colorida prefixada. Variantes pintam com `bg-{token}/15` + `text-{token}` + `border-{token}/25` (opacity fracions em cima de cores sólidas do `@theme`)
- [Avatar](packages/ui/src/components/primitive/avatar.tsx): `'use client'` (precisa de `useState` pro fallback de imagem). Sizes `sm`(24)/`md`(32)/`lg`(40)/`xl`(56), fallback com iniciais via `initialsFor()` + palette determinística de 7 matizes via `hashString(name) % palette.length` (usando `bg-brand/info/success/warning/danger/ai-active/human-active`). `AvatarGroup` usa `-space-x-2` + `ring-2 ring-bg-base` nos filhos + badge `+N` quando `max` excedido
- [Separator](packages/ui/src/components/primitive/separator.tsx): horizontal/vertical, `bg-border-subtle`, opcional `label` central flanqueada por duas linhas `flex-1`
- [Kbd](packages/ui/src/components/primitive/kbd.tsx): `<kbd>` mono, `min-w-5 h-5`, `bg-bg-elevated` + `shadow-elev-1` + `border-border-default`
- [Skeleton](packages/ui/src/components/primitive/skeleton.tsx): base `animate-pulse rounded-md bg-bg-hover` + helpers `SkeletonText(lines, lastLineWidth)` e `SkeletonAvatar(size)`
- [Tooltip](packages/ui/src/components/primitive/tooltip.tsx): wrapper fino do `@radix-ui/react-tooltip`. Reexporta `TooltipProvider`/`Root`/`Trigger`/`Portal` e estiliza `TooltipContent` (`bg-bg-elevated shadow-elev-2 text-xs` + arrow opcional). Helper `TooltipWithProvider` para casos de 1-off. `TooltipProvider delayDuration={300}` é posto no `ComponentsShowcase`
- [DropdownMenu](packages/ui/src/components/primitive/dropdown-menu.tsx): wrapper do `@radix-ui/react-dropdown-menu`. Exporta todas as partes (Root/Trigger/Content/Item/CheckboxItem/RadioItem/SubTrigger/SubContent/Label/Separator/Shortcut). Item pinta com `data-[highlighted]:bg-bg-hover` + `data-[disabled]:opacity-50`. `DropdownMenuShortcut` é um `<span>` que alinha à direita com `ml-auto` e combina com `Kbd`
- [Dialog](packages/ui/src/components/primitive/dialog.tsx): wrapper do `@radix-ui/react-dialog`. Overlay com `bg-black/60 backdrop-blur-sm`, painel `bg-bg-elevated shadow-elev-3` centralizado via `-translate-x-1/2 -translate-y-1/2`, `max-h-[85vh]` com scroll interno, close button canto superior direito (prop `showCloseButton`). Composition: `DialogHeader`/`DialogTitle`/`DialogDescription`/`DialogBody`/`DialogFooter`
- [packages/ui/package.json](packages/ui/package.json): adicionadas deps `@radix-ui/react-tooltip@^1.1.8`, `@radix-ui/react-dropdown-menu@^2.1.6`, `@radix-ui/react-dialog@^1.1.6`. Nenhum Popover/Select/etc. — só entram quando o componente concreto exigir
- [ComponentsShowcase](apps/web/src/app/playground/components-showcase.tsx) reorganizado com helper `Section` e expandido para 11 seções: Button, Input, Badge, Avatar, Separator, Kbd, Skeleton, Tooltip, DropdownMenu, Dialog, Card, Spinner. Todo o showcase é envelopado em `<TooltipProvider delayDuration={300}>`
- Validações: `pnpm typecheck` 4/4 ✓, `pnpm lint` ✓ (1 warning pré-existente), `pnpm format:check` ✓, `pnpm build` ✓ (`/playground` static, 48.1 kB / 150 kB first-load — crescimento vs sessão anterior é Radix + showcase)

- [packages/ui/src/utils/cn.ts](packages/ui/src/utils/cn.ts): helper `cn()` = `twMerge(clsx(...))`. Deps adicionadas em `@blackhaus/ui`: `clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-slot` (runtime); `react` + `@types/react` (dev)
- Estrutura `packages/ui/src/components/{primitive,domain}/` criada (domain ainda vazia com `.gitkeep`)
- [Spinner](packages/ui/src/components/primitive/spinner.tsx): SVG inline, `animate-spin`, sizes sm/md/lg (14/16/18px), `role="status"`, cor via `currentColor`
- [Button](packages/ui/src/components/primitive/button.tsx): cva com 5 variantes (primary/secondary/ghost/danger/icon) × 3 sizes + compoundVariants para ícone quadrado. Props: `asChild` (via Radix Slot), `loading` (renderiza Spinner, seta `aria-busy`/`aria-disabled`), `leftSlot`/`rightSlot`. Foco: `focus-visible:ring-2 ring-brand-500 ring-offset-bg-base`. Quando `asChild`, passa só `children` pro Slot (Slot exige child único)
- [Input](packages/ui/src/components/primitive/input.tsx): h-9, `rounded-md`, `bg-bg-subtle`. Modo sem affix: `<input>` direto. Com affix: wrapper div com `data-error`/`data-disabled` + `focus-within:` para pintar a borda inteira. Erro via `aria-invalid` (prop `error` mapeia para isso)
- [Card](packages/ui/src/components/primitive/card.tsx): composição `Card` + `CardHeader` + `CardTitle` + `CardDescription` + `CardBody` + `CardFooter`. Variantes: default / interactive (hover translate-y-px + shadow-elev-2) / flat. Padding none/sm/md/lg
- [apps/web/src/app/providers.tsx](apps/web/src/app/providers.tsx): `<ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>` envolvendo `{children}` no layout
- [ThemeToggle](apps/web/src/app/playground/theme-toggle.tsx): client component com `mounted` guard + `suppressHydrationWarning` para evitar flicker. Label "Tema: dark" / "Tema: light"
- [ComponentsShowcase](apps/web/src/app/playground/components-showcase.tsx): showcase adicionado ao topo da `/playground` cobrindo Button (todas variantes/sizes/estados + asChild), Input (valor controlado, disabled, error, start/endSlot), Card (3 variantes em grid), Spinner (3 sizes + em cor brand via `text-brand-500`)
- Validações: `pnpm typecheck` 4/4 ✓, `pnpm lint` ✓, `pnpm format:check` ✓, `pnpm build` ✓ (`/playground` static, 13.9 kB / 116 kB first-load)

- [.github/workflows/ci.yml](.github/workflows/ci.yml): job `ci` em `ubuntu-latest` rodando `format:check` → `lint` → `typecheck` → `build`. Node via `.nvmrc` (20), pnpm 9.15.9 via `pnpm/action-setup@v4`, cache de store via `actions/setup-node@v4` (`cache: pnpm`). Triggers: push em `main/master` + PRs. `concurrency` com `cancel-in-progress` para evitar runs paralelas desnecessárias
- [.env.example](.env.example) já existia e cobre: Supabase, Anthropic, OpenAI, Inngest, Evolution, Sentry, PostHog, Langfuse, Axiom, app, AI service (R2 opcional comentado)
- [packages/shared/src/env.ts](packages/shared/src/env.ts): `clientEnvSchema` e `serverEnvSchema` Zod com `parseClientEnv`/`parseServerEnv` e `EnvValidationError` formatando issues por caminho. `zod ^4.3.6` adicionado como dep direta de `@blackhaus/shared`. Schema exportado mas ainda não consumido — integração real em M2 (quando o web app começar a ler secrets)
- [.prettierignore](.prettierignore) ampliado: exclui `Blackhaus-handoff/`, `packages/db/src/types.ts` (gerado pelo `supabase gen types`) e `**/*.md` (docs com formatação manual). Decisão consciente para evitar atrito com arquivos autogerados e documentação escrita à mão
- Validado localmente: `pnpm format:check` ✓, `pnpm lint` ✓ (1 warning pré-existente em `apps/web/eslint.config.mjs`, não bloqueante), `pnpm typecheck` 4/4 ✓, `pnpm build` ✓ (`/` e `/playground` gerados como estáticos, first load JS ~102 kB)

## ⏭️ Próxima tarefa

**M1 — Primitivos restantes e componentes complexos.**

Candidatos pendentes (ordem sugerida):
1. **Combobox** (sobre `Command` + `Popover`) — busca, clear, loading, eventualmente multi-select. 2ª onda do Select
2. **ProgressBar + ScrollArea + ContextMenu** — trio de primitivos Radix "small wins"
3. **DataTable** com TanStack Table — sort, filter, pagination, virtualização. Base pra listas densas de lead/empreendimento
4. **Calendar / DatePicker** — substitui o placeholder `/agenda` por algo funcional
5. **Smoke visual pendente (ainda):** subir `pnpm dev` e validar shell em dark+light, mobile drawer, atalhos, palette filtrando, **toasts aparecendo no canto com os tokens certos**, Tabs variant underline vs segmented, Popover arrow, EmptyState
6. **Follow-up técnico:** `apps/web/tsconfig.tsbuildinfo` está tracked (deveria estar no gitignore). Low priority

Ver checklist em [docs/milestones/M1-design-system.md](docs/milestones/M1-design-system.md).

## 🚧 Bloqueios atuais

Nenhum bloqueio. Decisões resolvidas em 2026-04-18.

## ✅ Decisões fechadas (2026-04-18)

| # | Decisão | Resolução |
|---|---------|-----------|
| 1 | Nome do produto | **Blackhaus** (definitivo). Org do cliente em destaque na UI; Blackhaus sempre presente como assinatura/branding |
| 2 | WhatsApp para produção | **Evolution API** (não Cloud API oficial) |
| 3 | Multi-tenant | **Sim, desde dia 1** (RLS por organization_id) |
| 4 | LangGraph Python vs TS | **Python** — maturidade do ecossistema IA + parsing de PDFs |
| 5 | Idioma da UI | **PT-BR only** no início (sem i18n) |
| 6 | Embeddings | **OpenAI text-embedding-3-small** (1536 dim) — barato e ótima qualidade em PT |
| 7 | Hospedagem | **Vercel** (web) + **Railway** (AI service Python, WhatsApp gateway) |

## 🧭 Decisões ainda em aberto

| # | Decisão | Impacto | Quando decidir |
|---|---------|---------|----------------|
| A | Mobile: PWA, app nativo, ou web only no início | Médio | Pós-M3 |
| B | Soft delete em lead/conversation/property | Médio | M2 |

## 📊 Progresso geral

```
M0  Fundações & Planejamento      🟢 ██████████ 100%
M1  Design System & Shell         🟡 █████████░ 88%
M2  Auth, Org, Multi-tenant       ⚪ ░░░░░░░░░░ 0%
M3  Inbox conversacional (core)   ⚪ ░░░░░░░░░░ 0%
M4  IA atendente + RAG empreend.  ⚪ ░░░░░░░░░░ 0%
M5  Pipeline + Lead profile       ⚪ ░░░░░░░░░░ 0%
M6  Agenda interna + visitas      ⚪ ░░░░░░░░░░ 0%
M7  HITL + Automações + Follow-up ⚪ ░░░░░░░░░░ 0%
M8  Painel do gestor + Analytics  ⚪ ░░░░░░░░░░ 0%
```

## 📝 Notas da sessão atual

- Stack final fechado: Next.js 15 + Supabase + LangGraph Python + Evolution API + Inngest + OpenAI embeddings
- Modelos IA: Claude Sonnet 4.6 (atendimento) + Haiku 4.5 (classificação)
- Embeddings: OpenAI `text-embedding-3-small` (1536 dim)
- Hospedagem: Vercel (web) + Railway (Python AI service + WhatsApp gateway)
- Branding: nome do produto é Blackhaus (definitivo); UI deve dar foco à org do cliente sem esconder Blackhaus
- Foco em qualidade visual Apple-like — design system próprio é prioridade alta
- Versões fixadas no monorepo: pnpm 9.15.9, Turborepo 2.9, Next 15.5.15, React 19.0, TS 5.9, ESLint 9, Tailwind 4, Node 20 (via `.nvmrc`)
- Tailwind v4 zero-config: `@import "tailwindcss"` em `globals.css` + `@tailwindcss/postcss` no `postcss.config.mjs`. Sem `tailwind.config.ts` (tokens entram em M0 #5)
- ESLint dos apps usa `FlatCompat` + `eslint-config-next` (next ainda exporta config legado)
- **Supabase em modo linked (remoto), não local.** Fluxo: editar migration → `supabase db push` → `supabase gen types typescript --linked`. Sem `supabase start`/Docker nesta máquina. Se precisarmos isolar schema em branches, avaliar [Supabase Branching](https://supabase.com/docs/guides/deployment/branching) em vez de local
- Types gerados via `--linked` precisam de `2>/dev/null` no redirect — o CLI imprime `Initialising login role...` no stderr, que contamina o arquivo se redirecionado com `2>&1`
- `npx supabase db query --linked < arquivo.sql` é como aplicamos seed/scripts ad-hoc no remoto (não existe `db execute`)
- Seed omite `auth.users` de propósito — criar usuários reais via signup em M2. `organization_member` fica vazio até lá
- **Design tokens são Tailwind v4 zero-config:** `@import "tailwindcss"` + bloco `@theme` em `globals.css`. Sem `tailwind.config.ts`. Cores do `@theme` apontam para CSS vars (`var(--bg-base)`) para habilitar troca dark/light em runtime via `data-theme`
- **Light mode via `[data-theme="light"]`** (classe manual, não `prefers-color-scheme`) — decisão consciente para suportar toggle programático em M1. Aproximação nesta etapa; refinamento fino em M1
- **Tokens em TS (`packages/ui/src/tokens/`)** são espelho dos CSS vars. Consumo programático (Framer Motion, JS cálculos) usa o objeto TS; CSS/Tailwind usa as custom properties
- **CI usa Node via `.nvmrc`** (20) e pnpm via `pnpm/action-setup@v4` fixado em 9.15.9 — casa com `packageManager` do root `package.json`. Mudança de versão exige atualizar os dois locais
- **Prettier não formata markdown** por decisão (docs preservam formatação manual) e não formata `packages/db/src/types.ts` (autogerado pelo Supabase CLI). Se quisermos normalizar docs no futuro, aceitar que `supabase gen types --linked` vai reintroduzir o mismatch no types.ts em cada regeneração
- **Zod 4.x** foi instalado (latest). API usada (`safeParse`, `ZodIssue`, `z.infer`) é estável vs 3.x; se algum consumidor futuro depender de `zod@3`, revalidar
- **Padrão cva + Slot** firmado em M1: variantes via `class-variance-authority`, `asChild` via `@radix-ui/react-slot`. Gotcha: Slot exige **1 child único** — no Button, quando `asChild=true`, passar só `children` (sem Spinner/slots) pra não disparar `React.Children.only` no prerender
- **Toggle de tema** usa padrão `mounted` + `suppressHydrationWarning` para evitar flicker SSR → client (next-themes renderiza o atributo só depois do hydrate)
- **Radix wrappers = thin wrappers.** Tooltip/DropdownMenu/Dialog apenas estilizam e reexportam a API do Radix. Trigger é sempre `asChild` pra compor com o elemento do consumidor. Não esconder a API — se o consumidor precisar passar `side`, `align`, `onOpenChange`, etc., funciona direto
- **Avatar precisa de `'use client'`** porque o fallback de imagem usa `useState` pra tratar `onError`. Os outros primitivos novos (Badge, Separator, Kbd, Skeleton) são puros server-compatible
- **Cores de variant com opacity fraction** (`bg-success/15`, `text-success`, `border-success/25`) são o padrão pra "tinted badge": fundo translúcido, texto/borda sólidos. Funciona em dark e light porque os tokens resolvem via CSS var e a opacity é aplicada sobre a cor final
- **Tokens signal não têm família `*-500`** — são cores diretas (`--success`, `--warning`, `--danger`, `--info`). Usar `bg-success`/`text-success` (sem sufixo). Brand sim tem escala (400/500/600)
- **Shell fica no app, não no DS.** `@blackhaus/ui` hospeda `PageHeader` (agnóstico) mas Sidebar/Topbar/MobileNav vivem em `apps/web/src/components/shell/` porque dependem de `next/link`, `usePathname`, `lucide-react`, `framer-motion`. Se no futuro um segundo app (mobile, admin) precisar do shell, aí promove para package
- **Sheet próprio** baseado em `@radix-ui/react-dialog` direto (não no wrapper exportado pelo DS) porque precisa de `Content asChild forceMount` para compor com `motion.div`. Por isso `apps/web` tem `@radix-ui/react-dialog` como dep direta apesar do `@blackhaus/ui` também usar. Versão casada (`^1.1.6`)
- **Atalhos de teclado** consomem `window.addEventListener('keydown', ...)` global no `AppShell` via hook. Filtram elementos de typing (INPUT/TEXTAREA/contentEditable) e ignoram com modifiers exceto para `⌘K`. Dupla-tecla `g <letra>` usa janela de 1s via `useRef`
- **localStorage para sidebar collapsed:** key `blackhaus.sidebar.collapsed` (`'0'` / `'1'`). Leitura em `useEffect` (não no initialState) para evitar hydration mismatch
- **CommandPalette tem dois exports** para evitar violação das regras de hooks: `CommandPalette` consome `useShell()` (usado dentro do `AppShell`) e `CommandPaletteControlled` recebe props (usado no `/playground`, onde não existe `ShellProvider`). Ambos delegam pro mesmo `CommandPaletteContent`. Padrão replicável se precisarmos de mais componentes que opcionalmente consomem contexto do shell
- **`cmdk` group heading** estiliza via child selector `[&_[cmdk-group-heading]]:...` no `CommandGroup` — `cmdk` renderiza a heading como elemento filho automático, diferente do padrão Radix de componentes nomeados
- **Toast (sonner) fica em `apps/web`, não no `@blackhaus/ui`** — decisão consciente pra não aumentar superfície do DS até existir segundo consumer. O `Toaster` wrapper lê `resolvedTheme` de `next-themes` e casa cores via `toastOptions.classNames` (sonner permite estilização granular por part sem `unstyled`). Quem renderiza tem que lembrar de montar o `<Toaster />` — hoje em `AppShell` e `ComponentsShowcase` (playground)
- **Tabs variant via Context interno** (`TabsVariantContext`) — alternativa ao padrão cva pra este caso específico: `TabsList`/`TabsTrigger` precisam saber a variante pra aplicar estilos completamente diferentes (border-b vs bg-container). Prop fica no `Tabs` root, filhos consomem via hook. Evita passar prop em cascata
- **Textarea auto-grow** mantém ref interna combinada com ref externa via `setRefs` (callback ref que propaga pra ambas). `useEffect` depende de `props.value` pra recalcular altura quando controlado externamente; `onChange` recalcula quando uncontrolled. Clamp por `maxRows * lineHeight + 16px` (16 = py-2 somado)

## 🔗 Atalhos úteis

- [Roadmap completo](ROADMAP.md)
- [Milestone atual](docs/milestones/M0-foundations.md)
- [Arquitetura](docs/architecture/stack.md)
- [Design System](docs/design/design-system.md)
- [Schema do banco](docs/database/schema.md)

---

## Como atualizar este arquivo

Ao final de cada sessão, atualize:
1. **Última tarefa concluída** — o que efetivamente ficou pronto
2. **Próxima tarefa** — o próximo passo concreto
3. **Bloqueios atuais** — o que está travando
4. **Progresso geral** — barras de progresso por milestone
5. **Notas da sessão** — contexto importante que não está em outros docs
