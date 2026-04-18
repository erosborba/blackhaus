# CLAUDE.md — Instruções para desenvolvimento assistido por IA

> Este arquivo é carregado automaticamente pelo Claude Code em cada sessão. Mantém o contexto consistente entre sessões e evita re-explicar o produto.

---

## 🎯 O que é Blackhaus

CRM imobiliário **AI-first** para imóveis novos e lançamentos. Plataforma operacional comercial premium para imobiliárias. Ver [README.md](README.md) para visão completa.

**Frase-norte:** "Sistema operacional comercial onde a IA é parte nativa do fluxo, não um chatbot acoplado."

## 📚 Ordem de leitura ao iniciar uma sessão

1. **STATE.md** — onde paramos, próximo passo, bloqueios
2. **ROADMAP.md** — visão geral dos milestones
3. **docs/milestones/M{n}-*.md** — milestone ativo (definido em STATE.md)
4. Documentos de arquitetura/design relevantes ao milestone

## 🛠️ Stack canônico

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript strict, Tailwind v4, shadcn/ui customizado, Framer Motion, TanStack Query, Zustand, cmdk
- **Backend:** Supabase (Postgres + Auth + Realtime + Storage + pgvector)
- **IA:** Claude Sonnet 4.6 (atendimento principal), Claude Haiku 4.5 (classificação/roteamento), LangGraph Python (orquestração + HITL)
- **WhatsApp:** Evolution API (MVP e produção — ver ADR-0002)
- **Embeddings:** OpenAI `text-embedding-3-small` (1536 dim — ver ADR-0004)
- **Workflows:** Inngest (jobs duráveis, follow-ups, schedules)
- **Observabilidade:** Sentry, PostHog, Langfuse, Axiom
- **Infra:** Vercel (web), Railway/Fly.io (serviços), Cloudflare R2 (storage de mídia pesada)

**Importante:** se for desviar do stack, abrir um ADR em `docs/architecture/decisions/`.

## 🎨 Princípios de UI/UX (não-negociáveis)

- **Apple-like polish:** clareza, fluidez, hierarquia, sem aparência de admin/ERP
- **Tipografia impecável:** Inter ou SF Pro inspired, escala consistente, tracking ajustado
- **Espaçamento generoso:** densidade controlada, breathing room
- **Microinterações com Framer Motion:** entradas suaves, feedbacks discretos, nunca exibicionistas
- **Hierarquia forte:** o usuário sempre sabe onde olhar primeiro
- **Sem ícones genéricos do Lucide soltos** — combine com tipografia e estado
- **Dark mode primeiro** (operação noturna é comum), light mode polido
- **Componentes shadcn são ponto de partida, não destino** — sempre customizar

## 🤖 Princípios da IA no produto

- IA é um **agente persistente** com estado, não um chat stateless
- Todo turn da IA passa por LangGraph com checkpointing
- HITL (human-in-the-loop) deve ser um **estado nativo** do grafo, não exception
- Sempre logar prompts/respostas no Langfuse
- RAG sobre empreendimentos: embeddings em pgvector, chunks de 500 tokens com overlap
- IA deve "saber que não sabe" — pedir ajuda humana quando confidence < threshold

## 🗂️ Convenções de código

- TypeScript strict, sem `any` (use `unknown` quando precisar)
- Server Components por padrão, Client Components apenas quando necessário
- Server Actions para mutations
- Não use ORMs pesados — `@supabase/supabase-js` direto, com tipos gerados via `supabase gen types`
- Schemas com Zod em todo limite (input do user, resposta da IA, webhook)
- Erros de domínio com classes nomeadas (`LeadNotFoundError`), não strings
- Nomes em **inglês** no código, **português** na UI

## 📁 Estrutura de pastas (alvo)

```
blackhaus/
├── apps/
│   ├── web/                    # Next.js 15
│   └── ai/                     # LangGraph Python service
├── packages/
│   ├── ui/                     # Design system compartilhado
│   ├── db/                     # Tipos Supabase, queries
│   └── shared/                 # Tipos, schemas Zod, constantes
├── services/
│   ├── whatsapp-gateway/       # Evolution API integration
│   ├── ingest-worker/          # PDFs → chunks → embeddings
│   └── inngest-jobs/           # Workflows duráveis
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── docs/
└── ...
```

## 🧪 Definition of Done por feature

Para considerar uma feature completa:
- [ ] Funciona end-to-end no happy path
- [ ] Estados de loading, error, empty cobertos
- [ ] Acessível (teclado, screen reader, contraste)
- [ ] Responsivo (mobile, tablet, desktop)
- [ ] Logado em Sentry/Langfuse onde apropriado
- [ ] Schema/migration aplicada e tipos regenerados
- [ ] STATE.md atualizado

## 🚫 O que NÃO fazer

- Não criar arquivos `.md` de "summary", "analysis", "decisions" sem o usuário pedir
- Não usar emojis em código ou UI a menos que pedido
- Não adicionar dependências sem justificar (cada dep aumenta superfície)
- Não criar abstrações antecipadas — três usos similares é melhor que uma abstração prematura
- Não refatorar fora do escopo da tarefa
- Não usar bibliotecas de "admin template" (Tremor, Mantine, AntD) — não combina com a estética alvo
- Não escrever testes para tudo — foque nos caminhos críticos (IA, agendamento, billing futuro)

## 🗣️ Idioma

- **Conversa com o usuário:** Português
- **Documentação:** Português
- **Código (variáveis, funções, tipos):** Inglês
- **UI exibida ao usuário final:** Português (i18n decidido depois — ver STATE.md)
- **Commits:** Português é OK, padrão Conventional Commits

## 🔄 Fluxo de trabalho de cada sessão

1. Ler STATE.md
2. Ler milestone ativo
3. Confirmar próximo passo com o usuário (a menos que esteja claríssimo)
4. Executar a tarefa
5. Atualizar checklist do milestone
6. Atualizar STATE.md
7. Resumir em 1-2 frases o que ficou pronto

## 🔐 Segurança

- Multi-tenant via RLS desde o dia 1 — todo SELECT/INSERT/UPDATE filtra por `organization_id`
- Secrets em `.env.local` (nunca commitar), usar `vercel env` em produção
- Inputs do WhatsApp são **untrusted** — sanitizar antes de mandar para LLM
- Prompt injection é risco real — usar instruções claras e validar saídas estruturadas
