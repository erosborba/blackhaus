# Schema do banco — Blackhaus

> Postgres (Supabase). Multi-tenant via RLS por `organization_id`. SQL canônico em `supabase/migrations/` (criado em M0).

---

## Convenções

- Todas as tabelas têm: `id uuid pk default gen_random_uuid()`, `created_at`, `updated_at`
- Toda tabela com escopo de tenant tem `organization_id uuid not null` + RLS
- Nomes em snake_case singular (`lead`, não `leads`)
- Timestamps em `timestamptz`
- Enums via tabelas de lookup (mais flexível que `CREATE TYPE`)
- Foreign keys com `on delete` explícito (cascade, set null, restrict — escolher)
- Índices em toda FK e em colunas filtráveis frequentes

---

## Núcleo de identidade

### organization
A organização (imobiliária). Tenant raiz.
- `name`, `slug`, `logo_url`, `timezone`, `settings jsonb`

### user_profile
Estende `auth.users` (Supabase Auth).
- `auth_user_id (fk)`, `name`, `avatar_url`, `phone`, `default_organization_id`

### organization_member
N:N entre user e organization, com role.
- `organization_id`, `user_id`, `role` (owner | manager | broker | operator)

---

## CRM

### lead
A pessoa interessada em um imóvel. Criada quando entra a primeira mensagem.
- `organization_id`, `name`, `phone`, `email`, `source` (whatsapp | site | indicacao | portal)
- `assigned_broker_id` (user)
- `stage_id` (pipeline_stage)
- `temperature` (cold | warm | hot | customer | lost)
- `score int` (0–100)
- `budget_min`, `budget_max`, `purchase_horizon_days`
- `objections jsonb`, `interests jsonb`
- `last_message_at`, `last_human_interaction_at`, `next_followup_at`

### pipeline_stage
Etapas do funil — configurável por organização.
- `organization_id`, `name`, `position`, `color`, `is_won`, `is_lost`

### lead_property
N:N entre lead e empreendimento (interesse explícito).
- `lead_id`, `property_id`, `interest_level`, `notes`

### lead_event
Timeline do lead (auditoria + UX).
- `lead_id`, `type` (message_in | message_out | stage_change | visit_scheduled | takeover | ai_action | note | followup_sent)
- `actor_type` (system | ai | user)
- `actor_id`
- `payload jsonb`

---

## Conversas

### conversation
Uma thread de conversa por lead + canal.
- `organization_id`, `lead_id`, `channel` (whatsapp | future...)
- `external_id` (id do chat no Evolution/WA)
- `status` (active | snoozed | archived)
- `assignee_type` (ai | human | unassigned)
- `assignee_user_id`
- `ai_state` (active | paused | handed_off)
- `last_message_at`, `unread_count`
- `summary text` (resumo automático mantido pela IA)

### message
Mensagem individual.
- `conversation_id`, `direction` (in | out)
- `sender_type` (lead | ai | user | system)
- `sender_user_id`
- `content` (text), `media_url`, `media_type`
- `external_id`, `external_status` (sent | delivered | read | failed)
- `metadata jsonb` (whatsapp metadata, IA reasoning, etc)

### message_reaction (futuro)
- emoji reactions, etc.

---

## Empreendimentos

### property
Empreendimento (lançamento).
- `organization_id`, `name`, `slug`, `developer` (incorporadora)
- `status` (lancamento | breve_lancamento | em_obra | pronto | entregue)
- `address jsonb` (rua, número, bairro, cidade, uf, cep, lat, lng)
- `delivery_date`, `launch_date`
- `description`, `differentials jsonb`
- `cover_image_url`, `gallery jsonb`
- `price_min`, `price_max`
- `metadata jsonb`

### property_unit_type
Tipologias.
- `property_id`, `name` (ex: "2 dormitórios"), `area_min`, `area_max`, `bedrooms`, `bathrooms`, `parking_spots`, `price_min`, `price_max`, `floor_plan_url`

