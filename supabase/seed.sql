-- =============================================================================
-- Blackhaus — seed para desenvolvimento
-- Idempotente (usa on conflict do nothing). Seguro para rodar múltiplas vezes.
-- NÃO cria auth.users: signups reais entram em M2.
-- Para aplicar no projeto remoto linkado:
--   npx supabase db execute --linked --file supabase/seed.sql
-- =============================================================================

-- Organization
insert into public.organization (id, name, slug, timezone)
values ('00000000-0000-0000-0000-000000000001', 'Imobiliária Demo', 'demo', 'America/Sao_Paulo')
on conflict (id) do nothing;

-- Properties
insert into public.property (id, organization_id, name, slug, developer, status, address, price_min, price_max, description)
values
  (
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000000001',
    'Residencial Aurora',
    'residencial-aurora',
    'Construtora Alpha',
    'lancamento',
    jsonb_build_object('city','São Paulo','uf','SP','neighborhood','Vila Mariana'),
    650000, 1200000,
    'Lançamento premium com 2 e 3 dormitórios em Vila Mariana.'
  ),
  (
    '00000000-0000-0000-0000-000000000102',
    '00000000-0000-0000-0000-000000000001',
    'Edifício Horizonte',
    'edificio-horizonte',
    'Construtora Beta',
    'em_obra',
    jsonb_build_object('city','São Paulo','uf','SP','neighborhood','Pinheiros'),
    890000, 1800000,
    'Torre única com apartamentos de 90 a 160m² em Pinheiros.'
  ),
  (
    '00000000-0000-0000-0000-000000000103',
    '00000000-0000-0000-0000-000000000001',
    'Parque das Flores',
    'parque-das-flores',
    'Construtora Gamma',
    'breve_lancamento',
    jsonb_build_object('city','Campinas','uf','SP','neighborhood','Cambuí'),
    450000, 720000,
    'Condomínio clube no Cambuí com lazer completo.'
  )
on conflict (id) do nothing;

-- Pipeline stages são criadas automaticamente pelo trigger seed_default_pipeline_stages.
-- Resolvemos o id do stage "Novo" da org demo para atribuir aos leads.

-- Leads
insert into public.lead (id, organization_id, name, phone, email, source, temperature, score, stage_id)
select
  l.id,
  '00000000-0000-0000-0000-000000000001',
  l.name,
  l.phone,
  l.email,
  l.source,
  l.temperature,
  l.score,
  ps.id
from (values
  ('00000000-0000-0000-0000-000000000201'::uuid, 'Ana Silva',      '+5511900000001', 'ana.silva@example.com',      'whatsapp', 'warm',  55),
  ('00000000-0000-0000-0000-000000000202'::uuid, 'Bruno Costa',    '+5511900000002', 'bruno.costa@example.com',    'site',     'hot',   78),
  ('00000000-0000-0000-0000-000000000203'::uuid, 'Carla Mendes',   '+5511900000003', 'carla.mendes@example.com',   'whatsapp', 'cold',  20),
  ('00000000-0000-0000-0000-000000000204'::uuid, 'Diego Ferreira', '+5511900000004', 'diego.ferreira@example.com', 'portal',   'warm',  48),
  ('00000000-0000-0000-0000-000000000205'::uuid, 'Eduarda Ramos',  '+5511900000005', 'eduarda.ramos@example.com',  'indicacao','hot',   82)
) as l(id, name, phone, email, source, temperature, score)
cross join lateral (
  select id from public.pipeline_stage
  where organization_id = '00000000-0000-0000-0000-000000000001'
    and name = 'Novo'
  limit 1
) ps
on conflict (id) do nothing;

-- Interesse explícito em empreendimentos
insert into public.lead_property (lead_id, property_id, interest_level)
values
  ('00000000-0000-0000-0000-000000000201', '00000000-0000-0000-0000-000000000101', 'high'),
  ('00000000-0000-0000-0000-000000000202', '00000000-0000-0000-0000-000000000102', 'high'),
  ('00000000-0000-0000-0000-000000000203', '00000000-0000-0000-0000-000000000101', 'medium'),
  ('00000000-0000-0000-0000-000000000204', '00000000-0000-0000-0000-000000000103', 'medium'),
  ('00000000-0000-0000-0000-000000000205', '00000000-0000-0000-0000-000000000102', 'high')
on conflict (lead_id, property_id) do nothing;
