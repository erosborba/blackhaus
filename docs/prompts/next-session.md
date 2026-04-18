# Prompt para próxima sessão (janela de contexto nova)

> Copie tudo abaixo da linha `═══` e cole na nova sessão do Claude Code (ou outro agente).

═══════════════════════════════════════════════════════════════════════════════

Você está retomando o desenvolvimento do **Blackhaus** — um CRM imobiliário AI-first para imóveis novos e lançamentos.

## Contexto rápido

O projeto está em [c:/Users/Eros/Documents/blackhaus](c:/Users/Eros/Documents/blackhaus/). **M0 está fechado** (tag `m0-complete`, `main` no origin).

**M1 — Design System & Application Shell** está 🟡 **~30%** pronto:

- **Infra do DS:** `packages/ui/src/utils/cn.ts`, estrutura `components/{primitive,domain}/`, padrão cva + Slot + `forwardRef` firmado
- **Primitivos sem Radix:** `Spinner`, `Button` (5 variantes × 3 sizes, `asChild`, loading), `Input` (startSlot/endSlot, error), `Card` (composition + 3 variantes), `Badge` (6 variantes × sm/md + `dot`), `Avatar` + `AvatarGroup` (sizes sm/md/lg/xl, fallback com iniciais + palette determinística), `Separator` (h/v + label), `Kbd`, `Skeleton` + `SkeletonText` + `SkeletonAvatar`
- **Primitivos Radix-backed (thin wrappers):** `Tooltip` (delay 300ms, arrow opcional), `DropdownMenu` (item, separator, shortcut, sub, checkbox, radio), `Dialog` (overlay com blur + Header/Body/Footer + close button)
- **Tema dark/light** com `next-themes` (`data-theme`, default dark) + `ThemeToggle` no `/playground`
- `/playground` tem seção **Componentes** com 11 subsections agrupadas logicamente, envelopada em `<TooltipProvider delayDuration={300}>`
- Validações todas verdes: `pnpm typecheck` 4/4, `pnpm lint`, `pnpm format:check`, `pnpm build` (/playground 48.1 kB / 150 kB first-load)

## Antes de fazer qualquer coisa

Leia, **nesta ordem**:

1. [STATE.md](STATE.md) — status atual, decisões fechadas, última tarefa concluída
2. [CLAUDE.md](CLAUDE.md) — instruções de como trabalhar neste projeto
3. [docs/milestones/M1-design-system.md](docs/milestones/M1-design-system.md) — milestone ativo, checklist (já com itens marcados)
4. [docs/design/design-system.md](docs/design/design-system.md) — princípios visuais, patterns de UX
5. [packages/ui/src/components/primitive/](packages/ui/src/components/primitive/) — padrão estabelecido (cva + Slot + `forwardRef` + `cn()`). Veja em particular `button.tsx` e `dialog.tsx` como referência de wrapper Radix
6. [apps/web/src/app/playground/components-showcase.tsx](apps/web/src/app/playground/components-showcase.tsx) — vitrine atual (11 seções)
7. [apps/web/src/app/globals.css](apps/web/src/app/globals.css) — tokens CSS (não inventar valores)
8. [apps/web/src/app/providers.tsx](apps/web/src/app/providers.tsx) — `ThemeProvider` já envolvendo children

Não pule. Siga o padrão cva + Slot que já está em uso — não re-discuta a arquitetura dos primitivos.

## Sua tarefa nesta sessão

**M1 — Application Shell (seção 4 do M1).**

Esta é a sessão onde o produto começa a "parecer um produto". O objetivo é entregar a casca navegável — sidebar, topbar, layout autenticado — com páginas placeholder mock e microinterações de base. Sem dados reais (Supabase só em M2).

### Decisões obrigatórias antes de começar

Converse com o usuário sobre estas **antes** de começar a codar:

1. **Icon library.** Propor `lucide-react` como default (cobre 99% do que o CRM precisa, tree-shakeável, API consistente). Alternativas: continuar SVG inline (inviável em escala), `react-icons` (pesado), Heroicons (menos completo). Decisão influencia todos os componentes daqui pra frente
2. **Framer Motion.** Instalar agora (`framer-motion`) pra ter `motion.div`/`AnimatePresence` disponíveis no shell. Usos imediatos: sidebar collapse, mobile drawer in/out, transições de página sutis. Entra como dep direta de `apps/web`
3. **Rota raiz.** `/` deve redirecionar pra `/inbox`? (sugestão: sim, via `redirect('/inbox')` no `page.tsx` raiz). `/playground` continua acessível pra QA

### Escopo concreto

1. **Decisões → instalar deps:**
   - `lucide-react` em `apps/web` (ou em `@blackhaus/ui` se for usar em primitivos — discutir)
   - `framer-motion` em `apps/web`
   - Se for usar ScrollArea na sidebar/content com scrollbar discreta, adicionar `@radix-ui/react-scroll-area` em `@blackhaus/ui`