### property_document
PDFs, memoriais, tabelas.
- `property_id`, `title`, `kind` (memorial | tabela_precos | book | planta | outros)
- `file_url`, `file_size`, `mime_type`
- `ingested_at`, `ingest_status` (pending | processing | ready | failed)

### property_chunk
Chunks vetorizados para RAG.
- `property_id`, `document_id` (nullable — alguns chunks vêm de campos diretos)
- `content text`
- `embedding vector(1536)` (OpenAI text-embedding-3-small)
- `metadata jsonb` (page, section, chunk_index)
- Index: `ivfflat` ou `hnsw` em `embedding`

### property_faq
Perguntas frequentes curadas (preferidas em RAG).
- `property_id`, `question`, `answer`, `tags jsonb`

---

## Agenda

### appointment
Compromisso (visita, call, retorno).
- `organization_id`, `lead_id`, `broker_id`, `property_id` (nullable)
- `kind` (visit | call | followup | meeting)
- `status` (pending | confirmed | rescheduled | cancelled | completed | no_show)
- `scheduled_at`, `duration_minutes`
- `location` (jsonb — pode ser endereço, link de call, etc)
- `notes`, `outcome_notes`
- `created_by` (user | ai | system), `created_by_id`

### appointment_reminder
Lembretes a enviar.
- `appointment_id`, `send_at`, `channel`, `sent_at`, `status`

---

## IA & HITL

### ai_run
Cada execução do grafo LangGraph.
- `organization_id`, `conversation_id`, `lead_id`
- `graph_name`, `thread_id` (checkpoint LangGraph)
- `status` (running | waiting_human | completed | failed)
- `input jsonb`, `output jsonb`
- `started_at`, `ended_at`
- `langfuse_trace_id`

### hitl_request
Pedido de revisão humana feito pela IA.
- `ai_run_id`, `conversation_id`, `lead_id`
- `kind` (approve_response | clarify | escalate | confirm_action)
- `proposal jsonb` (o que a IA quer fazer)
- `reason text` (por que precisa de humano)
- `status` (pending | approved | rejected | edited)
- `resolved_by_user_id`, `resolved_at`, `resolution jsonb`

### ai_knowledge_gap
Quando a IA detecta que não sabe algo — alimenta a base de conhecimento.
- `organization_id`, `property_id` (nullable)
- `question`, `context`, `seen_count`, `first_seen_at`, `last_seen_at`, `resolved_at`

---

## Automações

### automation
Definição de uma automação (sequência de follow-up, regra de roteamento, etc.).
- `organization_id`, `name`, `kind` (followup_sequence | routing_rule | escalation)
- `trigger jsonb`, `steps jsonb`, `enabled bool`

### automation_run
Execução de uma automação.
- `automation_id`, `lead_id`, `status`, `current_step`, `next_action_at`, `paused_at`

---

## Auditoria

### audit_log
Log estruturado de ações.
- `organization_id`, `actor_type`, `actor_id`, `action`, `resource_type`, `resource_id`, `payload jsonb`, `ip`, `user_agent`

---

## RLS — exemplo

```sql
-- Toda tabela com organization_id segue este padrão
alter table lead enable row level security;

create policy "members can read leads of their org"
on lead for select
using (
  organization_id in (
    select organization_id from organization_member
    where user_id = auth.uid()
  )
);

create policy "members can insert leads in their org"
on lead for insert
with check (
  organization_id in (
    select organization_id from organization_member
    where user_id = auth.uid()
  )
);

-- Update e delete análogos, com possível restrição extra por role.
```

---

## Observações

- **Soft delete:** considerar `deleted_at timestamptz` em `lead`, `conversation`, `property`. Decidir em M2.
- **Particionamento:** `message` e `lead_event` podem precisar particionamento por data quando crescer. Por enquanto, índices simples.
- **Full-text search:** adicionar `tsvector` em `lead.name`, `property.name`, `message.content` quando preciso.
- **Realtime:** habilitar publication em `conversation`, `message`, `appointment`, `lead` (campos selecionados).
