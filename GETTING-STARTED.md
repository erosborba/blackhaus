# Getting Started — Blackhaus

> Como começar a trabalhar neste projeto, do zero, em uma máquina nova ou em uma nova sessão de IA.

---

## 1. Pré-requisitos (instalar uma vez)

- **Node.js 20+** (recomendado via [Volta](https://volta.sh) ou [fnm](https://github.com/Schniz/fnm))
- **pnpm 9+** (`npm i -g pnpm`)
- **Python 3.12+** (para o serviço de IA — via `uv` ou `pyenv`)
- **Docker Desktop** (para Supabase local)
- **Supabase CLI** (`npm i -g supabase`)
- **Git**

Contas necessárias quando chegar na hora:
- Anthropic (Claude API)
- Voyage AI (embeddings)
- Supabase (cloud para staging/prod)
- Vercel (deploy web)
- Railway ou Fly.io (deploy serviços)
- Inngest (cloud)
- Sentry, PostHog, Langfuse

---

## 2. Primeira sessão (M0 ainda em andamento)

Hoje o repositório é só **documentação e planejamento**. Ainda não há código. Para iniciar o desenvolvimento:

1. Ler [README.md](README.md)
2. Ler [STATE.md](STATE.md) — onde estamos
3. Ler [ROADMAP.md](ROADMAP.md) — visão dos milestones
4. Ler [CLAUDE.md](CLAUDE.md) — como trabalhar com IA
5. Abrir [docs/milestones/M0-foundations.md](docs/milestones/M0-foundations.md) — milestone ativo
6. Confirmar com o time as **decisões pendentes** listadas em STATE.md
7. Executar as tarefas de M0 em ordem

---

## 3. Início de cada sessão de IA

> Diga ao Claude (ou ao agente IA usado): **"Leia STATE.md e me diga o próximo passo."**

O Claude irá:
1. Ler STATE.md
2. Identificar o milestone ativo
3. Abrir o arquivo do milestone
4. Confirmar com você qual tarefa pegar

**Sempre atualize STATE.md ao final da sessão** — isso garante que a próxima continue de onde parou.

---

## 4. Quando o código existir (a partir de M0 concluído)

```bash
# Clonar
git clone <repo>
cd blackhaus

# Instalar deps
pnpm install

# Variáveis de ambiente
cp .env.example .env.local
# preencher com chaves reais

# Subir Supabase local
supabase start

# Aplicar migrations + seed
supabase db reset

# Gerar tipos TypeScript do schema
pnpm db:types

# Rodar tudo em dev
pnpm dev
```

URLs locais (após M0):
- Web: http://localhost:3000
- Supabase Studio: http://localhost:54323
- Inngest dev: http://localhost:8288
- AI service: http://localhost:8000
- Storybook: http://localhost:6006

---

## 5. Estrutura de pastas (após M0)

```
blackhaus/
├── apps/
│   ├── web/                    # Next.js 15 (UI principal)
│   └── ai/                     # LangGraph Python (microserviço)
├── packages/
│   ├── ui/                     # Design system + Storybook
│   ├── db/                     # Tipos Supabase + helpers
│   └── shared/                 # Schemas Zod, tipos, env
├── services/
│   ├── whatsapp-gateway/       # Evolution API
│   ├── ingest-worker/          # PDFs → embeddings
│   └── inngest-jobs/           # Workflows
├── supabase/
│   ├── migrations/
│   ├── seed.sql
│   └── config.toml
├── docs/                       # Documentação (este diretório)
├── .github/workflows/          # CI
├── README.md
├── ROADMAP.md
├── STATE.md          ← sempre ler primeiro
├── CLAUDE.md         ← contexto para IA
├── GETTING-STARTED.md
└── ...
```

---

## 6. Comandos comuns (após M0)

```bash
pnpm dev              # tudo em modo dev
pnpm build            # build de produção
pnpm lint             # ESLint
pnpm typecheck        # TS check
pnpm test             # testes (Vitest)
pnpm db:types         # gera types do Supabase
pnpm db:reset         # reseta DB local + reaplica migrations + seed
pnpm storybook        # storybook do design system
```

---

## 7. Deploys (planejado)

- **Web:** Vercel (auto-deploy de `main`)
- **AI service (Python):** Railway
- **WhatsApp gateway:** Railway (Docker)
- **Inngest:** cloud (funciona automático com env vars)
- **Supabase:** cloud

Configurar em M0/M1.

---

## 8. Fluxo de contribuição

1. Branch a partir de `main`: `feat/m{n}-{nome-da-tarefa}`
2. Commits em Conventional Commits (ou português)
3. PR com descrição do milestone/tarefa
4. CI verde antes de merge
5. Atualizar STATE.md no PR

---

## 9. Troubleshooting

- **Supabase não sobe:** Docker rodando? Portas 54321-54324 livres?
- **Tipos do DB desatualizados:** rodar `pnpm db:types`
- **AI service não responde:** check `AI_SERVICE_URL` no .env.local
- **WhatsApp não recebe:** webhook do Evolution apontando para tunnel (ngrok/Cloudflare Tunnel) em dev?

---

## 10. Quando algo não estiver claro

1. Procurar em `docs/` — provavelmente está documentado
2. Se não estiver, perguntar ao time
3. Quando resolver, **documentar** para a próxima pessoa não passar pelo mesmo