2. **Layout base (`apps/web/src/app/(app)/layout.tsx`):**
   - Route group `(app)` pra agrupar rotas autenticadas (sem auth real ainda — M2). Fora do grupo: `/playground`, `/` (redirect)
   - Layout = grid com sidebar fixa (largura colapsável) + topbar fixo no topo do content + main scrollável
   - Mobile: sidebar some, vira `MobileNav` (gaveta via Radix Dialog em modo lateral ou drawer próprio com Framer Motion)

3. **Sidebar (`packages/ui/src/components/shell/sidebar.tsx` — nova pasta `shell/`):**
   - Logo Blackhaus no topo (pode ser wordmark simples — texto `font-display` bold + dot colorido; logomarca real fica pra depois)
   - Estado `collapsed` (largura `w-60` expandido vs `w-14` colapsado). Toggle via botão no footer ou atalho `[` (decidir)
   - Navegação principal com itens: **Inbox** (`MessageSquare`), **Pipeline** (`Columns3`), **Agenda** (`Calendar`), **Empreendimentos** (`Building2`), **HITL** (`Users`), **Gestão** (`LayoutDashboard`). Cada item: ícone + label. Quando collapsed, só ícone + tooltip (usa nosso `Tooltip`)
   - Active state via `usePathname()` + comparação de prefixo
   - Botão **"+ Novo"** destacado (primary) com DropdownMenu (lead, nota, etc. — itens mock)
   - Footer: avatar do user (nome + organização), Settings gear, talvez theme toggle ou logout stub
   - Collapse com `framer-motion` (largura + opacity dos labels)

4. **Topbar (`packages/ui/src/components/shell/topbar.tsx`):**
   - Esquerda: breadcrumbs ou `PageHeader` slot (o título da página atual — receber via context ou prop drilling)
   - Centro: busca rápida (`Input` com `startSlot={<Search />}` + `endSlot={<Kbd>⌘K</Kbd>}`) — abre CommandPalette mock (stub por ora, CommandPalette real em sessão dedicada)
   - Direita: Notificações (ícone `Bell` + badge de count), menu da organização (`DropdownMenu` com nome da org + "Trocar organização" mock), avatar do user
   - Altura `h-14`, `border-b border-border-subtle`, `bg-bg-base/80 backdrop-blur`

5. **PageHeader (`packages/ui/src/components/shell/page-header.tsx`):**
   - Componente reutilizável: `title`, `description?`, `actions?` (slot à direita pra botões)
   - Usado no topo de cada página placeholder

6. **MobileNav:**
   - Em mobile (`md:hidden`), substitui a sidebar por um botão `Menu` no topbar que abre um drawer (Radix Dialog em modo fullscreen lateral ou `Sheet` custom com Framer Motion). Mesma navegação, formato touch-friendly
   - **Decisão:** fazer um `Sheet` primitivo baseado em Radix Dialog ou em motion + portal manual? Sugestão: wrapper em cima do nosso `Dialog` com variant `side="left|right"` e animação slide via className — thin e reaproveitável

7. **Páginas placeholder:**
   - `/inbox` — layout 3-column (`lista conversas | thread | painel lead`), cada coluna com `Skeleton` + borda. Título via `PageHeader`
   - `/pipeline` — placeholder Kanban: 4-5 colunas horizontais com 2-3 `Card` mock em cada
   - `/agenda` — placeholder calendário (grid 7 colunas × 5 linhas vazio, com `Skeleton` fino nos dias)
   - `/empreendimentos` — grid de 6 `Card variant="interactive"` placeholder
   - `/hitl` — placeholder fila (lista vertical de cards com status pendente)
   - `/gestao` — placeholder dashboard (4 cards de KPI + 1 card grande de gráfico com `Skeleton`)
   - Cada página: arquivo `page.tsx` simples + `PageHeader` + conteúdo mock. Sem lógica real

8. **Rota raiz:**
   - `apps/web/src/app/page.tsx` — `redirect('/inbox')`
   - Ou: manter como landing mínima se preferir. **Discutir.**

9. **Microinterações mínimas:**
   - Sidebar collapse (width + labels fade) — Framer Motion
   - Transição de página entre rotas do shell: fade + slide sutil (2-4px) via `AnimatePresence` + `usePathname()`
   - Hover states já estão nos primitivos; confirmar consistência

10. **Atalhos de teclado (stubs):**
    - `⌘K` / `Ctrl+K` → abre CommandPalette mock (por ora, só um `Dialog` com um `Input` e texto "em breve")
    - `g i` → `/inbox`, `g p` → `/pipeline`, `g a` → `/agenda`, `g e` → `/empreendimentos` (hook global `useKeyboardNav()`)
    - `?` → dialog com lista de atalhos (usando `Kbd`)

## O que **NÃO** fazer nesta sessão

