# ADR-0003: LangGraph em Python como microserviço separado

**Status:** accepted
**Data:** 2026-04-18
**Decisores:** Eros, Claude

## Contexto

A IA é peça central do produto: orquestra atendimento, qualificação, RAG, HITL e tools. Precisa de:
- Grafos com estado e checkpointing
- Human-in-the-loop nativo
- Observabilidade (Langfuse)
- Parsing de PDFs imobiliários (memoriais, tabelas, plantas)

Duas opções para a stack do serviço de IA:

1. **LangGraph Python (microserviço separado)** — versão principal e mais madura
2. **LangGraph.js (mesmo monorepo TS)** — uma stack só, menos moving parts

## Decisão

Adotar **LangGraph Python** como microserviço separado em `apps/ai/`, comunicando com a app Next.js via HTTP.

## Consequências

### Positivas
- Ecossistema IA Python é muito mais maduro:
  - LangGraph features chegam primeiro (HITL, checkpointing, subgraphs)
  - Unstructured / LlamaParse para PDFs imobiliários
  - Frameworks de avaliação (Ragas, DeepEval)
  - SDK Anthropic Python tem suporte mais completo a features novas
- Isolamento: serviço de IA pode ser escalado/reiniciado independente do web
- Time pode evoluir IA sem tocar no frontend

### Negativas
- Dois ecossistemas (TS + Python) — onboarding um pouco mais pesado
- Comunicação via HTTP adiciona latência (mitigação: serviço no mesmo provider/região)
- Tipos compartilhados entre TS e Python exigem disciplina (Zod schemas → JSON schemas → Pydantic)

### Neutras
- Deploy independente em Railway via Docker

## Alternativas consideradas

### LangGraph.js no monorepo
Rejeitada: LangGraph.js está atrás em features e maturidade. HITL e checkpointing menos polidos. Parsing de PDFs em JS exige chamadas externas (LlamaParse Cloud) ao invés de bibliotecas locais. O ganho de "uma stack só" não compensa as limitações.

### Mastra (TS-native AI framework)
Rejeitada: framework novo, menos provado, sem o conceito de grafo com estado que precisamos para HITL.

### Inngest com IA inline (sem LangGraph)
Rejeitada: Inngest é ótimo para workflows duráveis, mas conversação multi-turn com checkpointing é exatamente o que LangGraph resolve. Combinaríamos os dois mal.

## Implementação

```
apps/ai/
├── pyproject.toml          # uv
├── src/
│   ├── main.py             # FastAPI
│   ├── graphs/             # grafos LangGraph
│   ├── tools/              # tools que a IA chama
│   ├── prompts/            # system prompts versionados
│   └── ingestion/          # parse + chunk + embed
└── Dockerfile
```

Endpoint principal: `POST /run` (recebe mensagem, retorna decisão).

Comunicação com Next.js:
- Next.js → AI: HTTP com bearer token
- AI → Next.js: webhook callback ou via Inngest
- Estado compartilhado: Postgres (mesma DB, schemas separados se preciso)

## Decisões dependentes

- Versão Python: **3.12+**
- Gerenciador: **uv** (mais rápido que poetry/pip)
- Web framework: **FastAPI** (padrão, async, OpenAPI auto)
- Validação: **Pydantic v2**
- Hosting: **Railway** (Docker)
