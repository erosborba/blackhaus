# Prompt para próxima sessão (janela de contexto nova)

> Copie tudo abaixo da linha `═══` e cole na nova sessão do Claude Code (ou outro agente).

═══════════════════════════════════════════════════════════════════════════════

Você está retomando o desenvolvimento do **Blackhaus** — um CRM imobiliário AI-first para imóveis novos e lançamentos.

## Contexto rápido

O projeto está em [c:/Users/Eros/Documents/blackhaus](c:/Users/Eros/Documents/blackhaus/). Monorepo já inicializado (M0 #3) e schema Supabase aplicado via migrations remotas (M0 #4). Próximo passo é design tokens.

## Antes de fazer qualquer coisa

Leia, **nesta ordem**:

1. [STATE.md](STATE.md) — onde paramos, próxima tarefa, decisões fechadas
2. [CLAUDE.md](CLAUDE.md) — instruções de como trabalhar neste projeto
3. [docs/milestones/M0-foundations.md](docs/milestones/M0-foundations.md) — milestone ativo (seção 5)
4. [docs/design/design-system.md](docs/design/design-system.md) — tokens canônicos (cores, tipografia, espaçamento, motion)
5. ADRs relevantes em [docs/architecture/decisions/](docs/architecture/decisions/)

Não pule a leitura. Os tokens do design system já estão **definidos em docs/design/design-system.md** — esta sessão é sobre materializá-los em código, não reinventá-los.

## Sua tarefa nesta sessão

**M0 — Tarefa #5: Design tokens em código.**

Conforme [docs/milestones/M0-foundations.md](docs/milestones/M0-foundations.md) seção 5:

1. Criar `packages/ui/src/tokens/` com os tokens em TypeScript (cores, tipografia, espaçamento, radii, sombras, motion). Exportar como objetos tipados para consumo programático (ex: Framer Motion em M1+).
2. Criar `apps/web/src/styles/globals.css` (ou equivalente já existente) com **CSS custom properties** para dark mode (default) e light mode (via `:root` + `[data-theme="light"]` ou `@media (prefers-color-scheme: light)` — decidir na sessão).
3. Tailwind v4 é **CSS-first**: consumir tokens via `@theme` no CSS, **não** criar `tailwind.config.ts`. Mapear cores/spacing/radii/shadows/motion para que classes utilitárias do Tailwind (`bg-bg-base`, `text-text-primary`, etc.) funcionem.
4. Importar fontes: **Inter Variable** (primária + display via Inter Tight) e **JetBrains Mono** (mono). Preferir `next/font/google` para auto-otimização e zero FOUT.
5. Criar página `/playground` em `apps/web/src/app/playground/page.tsx` que renderiza **todos os tokens** visualmente — paleta de cores (com labels), escala tipográfica, espaçamento, radii, sombras. Objetivo: sanity check visual.
6. Ajustar `apps/web/src/app/page.tsx` (placeholder atual) para usar os tokens corretos, nem que seja só mudando a paleta.

Estrutura alvo em `packages/ui`:

```
packages/ui/
├── src/
│   ├── tokens/
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   ├── radii.ts
│   │   ├── shadows.ts
│   │   ├── motion.ts
│   │   └── index.ts        # barrel
│   └── index.ts            # reexporta tokens
└── package.json
```

## Princípios para esta sessão

- **Tokens vêm do design-system.md — não invente valores.** Se algo parecer faltar (ex: brand final), use o placeholder `#6366F1` do doc e deixe um comentário.
- **Dark mode primeiro, light mode derivado.** Light mode pode ser aproximação nesta sessão; refinamento fino fica para M1.
- **Tailwind v4 zero-config:** seguir a decisão já tomada (STATE.md nota da sessão anterior). `@import "tailwindcss"` + `@theme` block em CSS.
- **Não construir componentes ainda.** Button/Input/etc. são M1. Aqui é só fundação de tokens.
- **TypeScript strict** mantido. Exports tipados com `as const` onde fizer sentido (cores, durações) para obter literal types.
- **Sem novas dependências pesadas.** `next/font` já está disponível. Não adicionar `clsx`, `tailwind-merge`, `class-variance-authority` ainda (isso é M1).
- Ao final, **atualizar STATE.md** (próxima tarefa = M0 #6 CI + `.env.example`) e marcar checklist em `M0-foundations.md`.

## Validações ao final

- `pnpm typecheck` 4/4 ✓
- `pnpm dev` → [http://localhost:3000](http://localhost:3000) abre sem erros
- `http://localhost:3000/playground` renderiza todos os tokens visualmente
- Nenhum valor de cor/spacing hardcoded em componentes — tudo via token

## Stack desta etapa

- Tailwind v4 (`@theme` em CSS)
- CSS custom properties (dark + light)
- `next/font` (Inter + JetBrains Mono)
- TypeScript strict

Não adicionar: shadcn/ui, Framer Motion, TanStack Query, Zustand, `clsx`, `cva` — tudo isso entra em M1.

## Como começar

1. Ler STATE.md + seção 5 do M0 + design-system.md seção "Tokens"
2. Confirmar com o usuário o plano em 5–8 bullets antes de criar arquivos
3. Usar TodoWrite para rastrear progresso
4. Após aprovação, executar em ordem
5. Ao final, atualizar STATE.md e checklist em M0-foundations.md
6. Resumir em 3–5 frases o que foi feito + próximo passo

## Importante

- Comandos rodam em **Windows + bash** (Git Bash). Sintaxe Unix (`/dev/null`, forward slashes).
- Working directory: `c:\Users\Eros\Documents\blackhaus`.
- **Supabase é remoto linkado**, sem Docker local. Não tentar `supabase start`. Detalhes nas memórias do projeto (carregadas automaticamente).
- Se a documentação colidir com a realidade (ex: Tailwind v4 mudou API), **abra um ADR novo** em vez de alterar silenciosamente.
- Se algo não estiver claro, pergunte antes de assumir.

═══════════════════════════════════════════════════════════════════════════════
