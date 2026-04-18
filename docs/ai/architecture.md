# Arquitetura de IA — Blackhaus

> Como a IA participa do fluxo. LangGraph + Claude + RAG + HITL.

---

## Princípios

1. **A IA é um membro da equipe, não um chatbot.** Tem estado, memória, ferramentas, e sabe pedir ajuda.
2. **Sempre observável.** Todo turn vai para Langfuse com input, output, custo, latência.
3. **Confidence-aware.** A IA tem que saber quando não sabe e escalar.
4. **Side-effects controlados.** Toda ação com efeito real (mandar mensagem, agendar visita) passa por gates explícitos.
5. **Determinismo onde possível.** Use Haiku + JSON schema para classificação; Sonnet apenas para conversa.

---

## Modelos

| Tarefa | Modelo | Por quê |
|--------|--------|---------|
| Atendimento conversacional | **Claude Sonnet 4.6** | Melhor qualidade em PT-BR, raciocínio comercial |
| Classificação de intenção, roteamento | **Claude Haiku 4.5** | Rápido, barato, suficiente |
| Extração estruturada (qualificação) | **Claude Haiku 4.5** | Com JSON mode |
| Resumo de conversa | **Claude Haiku 4.5** | Suficiente para summarization |
| RAG sobre empreendimento (final answer) | **Claude Sonnet 4.6** | Precisa raciocinar sobre múltiplos chunks |
| Embedding | **OpenAI `text-embedding-3-small`** (1536 dim) | Custo baixo, ótima qualidade em PT-BR. Upgrade para `large` (3072) se precisão exigir |

**Prompt caching obrigatório** em conversas longas — reduz custo em 90%+.

---

## Grafo principal (LangGraph)

```
            ┌────────────────┐
            │  Mensagem in   │
            └────────┬───────┘
                     ▼
            ┌────────────────┐
            │  classify      │  ← Haiku: intenção, urgência, idioma
            └────────┬───────┘
                     ▼
        ┌────────────┴───────────┐
        │ é mensagem de produto? │
        └────────────┬───────────┘
                     ▼
       ┌─────────────┴─────────────┐
       │  yes                      │  no
       ▼                           ▼
┌─────────────┐            ┌──────────────┐
│   rag       │            │  qualify     │  ← extrai dados
│ (busca em   │            │              │
│  pgvector)  │            └──────┬───────┘
└──────┬──────┘                   │
       └──────────┬────────────────┘
                  ▼
         ┌───────────────┐
         │  draft_reply  │  ← Sonnet, com tools
         └────────┬──────┘
                  ▼
       ┌──────────┴──────────┐
       │  confidence check    │
       └──────────┬──────────┘
                  ▼
         ┌────────┴───────┐
         │ confidence ok? │
         └────────┬───────┘
                  ▼
       ┌──────────┴──────────┐
       │ yes                 │ no
       ▼                     ▼
┌─────────────┐      ┌────────────────┐
│  send       │      │  hitl_request  │  ← grava em hitl_request, espera humano
└──────┬──────┘      └────────┬───────┘
       │                      │
       │              ┌───────┴────────┐
       │              │ humano aprova? │
       │              └───────┬────────┘
       │                      ▼
       │             ┌────────┴───────┐
       │             │ yes            │ no (humano assume)
       │             ▼                ▼
       │       ┌────────┐      ┌────────────┐
       │       │ send   │      │ handoff    │
       │       └───┬────┘      └─────┬──────┘
       │           │                 │
       └───────────┴─────────────────┘
                   ▼
            ┌────────────┐
            │  log/save  │
            └────────────┘
```

---

## Tools que a IA pode chamar