- **Não** implementar CommandPalette real com `cmdk` — só o stub via Dialog. CommandPalette merece sessão própria
- **Não** implementar DataTable, Calendar real, Kanban real com DnD — tudo placeholder visual
- **Não** adicionar Tabs, Toast (sonner), Popover, Select, Combobox ainda — pegar caso a caso nas próximas sessões
- **Não** conectar em Supabase. Zero dados reais. Avatares e nomes mockados
- **Não** implementar Auth — `(app)` route group é semântico, sem middleware por ora
- **Não** mexer em textos de marketing / landing
- **Não** refatorar primitivos existentes sem motivo claro

## Princípios (inalterados)

- **Tokens primeiro.** Nunca hex hardcoded. Use classes Tailwind (`bg-brand-500`, `text-text-primary`, `shadow-elev-2`)
- **TypeScript strict.** `VariantProps<typeof fooVariants>`, `forwardRef` onde faz sentido, `import type { ... }` (verbatimModuleSyntax ativo)
- **Acessibilidade:** `focus-visible` com ring brand-500, ARIA correto, nav por teclado em tudo interativo. Sidebar links são `<Link>` do next — já são nav keyboard-friendly
- **Dark mode default.** Cada peça nova testada em dark **e** light
- **Radix-backed = thin wrappers.** DropdownMenu/Tooltip/Dialog já existentes usam esse padrão — reaproveitar, não duplicar
- **Tokens signal não têm família `*-500`** — são cores diretas (`bg-success`, `text-success`). Só brand tem escala (400/500/600)

## Validações ao final

- `pnpm typecheck` 4/4 ✓
- `pnpm lint` sem erros novos
- `pnpm format:check` ✓
- `pnpm build` ✓ — conferir que o tamanho first-load não estourou (meta: < 250 kB por rota do shell)
- `pnpm dev` → navegar por todas as rotas `/inbox`, `/pipeline`, `/agenda`, `/empreendimentos`, `/hitl`, `/gestao`, colapsar sidebar, alternar tema, testar `⌘K` e `g i/p/a/e`
- Responsivo: redimensionar pra mobile, MobileNav abre/fecha
- Nenhum `any`, nenhum hex hardcoded

## Stack desta etapa (deltas)

Adicionar a `apps/web`:

- `lucide-react` (icon library)
- `framer-motion` (microinterações)

Possivelmente a `@blackhaus/ui`:

- `@radix-ui/react-scroll-area` (se for usar scroll interno na sidebar com scrollbar discreta — avaliar)

Nada mais.

## Como começar

1. Ler STATE.md + seção 4 do M1 + design-system.md
2. Rodar `pnpm dev` e validar visualmente o `/playground` atual (smoke dark + light) — se algo estiver quebrado, priorizar fix antes de avançar
3. **Levantar as decisões obrigatórias** (icon library, Framer Motion, redirect raiz) — esperar confirmação do usuário
4. Apresentar plano em 6-10 bullets pro usuário confirmar
5. Usar TodoWrite para rastrear progresso
6. Ordem sugerida: deps → PageHeader (reutilizado em todas as páginas) → Sidebar (desktop) → Topbar → Layout `(app)` → MobileNav → páginas placeholder (do mais simples pro mais complexo: `/gestao` → `/empreendimentos` → `/hitl` → `/agenda` → `/pipeline` → `/inbox`) → rota raiz (redirect) → atalhos de teclado → showcase do `/playground` (opcional: adicionar PageHeader lá)
7. Validar (typecheck, lint, format, build, smoke navegacional)
8. Atualizar STATE.md e marcar itens correspondentes em [docs/milestones/M1-design-system.md](docs/milestones/M1-design-system.md)
9. Sugerir commit no padrão `feat(m1): application shell + paginas placeholder`
10. Resumir em 3–5 frases o que foi feito + próximo passo (provavelmente CommandPalette real com cmdk ou primitivos complementares Tabs/Toast/Switch/Checkbox)

## Importante

- Comandos rodam em **Windows + bash** (Git Bash). Sintaxe Unix (`/dev/null`, forward slashes)
- Working directory: `c:\Users\Eros\Documents\blackhaus`
- **Supabase é remoto linkado**, sem Docker local. Não tentar `supabase start`. Nesta sessão você nem toca em Supabase, mas vale lembrar
- `.claude/settings.local.json` e `.claude/scheduled_tasks.lock` estão no `.gitignore` — não tentar commitar
- Branch ativa é `main`, pushada para `origin` (GitHub `erosborba/blackhaus`). **Nunca fazer `git push --force`**. Commit local, peça confirmação antes de push
- **Se o dev server der erro 500 com `__webpack_modules__[moduleId] is not a function`**, é cache velho do `.next` (ficou conhecido na sessão anterior após adicionar deps Radix). Fix: `netstat -ano | grep :3000 | grep LISTENING` → `taskkill //PID <pid> //F` → `rm -rf apps/web/.next` → `pnpm dev`
- Se a documentação colidir com a realidade, **abra um ADR novo** em vez de alterar silenciosamente
- Se algo não estiver claro, pergunte antes de assumir
