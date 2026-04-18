# M7 — HITL, Automações & Follow-up

**Status:** ⚪ Não iniciado
**Pré-requisito:** M6 completo
**Objetivo:** Painel de revisão da IA, fila de aprovação, follow-ups automáticos, sequências, regras de roteamento.

---

## Critério de "pronto"

- [ ] Página HITL dedicada onde corretor revisa pedidos da IA em fila
- [ ] Aprovação / edição / takeover funciona em segundos
- [ ] Sequências de follow-up configuráveis disparam sozinhas
- [ ] Lead que para de responder vira automaticamente uma sequência
- [ ] Painel mostra o que está agendado, em espera, interrompido
- [ ] Disciplina comercial automática — nada cai no esquecimento

---

## Tarefas

### 1. Página HITL
- [ ] `/hitl` — fila de pedidos pendentes
- [ ] Card por request:
  - lead + última mensagem do lead
  - razão da IA (por que pediu ajuda)
  - proposta da IA (se houver)
  - contexto resumido
  - ações: Aprovar, Editar e enviar, Assumir, Descartar
- [ ] Atalhos: `j/k` navega, `a` aprova, `e` edita, `t` takeover
- [ ] Filtros: meus, todos, por urgência
- [ ] Realtime: novos requests aparecem sem refresh
- [ ] Notificação push (PWA) opcional

### 2. HITL inline (no inbox)
- [ ] Quando há request ativo na conversa, banner discreto no topo da thread
- [ ] Mesmas ações disponíveis sem sair do inbox

### 3. Engine de automações
- [ ] Definir tipo `Automation` com:
  - `trigger`: stage_change, no_response_for, manual, lead_created, etc.
  - `steps[]`: send_message, wait, branch, update_field, escalate
- [ ] Executor em Inngest (steps duráveis com `step.sleep`, `step.run`)
- [ ] Tabela `automation_run` rastreia execução

### 4. Sequências de follow-up (templates)
- [ ] **"Lead frio que sumiu"** — após 3 dias sem resposta:
  - msg leve "Tudo bem?"
  - +5 dias: oferece outro horário
  - +7 dias: marca como esfriando, escalate para corretor
- [ ] **"Pós-visita"** — 2h após visita: pergunta impressões
- [ ] **"Confirmação de visita"** — 24h e 1h antes
- [ ] **"Lead novo sem qualificação completa"** — sequência de qualificação

### 5. Builder de automações (UI)
- [ ] `/automacoes` — lista
- [ ] Editor visual (steps em coluna, conditions em ramo)
- [ ] Templates pré-feitos
- [ ] Toggle ativo/inativo
- [ ] Métricas por automação (disparos, conversões, opt-outs)

### 6. Regras de roteamento
- [ ] Quando lead novo entra: regras decidem corretor (round-robin, por região, por empreendimento, por skill)
- [ ] Configuração em `/configuracoes/roteamento`

### 7. Pausas e overrides
- [ ] Lead pode "opt-out" de automações ("para com isso")
- [ ] Corretor pode pausar todas as automações de um lead
- [ ] Org pode pausar globalmente (manutenção, feriado)

### 8. Snooze e ressurgir
- [ ] Snooze conversation (some por X tempo, ressurge)
- [ ] Snooze inteligente: "ressurge se cliente mandar mensagem"

### 9. Telemetria de IA
- [ ] Aprovações vs edições vs rejeições por tipo de request
- [ ] Score de qualidade da IA por broker
- [ ] Knowledge gaps em destaque para curadoria

---

## Entregável

A operação roda no piloto automático para casos simples, e o time só intervém quando agrega valor. Nenhum lead esquecido.

---

## Notas

- HITL bem feito = produto premium. Mal feito = "mais um botão de aprovar".
- Sequências configuráveis demais viram bloat. Começar com 4-5 templates fortes.
- Sempre logar opt-outs para auditoria (LGPD).
