-- =============================================================================
-- Blackhaus — 002 RLS policies
-- Padrão: membros da org podem select/insert/update/delete registros cujo
-- organization_id (direto ou via FK) pertence às orgs do usuário autenticado.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- organization
-- -----------------------------------------------------------------------------
alter table public.organization enable row level security;

create policy "org: members can select their orgs"
  on public.organization for select
  using (public.is_org_member(id));

create policy "org: authenticated can insert new orgs"
  on public.organization for insert
  to authenticated
  with check (true);

create policy "org: owners/managers can update"
  on public.organization for update
  using (
    exists (
      select 1 from public.organization_member om
      join public.user_profile up on up.id = om.user_id
      where om.organization_id = organization.id
        and up.auth_user_id = auth.uid()
        and om.role in ('owner','manager')
    )
  );

-- -----------------------------------------------------------------------------
-- user_profile
-- -----------------------------------------------------------------------------
alter table public.user_profile enable row level security;

create policy "user_profile: owner can select self"
  on public.user_profile for select
  using (auth_user_id = auth.uid());

create policy "user_profile: members can select profiles of shared orgs"
  on public.user_profile for select
  using (
    exists (
      select 1
      from public.organization_member om_self
      join public.user_profile up_self on up_self.id = om_self.user_id
      join public.organization_member om_other on om_other.organization_id = om_self.organization_id
      where up_self.auth_user_id = auth.uid()
        and om_other.user_id = user_profile.id
    )
  );

create policy "user_profile: owner can insert self"
  on public.user_profile for insert
  with check (auth_user_id = auth.uid());

create policy "user_profile: owner can update self"
  on public.user_profile for update
  using (auth_user_id = auth.uid());

-- -----------------------------------------------------------------------------
-- organization_member
-- -----------------------------------------------------------------------------
alter table public.organization_member enable row level security;

create policy "org_member: members can select org members"
  on public.organization_member for select
  using (public.is_org_member(organization_id));

create policy "org_member: owners/managers can insert"
  on public.organization_member for insert
  with check (
    exists (
      select 1 from public.organization_member om
      join public.user_profile up on up.id = om.user_id
      where om.organization_id = organization_member.organization_id
        and up.auth_user_id = auth.uid()
        and om.role in ('owner','manager')
    )
  );

create policy "org_member: owners/managers can update"
  on public.organization_member for update
  using (
    exists (
      select 1 from public.organization_member om
      join public.user_profile up on up.id = om.user_id
      where om.organization_id = organization_member.organization_id
        and up.auth_user_id = auth.uid()
        and om.role in ('owner','manager')
    )
  );

create policy "org_member: owners/managers can delete"
  on public.organization_member for delete
  using (
    exists (
      select 1 from public.organization_member om
      join public.user_profile up on up.id = om.user_id
      where om.organization_id = organization_member.organization_id
        and up.auth_user_id = auth.uid()
        and om.role in ('owner','manager')
    )
  );

-- -----------------------------------------------------------------------------
-- Macro: policies genéricas tenant-scoped (select/insert/update/delete)
-- Para tabelas com organization_id direto.
-- -----------------------------------------------------------------------------
do $$
declare
  t text;
  tenant_tables text[] := array[
    'pipeline_stage',
    'lead',
    'property',
    'conversation',
    'appointment',
    'ai_run',
    'hitl_request',
    'ai_knowledge_gap',
    'automation',
    'audit_log'
  ];
begin
  foreach t in array tenant_tables loop
    execute format('alter table public.%I enable row level security;', t);

    execute format($f$
      create policy "%1$s: members select" on public.%1$I for select
      using (public.is_org_member(organization_id));
    $f$, t);

    execute format($f$
      create policy "%1$s: members insert" on public.%1$I for insert
      with check (public.is_org_member(organization_id));
    $f$, t);

    execute format($f$
      create policy "%1$s: members update" on public.%1$I for update
      using (public.is_org_member(organization_id));
    $f$, t);

    execute format($f$
      create policy "%1$s: members delete" on public.%1$I for delete
      using (public.is_org_member(organization_id));
    $f$, t);
  end loop;
