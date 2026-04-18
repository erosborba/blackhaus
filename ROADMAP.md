# ROADMAP — Blackhaus

> Visão geral dos milestones. Para detalhes de cada um, abrir o arquivo em `docs/milestones/`.

---

## Filosofia dos milestones

- **Vertical slices** — cada milestone entrega valor end-to-end
- **Tracer bullets** — preferimos uma feature completa a três pela metade
- **Demoable sempre** — ao final de cada milestone, deve ser possível mostrar algo funcionando
- **Reversível** — milestones podem ser reordenados se aprendizado mudar prioridade

## Milestones

### M0 — Fundações & Planejamento 🟡

**Objetivo:** repositório, decisões técnicas, design tokens, schema inicial.

**Entrega:** estrutura do monorepo, ADRs, design tokens, schema do banco em SQL, CI básico.

[Detalhes →](docs/milestones/M0-foundations.md)

---

### M1 — Design System & Application Shell ⚪

**Objetivo:** componentes-base do design system + shell da aplicação (sidebar, topbar, navegação, layouts).

**Entrega:** Storybook com 20+ componentes, layout autenticado funcionando com dados mock.

[Detalhes →](docs/milestones/M1-design-system.md)

---

### M2 — Auth, Organizações & Multi-tenant ⚪

**Objetivo:** login, signup, organização, convite de usuários, roles, RLS funcional.

**Entrega:** fluxo completo de onboarding, troca de organização, gerenciamento de equipe.

[Detalhes →](docs/milestones/M2-auth-org.md)

---

### M3 — Inbox conversacional (core) ⚪

**Objetivo:** o coração do produto. Lista de conversas, thread, painel lateral, takeover, status.

**Entrega:** inbox funcional com mensagens reais do WhatsApp via Evolution API, sem IA ainda.

[Detalhes →](docs/milestones/M3-inbox.md)

---

### M4 — IA atendente + RAG de empreendimentos ⚪

**Objetivo:** ingestão de PDFs/materiais, base de empreendimentos consultável, IA que atende, qualifica e agenda.

**Entrega:** lead novo no WhatsApp é atendido pela IA, qualificado e roteia para humano quando preciso.

[Detalhes →](docs/milestones/M4-ai-rag.md)

---

### M5 — Pipeline & Lead profile ⚪

**Objetivo:** Kanban premium, perfil completo do lead, histórico, score, temperatura.

**Entrega:** pipeline drag-and-drop bonito, perfil rico do lead conectado a tudo.

[Detalhes →](docs/milestones/M5-pipeline.md)

---

### M6 — Agenda interna & visitas ⚪

**Objetivo:** agenda própria conectada a leads, corretores e empreendimentos. Estados, lembretes, no-show.

**Entrega:** corretor agenda visita pelo inbox em 3 cliques; cliente recebe lembrete; status atualiza.

[Detalhes →](docs/milestones/M6-agenda.md)

---

### M7 — HITL, Automações & Follow-up ⚪

**Objetivo:** painel de revisão da IA, fila de aprovação, follow-ups automáticos, sequências.

**Entrega:** corretor vê o que a IA quer fazer e aprova/edita; follow-ups disparam sozinhos.

[Detalhes →](docs/milestones/M7-hitl-automations.md)

---

### M8 — Painel do gestor & Analytics ⚪

**Objetivo:** dashboard executivo, métricas de operação, performance por corretor/empreendimento.

**Entrega:** gestor abre o painel e entende a saúde da operação em 10 segundos.

[Detalhes →](docs/milestones/M8-manager.md)

---

## Pós-M8 (futuro)

- App mobile (React Native ou PWA refinado)
- Integração com portais (ZAP, VivaReal, OLX)
- Billing e planos
- White-label
- Treinamento personalizado da IA por organização
- Marketplace de templates de fluxos
- Integração com CRM de construtoras (parceria)

---

## Convenções

- 🟢 Concluído
- 🟡 Em andamento
- ⚪ Não iniciado
- 🔴 Bloqueado
