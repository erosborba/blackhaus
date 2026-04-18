# Próxima sessão — Blackhaus

Você está retomando o desenvolvimento do **Blackhaus** — um CRM imobiliário AI-first para imóveis novos e lançamentos.

## Contexto rápido

O projeto está em [c:/Users/Eros/Documents/blackhaus](c:/Users/Eros/Documents/blackhaus/). **M0 está fechado**. **M1 — Design System & Application Shell** está 🟡 **~85%** pronto, commitado em `main` (commit `697ca92`, ainda **não pushado**).

### O que já existe

- **Primitivos do DS** (em `packages/ui/src/components/primitive/`): `Button`, `Input`, `Textarea` (auto-grow opcional), `Card`, `Spinner`, `Badge`, `Avatar` + `AvatarGroup`, `Separator`, `Kbd`, `Skeleton` + `SkeletonText` + `SkeletonAvatar`, `Tooltip`, `DropdownMenu`, `Dialog`, `Command` (cmdk), `Checkbox`, `RadioGroup` + `RadioGroupItem`, `Switch`, `Tabs` (variants `underline` e `segmented`), `Popover`. Padrão firmado: cva + Slot + `forwardRef` + `cn()`. Radix/cmdk-backed são thin wrappers
- **Shell do DS** (em `packages/ui/src/components/shell/`): `PageHeader`, `EmptyState` (icon + title + description + action/secondaryAction)
- **Toast (sonner)** em `apps/web/src/components/shell/toaster.tsx` — wrapper theme-aware com tokens do DS via `toastOptions.classNames`. Montado no `AppShell` e também no `ComponentsShowcase` (playground está fora do `ShellProvider`). Decisão: sonner fica em `apps/web`, não no `@blackhaus/ui` (menos superfície no DS até ter 2º consumer)
- **Tema dark/light** com `next-themes` (atributo `data-theme`, default dark)
- **Application Shell** (em `apps/web/src/components/shell/`): `AppShell`, `Sidebar` (colapsável), `Topbar`, `MobileNav`, `PageTransition`, `Logo`, `NavLink`, `ThemeToggleIcon`, `CommandPalette` (real, cmdk), `ShortcutsDialog`, `ShellContext`, `Toaster`
- **CommandPalette funcional** (`apps/web/src/components/shell/command-palette.tsx`): 4 grupos — Navegação, Criar (agora dispara `toast.success(\`${label} criado\`, { description: ... })` — não mais `console.log`), Ajustes, Buscar. Dois exports: `CommandPalette` (usa `useShell()`) e `CommandPaletteControlled` (props, usado no `/playground`)
- **Rotas:** route group `(app)` com 6 páginas placeholder; `/` redireciona pra `/inbox`; `/playground` fora do grupo
- **Atalhos globais** via hook [useKeyboardNav](apps/web/src/hooks/use-keyboard-nav.ts): `⌘K`/`Ctrl+K`, `g i/p/a/e/h/g`, `?`, `[`. **Fonte única** — a palette só exibe, não registra
- Validações (após commit `697ca92`): `pnpm typecheck` 4/4 ✓, `pnpm lint` ✓ (1 warning pré-existente), `pnpm format:check` ✓, `pnpm build` ✓. Rotas do shell em **155 kB** first-load (+6 kB vs sessão 4), `/playground` em **177 kB**
- **Smoke visual em browser ainda não foi feito**. HTTP smoke passa, mas interação real (palette filtrando, collapse, mobile drawer, atalhos, dark/light toggle, **toasts no canto**, Tabs, Popover, Switch/Checkbox/Radio) ainda precisa ser validada num browser

### O que NÃO existe ainda

- **Select / Combobox** (single/multi, busca, command-style) — maior gap do DS hoje pra formulários reais
- **ProgressBar**, **ScrollArea**, **ContextMenu** — trio de primitivos Radix "small wins"
- **DataTable** (TanStack Table) — sort, filter, pagination, virtualização
- **Calendar / DatePicker** — placeholder da `/agenda` ainda é grid mock
- Auth, multi-tenant, dados reais (tudo M2+)