end;
$$;

-- -----------------------------------------------------------------------------
-- Tabelas sem organization_id direto — herdam via FK
-- -----------------------------------------------------------------------------

-- property_unit_type (via property)
alter table public.property_unit_type enable row level security;
create policy "property_unit_type: members select"
  on public.property_unit_type for select
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));
create policy "property_unit_type: members write"
  on public.property_unit_type for all
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)))
  with check (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));

-- property_document
alter table public.property_document enable row level security;
create policy "property_document: members select"
  on public.property_document for select
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));
create policy "property_document: members write"
  on public.property_document for all
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)))
  with check (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));

-- property_chunk
alter table public.property_chunk enable row level security;
create policy "property_chunk: members select"
  on public.property_chunk for select
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));
create policy "property_chunk: members write"
  on public.property_chunk for all
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)))
  with check (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));

-- property_faq
alter table public.property_faq enable row level security;
create policy "property_faq: members select"
  on public.property_faq for select
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));
create policy "property_faq: members write"
  on public.property_faq for all
  using (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)))
  with check (exists (select 1 from public.property p where p.id = property_id and public.is_org_member(p.organization_id)));

-- lead_property (via lead)
alter table public.lead_property enable row level security;
create policy "lead_property: members select"
  on public.lead_property for select
  using (exists (select 1 from public.lead l where l.id = lead_id and public.is_org_member(l.organization_id)));
create policy "lead_property: members write"
  on public.lead_property for all
  using (exists (select 1 from public.lead l where l.id = lead_id and public.is_org_member(l.organization_id)))
  with check (exists (select 1 from public.lead l where l.id = lead_id and public.is_org_member(l.organization_id)));

-- lead_event (via lead)
alter table public.lead_event enable row level security;
create policy "lead_event: members select"
  on public.lead_event for select
  using (exists (select 1 from public.lead l where l.id = lead_id and public.is_org_member(l.organization_id)));
create policy "lead_event: members write"
  on public.lead_event for all
  using (exists (select 1 from public.lead l where l.id = lead_id and public.is_org_member(l.organization_id)))
  with check (exists (select 1 from public.lead l where l.id = lead_id and public.is_org_member(l.organization_id)));

-- message (via conversation)
alter table public.message enable row level security;
create policy "message: members select"
  on public.message for select
  using (exists (select 1 from public.conversation c where c.id = conversation_id and public.is_org_member(c.organization_id)));
create policy "message: members write"
  on public.message for all
  using (exists (select 1 from public.conversation c where c.id = conversation_id and public.is_org_member(c.organization_id)))
  with check (exists (select 1 from public.conversation c where c.id = conversation_id and public.is_org_member(c.organization_id)));

-- appointment_reminder (via appointment)
alter table public.appointment_reminder enable row level security;
create policy "appointment_reminder: members select"
  on public.appointment_reminder for select
  using (exists (select 1 from public.appointment a where a.id = appointment_id and public.is_org_member(a.organization_id)));
create policy "appointment_reminder: members write"
  on public.appointment_reminder for all
  using (exists (select 1 from public.appointment a where a.id = appointment_id and public.is_org_member(a.organization_id)))
  with check (exists (select 1 from public.appointment a where a.id = appointment_id and public.is_org_member(a.organization_id)));

-- automation_run (via automation)
alter table public.automation_run enable row level security;
create policy "automation_run: members select"
  on public.automation_run for select
  using (exists (select 1 from public.automation a where a.id = automation_id and public.is_org_member(a.organization_id)));
create policy "automation_run: members write"
  on public.automation_run for all
  using (exists (select 1 from public.automation a where a.id = automation_id and public.is_org_member(a.organization_id)))
  with check (exists (select 1 from public.automation a where a.id = automation_id and public.is_org_member(a.organization_id)));
