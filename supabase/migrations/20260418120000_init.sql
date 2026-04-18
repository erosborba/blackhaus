-- =============================================================================
-- Blackhaus — 001 init
-- Schema núcleo (M0 tarefa #4). Multi-tenant via RLS em policies (002).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Extensions
-- -----------------------------------------------------------------------------
create extension if not exists pgcrypto;
create extension if not exists vector;

-- -----------------------------------------------------------------------------
-- Utility: updated_at trigger
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Identidade
-- -----------------------------------------------------------------------------
create table public.organization (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  logo_url text,
  timezone text not null default 'America/Sao_Paulo',
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger trg_organization_updated_at
  before update on public.organization
  for each row execute function public.set_updated_at();

create table public.user_profile (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  name text not null,
  avatar_url text,
  phone text,
  default_organization_id uuid references public.organization(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_user_profile_default_org on public.user_profile(default_organization_id);
create trigger trg_user_profile_updated_at
  before update on public.user_profile
  for each row execute function public.set_updated_at();

create table public.organization_member (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  user_id uuid not null references public.user_profile(id) on delete cascade,
  role text not null check (role in ('owner','manager','broker','operator')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(organization_id, user_id)
);
create index idx_org_member_user on public.organization_member(user_id);
create index idx_org_member_org on public.organization_member(organization_id);
create trigger trg_org_member_updated_at
  before update on public.organization_member
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Helper: checa se o auth.uid() atual é membro de uma organization
-- Usado em todas as policies. SECURITY DEFINER evita recursão em RLS.
-- -----------------------------------------------------------------------------
create or replace function public.is_org_member(org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.organization_member om
    join public.user_profile up on up.id = om.user_id
    where om.organization_id = org_id
      and up.auth_user_id = auth.uid()
  );
$$;

create or replace function public.current_user_profile_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from public.user_profile where auth_user_id = auth.uid() limit 1;
$$;

-- -----------------------------------------------------------------------------
-- CRM
-- -----------------------------------------------------------------------------
create table public.pipeline_stage (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  name text not null,
  position int not null,
  color text,
  is_won boolean not null default false,
  is_lost boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(organization_id, position)
);
create index idx_pipeline_stage_org on public.pipeline_stage(organization_id);
create trigger trg_pipeline_stage_updated_at
  before update on public.pipeline_stage
  for each row execute function public.set_updated_at();

create table public.lead (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  name text,
  phone text,
  email text,
  source text check (source in ('whatsapp','site','indicacao','portal','outros')),
  assigned_broker_id uuid references public.user_profile(id) on delete set null,
  stage_id uuid references public.pipeline_stage(id) on delete set null,
  temperature text not null default 'cold' check (temperature in ('cold','warm','hot','customer','lost')),
  score int not null default 0 check (score between 0 and 100),
  budget_min numeric(14,2),
  budget_max numeric(14,2),
  purchase_horizon_days int,
  objections jsonb not null default '[]'::jsonb,
  interests jsonb not null default '[]'::jsonb,
  last_message_at timestamptz,
  last_human_interaction_at timestamptz,
  next_followup_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_lead_org on public.lead(organization_id);
create index idx_lead_stage on public.lead(stage_id);
create index idx_lead_broker on public.lead(assigned_broker_id);
create index idx_lead_phone on public.lead(organization_id, phone);
create index idx_lead_next_followup on public.lead(next_followup_at) where next_followup_at is not null;
create trigger trg_lead_updated_at
  before update on public.lead
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Empreendimentos (antes de lead_property por FK)
-- -----------------------------------------------------------------------------
create table public.property (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  name text not null,
  slug text not null,
  developer text,
  status text not null default 'lancamento' check (status in ('lancamento','breve_lancamento','em_obra','pronto','entregue')),
  address jsonb not null default '{}'::jsonb,
  delivery_date date,
  launch_date date,
  description text,
  differentials jsonb not null default '[]'::jsonb,
  cover_image_url text,
  gallery jsonb not null default '[]'::jsonb,
  price_min numeric(14,2),
  price_max numeric(14,2),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(organization_id, slug)
);
create index idx_property_org on public.property(organization_id);
create index idx_property_status on public.property(organization_id, status);
create trigger trg_property_updated_at
  before update on public.property
  for each row execute function public.set_updated_at();

create table public.property_unit_type (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.property(id) on delete cascade,
  name text not null,
  area_min numeric(8,2),
  area_max numeric(8,2),
  bedrooms int,
  bathrooms int,
  parking_spots int,
  price_min numeric(14,2),
  price_max numeric(14,2),
  floor_plan_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_property_unit_type_property on public.property_unit_type(property_id);
create trigger trg_property_unit_type_updated_at
  before update on public.property_unit_type
  for each row execute function public.set_updated_at();

create table public.property_document (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.property(id) on delete cascade,
  title text not null,
  kind text not null check (kind in ('memorial','tabela_precos','book','planta','outros')),
  file_url text not null,
  file_size bigint,
  mime_type text,
  ingested_at timestamptz,
  ingest_status text not null default 'pending' check (ingest_status in ('pending','processing','ready','failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_property_document_property on public.property_document(property_id);
create trigger trg_property_document_updated_at
  before update on public.property_document
  for each row execute function public.set_updated_at();

create table public.property_chunk (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.property(id) on delete cascade,
  document_id uuid references public.property_document(id) on delete cascade,
  content text not null,
  embedding vector(1536),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_property_chunk_property on public.property_chunk(property_id);
create index idx_property_chunk_document on public.property_chunk(document_id);
create index idx_property_chunk_embedding on public.property_chunk
  using hnsw (embedding vector_cosine_ops);
create trigger trg_property_chunk_updated_at
  before update on public.property_chunk
  for each row execute function public.set_updated_at();

create table public.property_faq (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.property(id) on delete cascade,
  question text not null,
  answer text not null,
  tags jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_property_faq_property on public.property_faq(property_id);
create trigger trg_property_faq_updated_at
  before update on public.property_faq
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Lead <-> Property + eventos
-- -----------------------------------------------------------------------------
create table public.lead_property (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.lead(id) on delete cascade,
  property_id uuid not null references public.property(id) on delete cascade,
  interest_level text check (interest_level in ('low','medium','high')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(lead_id, property_id)
);
create index idx_lead_property_lead on public.lead_property(lead_id);
create index idx_lead_property_property on public.lead_property(property_id);
create trigger trg_lead_property_updated_at
  before update on public.lead_property
  for each row execute function public.set_updated_at();

create table public.lead_event (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.lead(id) on delete cascade,
  type text not null check (type in (
    'message_in','message_out','stage_change','visit_scheduled',
    'takeover','ai_action','note','followup_sent'
  )),
  actor_type text not null check (actor_type in ('system','ai','user')),
  actor_id uuid,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index idx_lead_event_lead on public.lead_event(lead_id, created_at desc);
create index idx_lead_event_type on public.lead_event(type);

-- -----------------------------------------------------------------------------
-- Conversas
-- -----------------------------------------------------------------------------
create table public.conversation (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  lead_id uuid not null references public.lead(id) on delete cascade,
  channel text not null default 'whatsapp' check (channel in ('whatsapp')),
  external_id text,
  status text not null default 'active' check (status in ('active','snoozed','archived')),
  assignee_type text not null default 'unassigned' check (assignee_type in ('ai','human','unassigned')),
  assignee_user_id uuid references public.user_profile(id) on delete set null,
  ai_state text not null default 'active' check (ai_state in ('active','paused','handed_off')),
  last_message_at timestamptz,
  unread_count int not null default 0,
  summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_conversation_org on public.conversation(organization_id);
create index idx_conversation_lead on public.conversation(lead_id);
create index idx_conversation_status on public.conversation(organization_id, status, last_message_at desc);
create unique index idx_conversation_external on public.conversation(channel, external_id) where external_id is not null;
create trigger trg_conversation_updated_at
  before update on public.conversation
  for each row execute function public.set_updated_at();

create table public.message (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversation(id) on delete cascade,
  direction text not null check (direction in ('in','out')),
  sender_type text not null check (sender_type in ('lead','ai','user','system')),
  sender_user_id uuid references public.user_profile(id) on delete set null,
  content text,
  media_url text,
  media_type text,
  external_id text,
  external_status text check (external_status in ('sent','delivered','read','failed')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_message_conversation on public.message(conversation_id, created_at desc);
create unique index idx_message_external on public.message(external_id) where external_id is not null;
create trigger trg_message_updated_at
  before update on public.message
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Agenda
-- -----------------------------------------------------------------------------
create table public.appointment (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  lead_id uuid not null references public.lead(id) on delete cascade,
  broker_id uuid references public.user_profile(id) on delete set null,
  property_id uuid references public.property(id) on delete set null,
  kind text not null check (kind in ('visit','call','followup','meeting')),
  status text not null default 'pending' check (status in ('pending','confirmed','rescheduled','cancelled','completed','no_show')),
  scheduled_at timestamptz not null,
  duration_minutes int not null default 60,
  location jsonb not null default '{}'::jsonb,
  notes text,
  outcome_notes text,
  created_by text not null check (created_by in ('user','ai','system')),
  created_by_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_appointment_org on public.appointment(organization_id);
create index idx_appointment_lead on public.appointment(lead_id);
create index idx_appointment_broker on public.appointment(broker_id);
create index idx_appointment_scheduled on public.appointment(organization_id, scheduled_at);
create trigger trg_appointment_updated_at
  before update on public.appointment
  for each row execute function public.set_updated_at();

create table public.appointment_reminder (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointment(id) on delete cascade,
  send_at timestamptz not null,
  channel text not null check (channel in ('whatsapp','email','sms')),
  sent_at timestamptz,
  status text not null default 'pending' check (status in ('pending','sent','failed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_appointment_reminder_send_at on public.appointment_reminder(send_at) where status = 'pending';
create index idx_appointment_reminder_appointment on public.appointment_reminder(appointment_id);
create trigger trg_appointment_reminder_updated_at
  before update on public.appointment_reminder
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- IA & HITL
-- -----------------------------------------------------------------------------
create table public.ai_run (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  conversation_id uuid references public.conversation(id) on delete set null,
  lead_id uuid references public.lead(id) on delete set null,
  graph_name text not null,
  thread_id text,
  status text not null default 'running' check (status in ('running','waiting_human','completed','failed')),
  input jsonb not null default '{}'::jsonb,
  output jsonb,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  langfuse_trace_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_ai_run_org on public.ai_run(organization_id);
create index idx_ai_run_conversation on public.ai_run(conversation_id);
create index idx_ai_run_lead on public.ai_run(lead_id);
create index idx_ai_run_status on public.ai_run(organization_id, status);
create trigger trg_ai_run_updated_at
  before update on public.ai_run
  for each row execute function public.set_updated_at();

create table public.hitl_request (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  ai_run_id uuid references public.ai_run(id) on delete cascade,
  conversation_id uuid references public.conversation(id) on delete set null,
  lead_id uuid references public.lead(id) on delete set null,
  kind text not null check (kind in ('approve_response','clarify','escalate','confirm_action')),
  proposal jsonb not null default '{}'::jsonb,
  reason text,
  status text not null default 'pending' check (status in ('pending','approved','rejected','edited')),
  resolved_by_user_id uuid references public.user_profile(id) on delete set null,
  resolved_at timestamptz,
  resolution jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_hitl_request_org_status on public.hitl_request(organization_id, status);
create index idx_hitl_request_conversation on public.hitl_request(conversation_id);
create index idx_hitl_request_lead on public.hitl_request(lead_id);
create trigger trg_hitl_request_updated_at
  before update on public.hitl_request
  for each row execute function public.set_updated_at();

create table public.ai_knowledge_gap (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  property_id uuid references public.property(id) on delete set null,
  question text not null,
  context text,
  seen_count int not null default 1,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_ai_knowledge_gap_org on public.ai_knowledge_gap(organization_id);
create index idx_ai_knowledge_gap_unresolved on public.ai_knowledge_gap(organization_id) where resolved_at is null;
create trigger trg_ai_knowledge_gap_updated_at
  before update on public.ai_knowledge_gap
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Automações
-- -----------------------------------------------------------------------------
create table public.automation (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  name text not null,
  kind text not null check (kind in ('followup_sequence','routing_rule','escalation')),
  trigger jsonb not null default '{}'::jsonb,
  steps jsonb not null default '[]'::jsonb,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_automation_org on public.automation(organization_id);
create trigger trg_automation_updated_at
  before update on public.automation
  for each row execute function public.set_updated_at();

create table public.automation_run (
  id uuid primary key default gen_random_uuid(),
  automation_id uuid not null references public.automation(id) on delete cascade,
  lead_id uuid not null references public.lead(id) on delete cascade,
  status text not null default 'running' check (status in ('running','paused','completed','failed','cancelled')),
  current_step int not null default 0,
  next_action_at timestamptz,
  paused_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_automation_run_next_action on public.automation_run(next_action_at) where status = 'running';
create index idx_automation_run_lead on public.automation_run(lead_id);
create trigger trg_automation_run_updated_at
  before update on public.automation_run
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Auditoria
-- -----------------------------------------------------------------------------
create table public.audit_log (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization(id) on delete cascade,
  actor_type text not null check (actor_type in ('user','ai','system')),
  actor_id uuid,
  action text not null,
  resource_type text not null,
  resource_id uuid,
  payload jsonb not null default '{}'::jsonb,
  ip text,
  user_agent text,
  created_at timestamptz not null default now()
);
create index idx_audit_log_org on public.audit_log(organization_id, created_at desc);
create index idx_audit_log_resource on public.audit_log(resource_type, resource_id);

-- -----------------------------------------------------------------------------
-- Trigger: seed default pipeline stages ao criar uma organization
-- -----------------------------------------------------------------------------
create or replace function public.seed_default_pipeline_stages()
returns trigger
language plpgsql
as $$
begin
  insert into public.pipeline_stage (organization_id, name, position, color, is_won, is_lost) values
    (new.id, 'Novo',         1, '#64748b', false, false),
    (new.id, 'Qualificando', 2, '#3b82f6', false, false),
    (new.id, 'Visita',       3, '#8b5cf6', false, false),
    (new.id, 'Proposta',     4, '#f59e0b', false, false),
    (new.id, 'Fechado',      5, '#10b981', true,  false),
    (new.id, 'Perdido',      6, '#ef4444', false, true);
  return new;
end;
$$;

create trigger trg_organization_seed_stages
  after insert on public.organization
  for each row execute function public.seed_default_pipeline_stages();
