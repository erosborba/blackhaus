# M0 — Fundações & Planejamento

**Status:** 🟡 Em andamento
**Objetivo:** Repositório, decisões técnicas, design tokens, schema inicial. Tudo pronto para começar a construir UI no M1.

---

## Critério de "pronto"

- [x] Monorepo configurado (pnpm + Turborepo)
- [x] Next.js 15 inicial roda (`pnpm dev` → tela placeholder)
- [x] Supabase linkado, migrations aplicadas com schema núcleo e RLS
- [ ] ADRs principais escritos
- [x] Design tokens em código (CSS vars + Tailwind v4 `@theme`)
- [x] CI básico (format + lint + typecheck + build) no GitHub Actions
- [x] `.env.example` documentado + validação Zod em `packages/shared`
- [ ] STATE.md atualizado para M1

---

## Tarefas

### 1. Documentação base ✅
- [x] README, ROADMAP, CLAUDE.md, STATE.md
- [x] docs/architecture/stack.md
- [x] docs/design/design-system.md
- [x] docs/database/schema.md
- [x] docs/ai/architecture.md
- [x] ADR-0001 (monorepo)

### 2. Decisões com o usuário ✅
- [x] Nome do produto: **Blackhaus** (definitivo) + regra de branding documentada
- [x] WhatsApp: **Evolution API** em todas as fases (ADR-0002)
- [x] Multi-tenant: **sim, desde dia 1**
- [x] IA: **LangGraph Python** microserviço separado (ADR-0003)
- [x] Embeddings: **OpenAI text-embedding-3-small** 1536 dim (ADR-0004)
- [x] Hospedagem: **Vercel (web) + Railway (AI service + WA gateway)** (ADR-0005)
- [x] Idioma: **PT-BR only** no início

### 3. Inicialização do monorepo ✅
- [x] `pnpm init`, configurar workspaces
- [x] Adicionar Turborepo
- [x] Criar `apps/web/` com Next 15 (App Router, TS strict, Tailwind v4)
- [x] Criar `packages/ui/`, `packages/db/`, `packages/shared/` com `package.json`
- [x] Configurar `tsconfig` base na raiz + extends nos pacotes
- [x] ESLint flat config + Prettier compartilhado
- [x] `.gitignore`, `.editorconfig`, `.nvmrc`

### 4. Supabase local ✅
- [x] `supabase init` + `supabase link` (modo remoto; sem Docker local nesta máquina)
- [x] Migration `20260418120000_init.sql` com tabelas núcleo:
  - organization, user_profile, organization_member
  - lead, pipeline_stage, lead_property, lead_event
  - conversation, message
  - property, property_unit_type, property_document, property_chunk, property_faq
  - appointment, appointment_reminder
  - ai_run, hitl_request, ai_knowledge_gap
  - automation, automation_run, audit_log
- [x] RLS policies em todas as tabelas tenant-scoped (migration `20260418120001_rls.sql`)
- [x] `supabase db push` aplicou migrations no remoto; types gerados em `packages/db/src/types.ts`
- [x] Seed com 1 org, 3 properties, 5 leads (sem auth.users — signups reais em M2)

### 5. Design tokens em código ✅
- [x] `packages/ui/src/tokens/` com cores, tipografia, espaçamento, radii, sombras, motion (exports tipados `as const`)
- [x] `apps/web/src/app/globals.css` com CSS vars (dark default + light via `[data-theme="light"]`)
- [x] Tailwind v4 CSS-first via `@theme` em `globals.css` (sem `tailwind.config.ts` — decisão ADR-pendente documentada em STATE.md)
- [x] Fontes via `next/font/google`: Inter (sans), Inter Tight (display), JetBrains Mono (mono)
- [x] Página `/playground` renderiza paleta, tipografia, spacing, radii, shadows, motion

### 6. CI mínimo ✅
- [x] `.github/workflows/ci.yml` com format:check + lint + typecheck + build (1 job `ci` em `ubuntu-latest`, Node via `.nvmrc`, pnpm 9.15.9, `install --frozen-lockfile`, concurrency cancel-in-progress)
- [x] Cache de pnpm via `actions/setup-node` (`cache: pnpm`)

### 7. Variáveis de ambiente ✅
- [x] `.env.example` documentado: Supabase, Anthropic, OpenAI (embeddings — troca do Voyage decidida no ADR-0004), Inngest, Evolution, Sentry, PostHog, Langfuse, Axiom, app URL, AI service
- [x] Validação Zod em `packages/shared/src/env.ts` — `clientEnvSchema` (vars `NEXT_PUBLIC_*`), `serverEnvSchema` (secrets), `parseClientEnv`/`parseServerEnv` com `EnvValidationError` formatado. Schema exportado mas ainda não consumido (consumo real em M2+)

### 8. Pre-flight para M1
- [ ] Atualizar STATE.md (próxima tarefa = M1.1)
- [ ] Commit + tag `m0-complete`

---

## Decisões pendentes (bloqueiam M0 → M1)

Listadas em STATE.md. Resolver com o usuário antes de avançar.

---

## Notas

- Não construir features ainda. M0 é só fundação.
- Se algo "parece feature", provavelmente é M1+.
- Manter dependências mínimas. Cada `pnpm add` precisa justificativa.
