# ADR-0004: OpenAI text-embedding-3-small para embeddings

**Status:** accepted
**Data:** 2026-04-18
**Decisores:** Eros, Claude

## Contexto

RAG sobre empreendimentos exige embeddings de qualidade em PT-BR. Opções consideradas:

- **OpenAI text-embedding-3-small** (1536 dim) — barato, ótima qualidade, padrão da indústria
- **OpenAI text-embedding-3-large** (3072 dim) — mais preciso, mais caro, dim dobrado
- **Voyage 3** (1024 dim) — boa performance multilíngue, mas dependência adicional
- **Cohere embed-multilingual-v3** — boa qualidade mas custo similar à OpenAI

## Decisão

Adotar **OpenAI `text-embedding-3-small`** (1536 dim) como embedding model padrão.

Coluna no Postgres: `vector(1536)`.

## Consequências

### Positivas
- Custo muito baixo: $0.02 / 1M tokens
- Qualidade excelente em PT-BR (testado em benchmarks públicos e na prática)
- API estável, latência baixa
- Mesmo provedor que poderíamos usar para outras coisas se preciso (consolida billing)
- 1536 dim cabe confortavelmente em pgvector com índice HNSW

### Negativas
- Dependência da OpenAI (mitigação: trocar provider é localizado em uma função)
- 1536 dim é menor que `large` (3072) — perde algum recall em casos extremos

### Neutras
- Pode ser substituído por `large` no futuro com re-embedding (caro, mas factível)

## Alternativas consideradas

### Voyage 3
Boa qualidade mas adiciona um vendor a mais (Anthropic embeddings ainda não existem em produção GA, então Voyage seria escolha "Anthropic-friendly"). Custo similar. **Razão de não escolher:** Anthropic é o vendor da LLM, OpenAI já fica no stack para fallback eventual; consolidar embeddings na OpenAI simplifica vendor-management.

### text-embedding-3-large
Mais caro (~6x) e dobra dimensão (impacta storage e índices). **Razão de não escolher:** ganho marginal de qualidade não justifica custo no MVP. Pode ser upgrade futuro.

### Modelos open-source (BGE, E5, multilingual-e5-large)
Self-hosted é complexidade extra. **Razão de não escolher:** queremos focar em produto, não em infra de inferência.

## Migração futura

Se precisarmos trocar (ex: para `large` ou outro provider):

1. Adicionar nova coluna `embedding_v2 vector(N)`
2. Re-embedar gradualmente em background
3. Switch da query para a nova coluna
4. Drop da antiga

Custo de re-embedding com 1M chunks @ small: ~$5. Com large: ~$30. Aceitável.