## Antes de fazer qualquer coisa

Leia, **nesta ordem**:

1. [STATE.md](STATE.md) — status atual, decisões fechadas, última tarefa concluída (sessão 5 é a do bloco form+feedback)
2. [CLAUDE.md](CLAUDE.md) — instruções de como trabalhar neste projeto
3. [docs/milestones/M1-design-system.md](docs/milestones/M1-design-system.md) — milestone ativo, checklist atualizado (85%)
4. [docs/design/design-system.md](docs/design/design-system.md) — princípios visuais, patterns de UX
5. [packages/ui/src/components/primitive/](packages/ui/src/components/primitive/) — padrão cva + Slot. Referências: `button.tsx`, `dialog.tsx`, `dropdown-menu.tsx`, `command.tsx`, `tabs.tsx` (exemplo de **variant via Context interno** quando cva não encaixa)
6. [apps/web/src/components/shell/toaster.tsx](apps/web/src/components/shell/toaster.tsx) — **exemplo de componente theme-aware** lendo `resolvedTheme` de `next-themes` e aplicando tokens via classNames granulares

Não pule. Siga o padrão cva + Slot (ou Context interno quando Tabs-style).

## Sua tarefa nesta sessão

**Decidir com o usuário qual a próxima frente de M1.** O milestone está em 85%. Propostas de priorização abaixo, mas **esperar confirmação antes de codar**.

### Opções em ordem de valor sugerido

1. **Select / Combobox** ⭐ **recomendado**
   - Por quê agora: é o maior gap do DS pra formulários reais (lead, empreendimento, filtros). Sem isso, qualquer form feito em M2+ vai ter que improvisar com `<select>` nativo
   - Escopo: Select single (Radix Select wrapper) + Combobox com busca construído sobre o `Command` já existente em `@blackhaus/ui` (cmdk) — ou sobre Popover + Command combinados. Multi-select entra numa 2ª onda
   - Decisão aberta: começar só com Select single pra fechar o essencial, ou já entregar Select + Combobox single no mesmo bloco? Recomendo **começar só com Select single** — Combobox tem mais decisões de UX (tags, clear, loading states)

2. **DataTable com TanStack Table**
   - Por quê: M3 (Inbox) e M5 (Pipeline) vão precisar. Componente complexo que merece sessão dedicada
   - Escopo: wrapper com sort, filter, pagination, virtualização opcional (tanstack-virtual), empty/loading states via primitives já existentes, column defs tipadas
   - Decisão: densidade (compacta vs confortável), zebra-stripe sim/não, sticky header por default

3. **Calendar / DatePicker**
   - Por quê: a `/agenda` hoje é placeholder grid 7×5 sem lógica real. Entregar Calendar substitui o mock por algo funcional
   - Escopo: wrapper do `react-day-picker` ou implementação própria com `date-fns`. Single date, date range, min/max, locale pt-BR
   - Decisão: lib (day-picker é mais fácil, próprio dá mais controle estético)

4. **ProgressBar + ScrollArea + ContextMenu** (small wins)
   - Por quê: trio de primitivos Radix rápidos. ScrollArea é útil imediatamente (listas longas na inbox), ProgressBar pra import/upload futuro, ContextMenu pra right-click em cards de lead
   - Escopo: 3 wrappers Radix thin, cva quando faz sentido
   - Menor valor unitário, mas fecha pendências do checklist

5. **Smoke visual em browser** (faça em qualquer sessão)
   - Subir `pnpm dev` e validar shell em dark+light, mobile drawer, atalhos, transições, palette filtrando, **toasts aparecendo no canto com os tokens certos (borda, sombra, ícones coloridos por variante)**, Tabs underline vs segmented, Popover com arrow, Switch/Checkbox/Radio com foco visível

## Fluxo sugerido desta sessão

1. Ler STATE.md + M1-design-system.md (check do checklist atual)
2. **Apresentar as opções acima ao usuário em 3-5 bullets** e pedir pra ele escolher UMA (ou pedir outra direção)
3. Depois de alinhado, apresentar plano curto (5-8 bullets) da tarefa escolhida
4. Usar TodoWrite para rastrear
5. Implementar seguindo padrão cva + Slot (ou Context interno quando aplicável), tokens-first, dark/light
6. Validar (typecheck, lint, format, build)
7. Atualizar STATE.md + checklist do M1 + sugerir commit
8. Resumir em 3-5 frases

