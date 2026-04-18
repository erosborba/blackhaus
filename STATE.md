# STATE — Estado atual do projeto

> **Sempre leia este arquivo no início de cada sessão de desenvolvimento.**
> **Sempre atualize este arquivo no final de cada sessão.**

---

## 📍 Onde estamos

**Milestone ativo:** `M0 — Fundações & Planejamento`
**Status do milestone:** 🟡 Em andamento (CI + env validation prontos; falta só commit + tag)
**Última sessão:** 2026-04-18

## ✅ Última tarefa concluída

**M0 — Tarefas #6 + #7: CI + `.env.example` + validação Zod** ✅

- [.github/workflows/ci.yml](.github/workflows/ci.yml): job `ci` em `ubuntu-latest` rodando `format:check` → `lint` → `typecheck` → `build`. Node via `.nvmrc` (20), pnpm 9.15.9 via `pnpm/action-setup@v4`, cache de store via `actions/setup-node@v4` (`cache: pnpm`). Triggers: push em `main/master` + PRs. `concurrency` com `cancel-in-progress` para evitar runs paralelas desnecessárias
- [.env.example](.env.example) já existia e cobre: Supabase, Anthropic, OpenAI, Inngest, Evolution, Sentry, PostHog, Langfuse, Axiom, app, AI service (R2 opcional comentado)
- [packages/shared/src/env.ts](packages/shared/src/env.ts): `clientEnvSchema` e `serverEnvSchema` Zod com `parseClientEnv`/`parseServerEnv` e `EnvValidationError` formatando issues por caminho. `zod ^4.3.6` adicionado como dep direta de `@blackhaus/shared`. Schema exportado mas ainda não consumido — integração real em M2 (quando o web app começar a ler secrets)
- [.prettierignore](.prettierignore) ampliado: exclui `Blackhaus-handoff/`, `packages/db/src/types.ts` (gerado pelo `supabase gen types`) e `**/*.md` (docs com formatação manual). Decisão consciente para evitar atrito com arquivos autogerados e documentação escrita à mão
- Validado localmente: `pnpm format:check` ✓, `pnpm lint` ✓ (1 warning pré-existente em `apps/web/eslint.config.mjs`, não bloqueante), `pnpm typecheck` 4/4 ✓, `pnpm build` ✓ (`/` e `/playground` gerados como estáticos, first load JS ~102 kB)

## ⏭️ Próxima tarefa

**M0 — Tarefa #8 (pre-flight M1):** commit + tag `m0-complete`, depois abrir M1.

Antes do commit, decidir com o usuário:
1. Fazer o primeiro commit real do repo (atualmente tudo untracked — `git status` mostra todo o tree como `??`)
2. Estratégia: 1 commit grande "M0 foundations" ou commits atômicos por tarefa? (ADR de referência: commits atômicos convencionais)
3. Criar tag `m0-complete` após o(s) commit(s)

**M1 — Design System & Shell** começa logo em seguida. Primeiro item provável: Button + Input + Card usando shadcn/ui como ponto de partida, customizando pesadamente.

- [packages/ui/src/tokens/](packages/ui/src/tokens/) com 6 arquivos TS (`colors.ts`, `typography.ts`, `spacing.ts`, `radii.ts`, `shadows.ts`, `motion.ts`) + barrel `index.ts`. Exports tipados com `as const` para literal types. `@blackhaus/ui` reexporta em `src/index.ts`
- [apps/web/src/app/globals.css](apps/web/src/app/globals.css) expandido: CSS custom properties para dark mode (default em `:root`) + light mode via `[data-theme="light"]` (classe manual, decisão tomada na sessão — dá controle explícito para futuro toggle). Bloco `@theme` do Tailwind v4 mapeia todas as cores/spacing/radii/shadows/fonts para utilities (`bg-bg-base`, `text-text-primary`, `shadow-elev-2`, `font-display`, etc.). Respeita `prefers-reduced-motion`
- Fontes via [next/font/google](apps/web/src/app/layout.tsx): Inter (`--font-inter`), Inter Tight (`--font-inter-tight`), JetBrains Mono (`--font-jetbrains-mono`). Aplicadas no `<html>` e consumidas em `@theme` via `--font-sans/display/mono`
- Página [/playground](apps/web/src/app/playground/page.tsx) renderiza todos os tokens: 7 grupos de cor (com labels + hex), escala tipográfica completa, spacing bars, radii shapes, shadows cards, motion tokens + botão com transition
- [apps/web/src/app/page.tsx](apps/web/src/app/page.tsx) ajustado para usar tokens (`text-text-primary`, `text-text-tertiary`) + link para `/playground`
- `@blackhaus/ui` adicionado como dependência de `@blackhaus/web` (workspace:*)
- Validado: `pnpm typecheck` 4/4 ✓; `pnpm dev` → `/` e `/playground` retornam 200 sem erros

## ⏭️ Próxima tarefa

**M0 — Tarefa #6:** CI básico + `.env.example` (combina tarefas 6 e 7 do milestone).

Passos:
1. `.github/workflows/ci.yml` com lint + typecheck + build (pnpm cache)
2. `.env.example` com todas as variáveis documentadas (Supabase, Anthropic, OpenAI, Inngest, Sentry, PostHog, Langfuse, Evolution API)
3. Validação Zod em `packages/shared/src/env.ts`

Depois disso: tarefa #8 (pre-flight M1: atualizar STATE, commit + tag `m0-complete`).

Ver checklist em [docs/milestones/M0-foundations.md](docs/milestones/M0-foundations.md) seções 6–8.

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
M0  Fundações & Planejamento      🟡 ██████████ 99%
M1  Design System & Shell         ⚪ ░░░░░░░░░░ 0%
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
