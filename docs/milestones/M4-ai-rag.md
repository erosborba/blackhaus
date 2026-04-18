# M4 — IA atendente + RAG de empreendimentos

**Status:** ⚪ Não iniciado
**Pré-requisito:** M3 completo
**Objetivo:** Ingerir PDFs/materiais de empreendimentos, base consultável por IA, IA que atende leads novos, qualifica e roteia para humano quando preciso.

---

## Critério de "pronto"

- [ ] Operação faz upload de PDF de um empreendimento → vira chunks vetorizados
- [ ] Lead novo manda mensagem → IA responde usando RAG
- [ ] IA qualifica (extrai budget, horizon, interesses)
- [ ] IA detecta quando não sabe e pede ajuda humana (cria HITL request)
- [ ] Corretor pode pausar/retomar IA na conversa
- [ ] Toda interação da IA é observável no Langfuse
- [ ] Custo por conversa rastreado

---

## Tarefas

### 1. Serviço LangGraph Python
- [ ] `apps/ai/` com Python 3.12, uv ou poetry
- [ ] FastAPI expondo `POST /run` (recebe message, retorna decisão)
- [ ] LangGraph com checkpointing em Postgres (mesma DB do app)
- [ ] Conexão com Anthropic SDK (Sonnet 4.6 + Haiku 4.5)
- [ ] Prompt caching configurado
- [ ] Deploy em Railway

### 2. Ingestão de empreendimentos
- [ ] Página `/empreendimentos/[id]/documentos`
- [ ] Upload de PDF → cria `property_document` com status `pending`
- [ ] Job Inngest `ingest-document`:
  - Baixa arquivo
  - Parse com LlamaParse ou Unstructured
  - Chunking semântico (~500 tokens, overlap 50)
  - Embed com Voyage 3
  - Insert em `property_chunk`
  - Atualiza `document.status = ready`
- [ ] UI mostra progresso da ingestão
- [ ] Botão "reprocessar" se falhar

### 3. Cadastro de empreendimentos
- [ ] Página `/empreendimentos` — grid premium
- [ ] Página `/empreendimentos/[id]` — detalhe completo
- [ ] Form de criação/edição:
  - dados básicos (nome, slug, status, endereço)
  - tipologias
  - faixa de preço, prazos
  - galeria
  - diferenciais
  - FAQs
- [ ] Upload de imagens em Supabase Storage / Cloudflare R2

### 4. Tools da IA (MVP)
Implementar em Python e expor ao LangGraph:
- [ ] `search_property_knowledge(property_id, query)`
- [ ] `list_properties(filters)`
- [ ] `update_lead_qualification(lead_id, fields)`
- [ ] `mark_lead_temperature(lead_id, temperature)`
- [ ] `request_human_help(reason, proposal)`

### 5. Grafo principal de conversa
- [ ] Node `classify` — Haiku para intenção + idioma
- [ ] Node `identify_property` — qual empreendimento o lead pergunta
- [ ] Node `rag` — busca em pgvector
- [ ] Node `qualify` — extrai dados do lead
- [ ] Node `draft_reply` — Sonnet com tools
- [ ] Node `confidence_check` — confidence < 0.7 → HITL
- [ ] Node `send` — chama gateway WhatsApp
- [ ] Node `log` — grava em `ai_run`, `lead_event`, Langfuse

### 6. Conexão inbox ↔ IA
- [ ] Quando mensagem entra:
  - se `conversation.assignee_type = 'ai'` e `ai_state = 'active'` → dispara LangGraph
  - senão, só registra
- [ ] UI do inbox mostra "IA está pensando..." quando run em progresso
- [ ] Botão `Pausar IA` / `Retomar IA` na thread
- [ ] `Assumir conversa` (humano takeover) → seta `ai_state = 'paused'`

### 7. HITL básico (revisão completa em M7)
- [ ] Quando IA cria `hitl_request`:
  - notifica corretor responsável (in-app)
  - mostra badge na conversa
  - na thread, aparece card discreto "IA quer enviar: [proposta]" com botões Aprovar / Editar / Assumir

### 8. Observabilidade
- [ ] Langfuse SDK no serviço Python
- [ ] Cada `ai_run` linkado a `langfuse_trace_id`
- [ ] Painel do dev: ver traces no Langfuse
- [ ] Custo por conversa visível no perfil do lead

### 9. Sistema prompt
- [ ] Sistema prompt curado em `apps/ai/prompts/`
- [ ] Versionado, com variantes por org (futuro)
- [ ] Tom: caloroso, profissional, claro, brasileiro

---

## Entregável

Demo: lead novo manda "queria saber sobre o [empreendimento X]" → IA responde com base no PDF carregado, qualifica, marca temperatura, e se não souber, pede ajuda. Corretor vê tudo em tempo real.

---

## Notas

- Esta é a etapa mais arriscada do projeto. Reservar tempo para iteração no prompt.
- Não tentar perfeição na IA — atingir "boa o suficiente para 80% dos casos" e deixar HITL cobrir o resto.
- Avaliação manual de 50 conversas reais antes de considerar pronto.