## Princípios (inalterados)

- **Tokens primeiro.** Nunca hex hardcoded. Use classes Tailwind (`bg-brand-500`, `text-text-primary`, `shadow-elev-2`)
- **TypeScript strict.** `forwardRef` onde faz sentido, `import type { ... }` (verbatimModuleSyntax ativo)
- **Radix/cmdk-backed = thin wrappers.** Reexportar API, adicionar só estilos
- **Dark mode default.** Testar em dark **e** light
- **Tokens signal não têm família `*-500`** — são cores diretas (`bg-success`, `text-danger`)
- **Componentes que consomem shell context** podem precisar de variant "Controlled" com props pra rodar fora do `ShellProvider` (ex.: `/playground`). Ver `command-palette.tsx` — dois exports delegando pro mesmo interno
- **Variant via Context interno** é aceitável quando cva não encaixa (visuais completamente diferentes por variante, como Tabs). Ver `tabs.tsx`

## O que **NÃO** fazer

- **Não** adicionar todos os primitivos restantes de uma vez — foco em UM, bem feito
- **Não** reimplementar atalhos globais — `useKeyboardNav` já existe
- **Não** mexer em primitivos existentes sem motivo claro
- **Não** criar documentação `.md` adicional sem pedido explícito
- **Não** esquecer de limpar `.next` se o build falhar com `PageNotFoundError: Cannot find module for page: /...` — é cache velho (ver "Importante" abaixo)

## Follow-up técnico identificado (não urgente)

- `apps/web/tsconfig.tsbuildinfo` está **tracked** (commitado lá atrás). Deveria estar no gitignore. Fix em qualquer sessão: adicionar `*.tsbuildinfo` no `.gitignore` raiz e `git rm --cached apps/web/tsconfig.tsbuildinfo`

## Validações ao final (qualquer tarefa)

- `pnpm typecheck` 4/4 ✓
- `pnpm lint` sem erros novos
- `pnpm format:check` ✓ (rodar `pnpm format` se necessário)
- `pnpm build` ✓ — conferir tamanho (cada primitivo adiciona ~1-3 kB)
- `pnpm dev` — smoke visual em dark **e** light, testar a feature nova + regressão no shell
- Nenhum `any`, nenhum hex hardcoded

## Importante

- Comandos rodam em **Windows + bash** (Git Bash). Sintaxe Unix (`/dev/null`, forward slashes)
- Working directory: `c:\Users\Eros\Documents\blackhaus`
- **Supabase é remoto linkado**, sem Docker local. Não tentar `supabase start`. Não toca em Supabase nesta sessão
- `.claude/settings.local.json` e `.claude/scheduled_tasks.lock` estão no `.gitignore`
- Branch ativa é `main`. Commit `697ca92` (bloco form+feedback) está local, **ainda não pushado** — confirmar com o usuário antes de `git push`. **Nunca fazer `git push --force`**
- **CRÍTICO — segredos:** `.env.example` tem só nomes com `=` vazio. Secrets reais **só** em `.env.local` (gitignored). GitHub secret scanning ativo bloqueia push se detectar
- **Se o dev server der erro 500 com `__webpack_modules__[moduleId] is not a function`, ou o build falhar com `PageNotFoundError: Cannot find module for page: /playground`**, é cache velho do `.next`. Fix: `rm -rf apps/web/.next` → rebuild. (Aconteceu na sessão 5 — primeiro `pnpm build` falhou, limpeza resolveu)
- **Ícones via `lucide-react`** em `apps/web`. No DS só entra ícone se virar parte essencial de um primitivo (ex.: close do Dialog, check do Checkbox, lupa do CommandInput — tudo SVG inline)
- Se a documentação colidir com a realidade, **abra um ADR novo** em vez de alterar silenciosamente
- Se algo não estiver claro, pergunte antes de assumir
