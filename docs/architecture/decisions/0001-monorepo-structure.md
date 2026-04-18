# ADR-0001: Estrutura monorepo com pnpm workspaces

**Status:** accepted
**Data:** 2026-04-18
**Decisores:** Eros, Claude

## Contexto

Blackhaus tem múltiplos serviços que compartilham tipos e schemas:
- App web (Next.js / TypeScript)
- Serviço de IA (Python / LangGraph)
- Workers (TypeScript / Inngest)
- Gateway WhatsApp (TypeScript)
- Pacote de design system reutilizável

Compartilhar tipos entre Next.js, workers e o gateway é frequente. Repositórios separados causariam atrito de versionamento.

## Decisão

Adotar **monorepo** usando **pnpm workspaces** + **Turborepo** para cache de build.

Estrutura:
```
blackhaus/
├── apps/
│   ├── web/                # Next.js 15
│   └── ai/                 # Python — LangGraph (NÃO faz parte do workspace pnpm)
├── packages/
│   ├── ui/                 # Design system
│   ├── db/                 # Tipos Supabase + queries
│   └── shared/             # Schemas Zod, tipos, constantes
├── services/
│   ├── whatsapp-gateway/
│   ├── ingest-worker/
│   └── inngest-jobs/
└── supabase/
```

O serviço Python (`apps/ai`) é gerenciado separadamente com `uv` ou `poetry` — convive no monorepo mas não é parte do workspace pnpm.

## Consequências

### Positivas
- Tipos e schemas compartilhados sem publicar pacotes
- Refatorações cross-package em uma PR
- Cache de build via Turborepo
- Onboarding mais simples (um clone)

### Negativas
- Builds CI mais complexas (precisa filtrar por package alterado)
- Repo pode ficar grande
- Python convivendo com TS exige disciplina

### Neutras
- Deploy continua independente por app/serviço

## Alternativas consideradas

### Polyrepo
Cada serviço em seu repo. Rejeitado: tipos compartilhados ficam custosos de manter.

### Nx
Mais opinativo que Turborepo, melhor para monorepos muito grandes. Para nosso porte, Turborepo basta e tem DX mais leve.