```
search_property_knowledge(property_id, query)
    → busca em pgvector + faqs do empreendimento

list_properties(filters)
    → lista empreendimentos da org com filtros

check_broker_availability(broker_id, window)
    → checa agenda do corretor

propose_appointment(lead_id, broker_id, property_id, slot)
    → cria appointment com status pending; manda confirmação

update_lead_qualification(lead_id, fields)
    → atualiza budget, horizon, interests, objections

request_human_help(reason, proposal?)
    → cria hitl_request

mark_lead_temperature(lead_id, temperature)
    → atualiza temperature

snooze_followup(lead_id, until)
    → reagenda próximo follow-up
```

Toda tool é validada com Zod schema antes de executar.

---

## RAG sobre empreendimentos

### Ingestão (worker assíncrono)

```
1. Upload de PDF → property_document (status: pending)
2. Worker pega job (Inngest)
3. Parse com LlamaParse / Unstructured
   → texto + tabelas + headings
4. Chunking semântico (~500 tokens, overlap 50)
5. Para cada chunk:
   - Embedding (OpenAI text-embedding-3-small)
   - Insert em property_chunk
6. Atualiza document.status = ready
```

### Retrieval

```python
def search_property_knowledge(property_id: str, query: str, k: int = 6):
    query_emb = embed(query)

    # 1. Busca FAQ exato (boost)
    faqs = match_faqs(property_id, query, threshold=0.85)

    # 2. Busca em chunks
    chunks = pgvector_search(
        property_id=property_id,
        embedding=query_emb,
        limit=k,
        threshold=0.7
    )

    # 3. Re-rank (opcional, com Cohere ou Voyage rerank)
    return rerank(query, faqs + chunks)[:k]
```

### Resposta

A IA recebe os chunks como contexto + instruções para:
- Citar fonte (qual documento, qual seção)
- Dizer "não tenho essa info" se chunks não cobrirem
- Nunca inventar números (preço, m², prazo)

---

## Human-in-the-loop (HITL)

### Quando a IA pede ajuda

1. Confidence < threshold (ex: 0.7) na resposta
2. Pergunta sobre dado que não está na base (knowledge gap)
3. Cliente quer fazer proposta / negociar valor
4. Cliente demonstra desinteresse claro (lost?)
5. Cliente menciona objeção complexa (jurídica, financiamento específico)
6. Conversa passou X turns sem progresso

### Fluxo HITL

1. Grafo grava `hitl_request` com `proposal` (resposta sugerida) e `reason`
2. Notifica corretor responsável (in-app + push)
3. Corretor abre painel HITL no inbox
4. Opções:
   - **Aprovar** → IA envia a resposta proposta
   - **Editar e enviar** → corretor ajusta, IA envia
   - **Assumir** → IA pausa, corretor responde diretamente
5. `hitl_request.status` atualiza, grafo retoma ou para

---

## Memória da IA

Três níveis:

1. **Curto prazo (turn-level):** mensagens recentes da conversa (últimas N)
2. **Médio prazo (conversa):** resumo automático + extração de fatos (`lead.objections`, `lead.interests`)
3. **Longo prazo (org-level):** base de conhecimento dos empreendimentos + FAQs

Não temos "memória cross-conversation por enquanto" — cada lead é uma conversa.

---

## Observabilidade

- **Langfuse:** tracing por `ai_run.id`, com prompt, output, custo, latência
- **Avaliações automáticas:** sample de 5% das respostas avaliadas com LLM-as-judge (helpfulness, accuracy, tone)
- **Feedback humano:** corretor pode dar 👍 / 👎 em respostas da IA — alimenta base de avaliação
- **Knowledge gaps:** automaticamente registrados em `ai_knowledge_gap` para revisão

---

## Segurança

- **Sanitização de input:** mensagens do WhatsApp passam por validação básica antes de ir para o LLM
- **Prompt injection:** uso de instruções claras + validação estruturada das saídas
- **Rate limiting:** por número de telefone, por org
- **Allowlist de tools:** tools são whitelisted no grafo, nada de execução arbitrária
- **PII:** logs do Langfuse podem mascarar telefone/email (configurável)
