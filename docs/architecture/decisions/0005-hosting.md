# ADR-0005: Hospedagem — Vercel (web) + Railway (serviços)

**Status:** accepted
**Data:** 2026-04-18
**Decisores:** Eros, Claude

## Contexto

Blackhaus tem múltiplos componentes que precisam de hosting:
- App web Next.js 15 (SSR + Server Actions + Realtime client)
- Serviço de IA Python LangGraph (FastAPI + Postgres checkpoint)
- WhatsApp Gateway (Node + Evolution API integration)
- Workers Inngest (jobs duráveis)
- Postgres + Storage (Supabase)

Critérios:
- Custo inicial baixo (MVP)
- DX excelente (deploy via Git, logs, secrets)
- Escala vertical sem reescrever
- Observabilidade integrada

## Decisão

| Componente | Hosting | Por quê |
|------------|---------|---------|
| **Web (Next.js)** | **Vercel** | Otimizado nativamente para Next.js 15, edge, ISR, RSC |
| **AI service (Python)** | **Railway** | Docker simples, deploy via Git, bom para serviços long-running |
| **WhatsApp Gateway** | **Railway** | Mesma razão; Evolution API roda em Docker |
| **Inngest workers** | **Vercel Functions** | Inngest tem integração nativa com Vercel; usar functions HTTP |
| **Postgres + Auth + Storage + Realtime** | **Supabase** (cloud) | Já decidido — gerencia tudo |
| **Storage de mídia pesada (futuro)** | **Cloudflare R2** | Egress grátis, mais barato que S3 para fotos/vídeos de empreendimentos |
| **Cache/Rate limit (futuro)** | **Upstash Redis** | Serverless Redis, free tier generoso |

## Consequências

### Positivas
- Cada componente no provider que melhor o atende
- Custo inicial: ~$20-40/mês (Vercel hobby + Railway starter + Supabase free)
- Deploy via Git em todos os componentes
- Secrets via UI, sem precisar de Vault no início
- Monitoring integrado em cada plataforma

### Negativas
- 3 painéis para acompanhar (Vercel, Railway, Supabase) — mitigação: tudo enviando para Sentry/Axiom
- Comunicação inter-serviços passa pela internet pública (mitigação: bearer tokens + rate limit)
- Vendor lock-in moderado (mitigação: tudo é Docker/Postgres padrão, migrável)

### Neutras
- Logs em providers diferentes — usar Axiom/BetterStack para centralizar

## Alternativas consideradas

### Tudo no Railway
Funciona, mas Vercel para Next.js 15 é objetivamente melhor (preview deploys, edge cache, image optimization). **Razão de não escolher:** abrir mão de features Next.js otimizadas para "tudo num lugar" não compensa.

### Tudo na AWS (ECS + RDS + S3)
Mais controle, infra "enterprise". **Razão de não escolher:** sobrecarga operacional altíssima para MVP. Cada hora gasta em IaC é hora não gasta em produto.

### Fly.io ao invés de Railway
Fly.io tem proximidade ao usuário (edge), Railway tem DX mais simples. **Razão de não escolher Fly:** complexidade de regions e volumes não justificada agora; Railway é "click and deploy".

### Supabase self-hosted
Reduz custo em escala. **Razão de não escolher:** cedo demais. Cloud Supabase está R$ ok até dezenas de milhares de users.

## Custos estimados (MVP, primeiros 6 meses)

| Item | Custo/mês |
|------|-----------|
| Vercel (Pro) | $20 |
| Railway (AI service, ~512MB) | $5-10 |
| Railway (WhatsApp gateway, ~512MB) | $5-10 |
| Supabase (Pro) | $25 |
| Inngest (Hobby) | $0 |
| Sentry, PostHog, Langfuse (free tiers) | $0 |
| Anthropic API (Sonnet + Haiku) | $50-200 (variável) |
| OpenAI embeddings | $5-20 |
| **Total** | **~$110-285/mês** |

Aceitável para validar produto.

## Estrutura de deploys

```
                ┌─────────────────────────┐
                │  Vercel — Next.js 15    │  ← deploy: vercel.com (auto via Git)
                └────────┬────────────────┘
                         │ HTTP
            ┌────────────┼─────────────┐
            ▼            ▼             ▼
   ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
   │ Supabase    │ │ AI Service  │ │ WA Gateway  │
   │  (cloud)    │ │ (Railway)   │ │ (Railway)   │
   └─────────────┘ └──────┬──────┘ └──────┬──────┘
                          │                │
                          ▼                ▼
                ┌─────────────────────────────┐
                │   Inngest (cloud)           │
                │   functions em Vercel       │
                └─────────────────────────────┘
```
