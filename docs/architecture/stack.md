# Stack técnico — Blackhaus

> Documento vivo. Mudanças significativas devem virar ADR em `decisions/`.

---

## Visão geral

```
┌─────────────────────────────────────────────────────────────┐
│                         USUÁRIO                              │
│              (Corretor / Gestor / Admin)                     │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  Next.js 15 (Vercel)                         │
│   App Router · React 19 · Tailwind v4 · shadcn customizado  │
│   Server Components · Server Actions · TanStack Query        │
└──────┬─────────────────────────────────────────┬────────────┘
       │                                         │
       ▼                                         ▼
┌──────────────────┐                  ┌─────────────────────────┐
│    Supabase      │                  │   Inngest (workflows)    │
│  Postgres + RLS  │                  │  Follow-ups · Schedules  │
│  Auth · Storage  │                  │  Retentativas · Crons    │
│  Realtime        │                  └──────────┬──────────────┘
│  pgvector        │                             │
└────────┬─────────┘                             │
         │                                       ▼
         │                       ┌──────────────────────────────┐
         │                       │  LangGraph Service (Python)   │
         │                       │  Orquestração IA + HITL       │
         │                       │  Checkpoint em Postgres       │
         │                       │  Anthropic Claude Sonnet 4.6  │
         │                       └──────────┬───────────────────┘
         │                                  │
         ▼                                  ▼
┌──────────────────┐              ┌────────────────────────────┐
│ Ingest Worker    │              │  WhatsApp Gateway          │
│ PDFs → chunks →  │              │  Evolution API (MVP)       │
│ embeddings       │              │  → WA Cloud API (prod)     │
│ (Voyage / OAI)   │              └────────────────────────────┘
└──────────────────┘

Observabilidade transversal:
  • Sentry (erros)  • PostHog (produto)  • Langfuse (IA)  • Axiom (logs)
```

---

## Camada por camada

### Frontend

| Tech | Por quê |
|------|---------|
| **Next.js 15 (App Router)** | SSR + Server Actions + RSC = menos JS no cliente, melhor UX |
| **React 19** | Actions, useOptimistic, melhor concorrência |
| **TypeScript strict** | Não-negociável em produto deste porte |
| **Tailwind v4** | Velocidade + consistência via design tokens |
| **shadcn/ui (customizado)** | Base acessível; customização pesada para fugir do "look genérico" |
| **Framer Motion** | Microinterações são parte do produto premium |
| **TanStack Query** | Cache + invalidação + realtime sync |
| **Zustand** | Estado de UI (modais, painéis, seleção) — leve e sem boilerplate |
| **cmdk** | Command palette (⌘K) — esperado em produto premium |
| **Radix UI** | Acessibilidade (vem com shadcn) |
| **react-hook-form + Zod** | Forms tipadas, validação compartilhada com server |

### Backend / Dados

| Tech | Por quê |
|------|---------|
| **Supabase Postgres** | Postgres real, não DSL custom; pgvector incluído |
| **Supabase Auth** | OTP por WhatsApp/SMS, magic links, OAuth — pronto |
| **Supabase Realtime** | Inbox ao vivo sem reinventar WebSocket |
| **Supabase Storage** | PDFs, fotos de empreendimentos, mídia de WhatsApp |
| **Row Level Security** | Multi-tenant seguro por padrão |
| **pgvector** | RAG sem DB vetorial extra |

### IA

| Tech | Por quê |
|------|---------|
| **Claude Sonnet 4.6** | Melhor qualidade em PT-BR para conversa e raciocínio comercial |
| **Claude Haiku 4.5** | Classificação, roteamento, extração — barato e rápido |
| **LangGraph (Python)** | Grafos com estado, checkpointing, HITL nativo |
| **Anthropic SDK + prompt caching** | Reduz custo significativamente para conversas longas |
| **OpenAI `text-embedding-3-small`** (1536 dim) | Custo baixo, ótima qualidade em PT-BR. Migrar para `large` (3072) só se precisão exigir |
| **Unstructured.io / LlamaParse** | Parsing de PDFs imobiliários (tabelas, plantas) |
| **Langfuse** | Observabilidade de prompts (rastros, custos, qualidade) |

### WhatsApp

**Decisão:** Evolution API em todas as fases (incluindo produção). Cloud API só será considerada se acontecer ban recorrente ou exigência de cliente enterprise.

| Tech | Por quê |
|------|---------|
| **Evolution API** | Rápido, padrão BR, baixo custo, sem aprovação Meta, sem janela de 24h, sem custo por mensagem template |

### Workflows / Jobs

| Tech | Por quê |
|------|---------|
| **Inngest** | Jobs duráveis, schedules, retentativas, observabilidade — DX excelente |

Alternativa considerada: Trigger.dev (similar, mais novo). BullMQ + Redis (mais controle, mais código).

### Infra

| Camada | Tech |
|--------|------|
| Web | **Vercel** (Next.js otimizado) |
| Serviços Python (LangGraph, ingest worker) | **Railway** ou **Fly.io** |
| WhatsApp Gateway (Evolution) | **Railway** (Docker) |
| Storage de mídia pesada | **Cloudflare R2** (egress grátis) |
| Cache + filas Redis (se preciso) | **Upstash Redis** |
| DNS + CDN + WAF | **Cloudflare** |

### Observabilidade

| Tech | Para quê |
|------|----------|
| **Sentry** | Erros frontend + backend + source maps |
| **PostHog** | Eventos de produto, funis, feature flags, replays |
| **Langfuse** | Tracing de IA, custos, avaliações |
| **Axiom** ou **BetterStack** | Logs estruturados, queries SQL-like |

---

## Decisões pendentes (rastreadas em STATE.md)

1. WhatsApp Cloud API vs Evolution para produção
2. LangGraph como microserviço Python vs LangGraph.js no monorepo
3. Vercel + Railway separados vs tudo em Railway
4. Multi-tenant desde dia 1 ou single-tenant primeiro

---

## Não usamos (e por quê)

- **Prisma / Drizzle** — Supabase tem cliente tipado bom; ORM é overhead aqui
- **Mantine / AntD / Tremor** — não combinam com a estética premium alvo
- **NextAuth** — Supabase Auth é mais integrado
- **Pinecone / Weaviate** — pgvector resolve sem DB extra
- **OpenAI** como modelo principal — Claude tem vantagem em PT-BR e raciocínio
- **LangChain (puro)** — caixa-preta demais; preferimos Anthropic SDK direto + LangGraph para orquestração
