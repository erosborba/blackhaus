# M6 — Agenda interna & visitas

**Status:** ⚪ Não iniciado
**Pré-requisito:** M5 completo
**Objetivo:** Agenda própria conectada a leads, corretores e empreendimentos. Estados, lembretes, no-show, reagendamento.

---

## Critério de "pronto"

- [ ] Corretor agenda visita pelo inbox em 3 cliques
- [ ] Cliente recebe lembrete automático
- [ ] Estados (pendente, confirmado, reagendado, cancelado, realizado, no-show) atualizam corretamente
- [ ] Visões (dia, semana, mês) bonitas e funcionais
- [ ] Conflitos detectados e impedidos
- [ ] IA pode propor visita e cliente confirmar via WhatsApp

---

## Tarefas

### 1. CRUD de appointments
- [ ] Página `/agenda` com 3 visões: dia, semana, mês
- [ ] Criar via:
  - sidebar do inbox (botão "Agendar visita")
  - perfil do lead
  - botão na agenda
  - IA (via tool `propose_appointment`)
- [ ] Form: lead, broker, property, date+time, duração, local, notas
- [ ] Validação: conflito com outros compromissos do mesmo broker

### 2. Visões da agenda
- [ ] **Dia** — timeline vertical, slots de 30min, drag para mover
- [ ] **Semana** — 7 colunas, todos os brokers ou filtro por broker
- [ ] **Mês** — overview, max 3 chips por dia, "+ N mais"
- [ ] Filtros: por broker, por property, por status
- [ ] Cores por status

### 3. Estados & transições
- [ ] `pending` → `confirmed` (cliente confirmou)
- [ ] `pending` / `confirmed` → `rescheduled` (cliente ou broker mudou)
- [ ] `pending` / `confirmed` → `cancelled`
- [ ] No dia: `confirmed` → `completed` (broker marca) ou `no_show` (broker marca)
- [ ] Cada transição gera `lead_event`

### 4. Lembretes
- [ ] Job Inngest agendado quando appointment é criado
- [ ] Lembretes default: 24h antes + 1h antes
- [ ] Mensagem via WhatsApp ("Olá! Confirmando sua visita amanhã às 10h ao [empreendimento]")
- [ ] Cliente responde "sim/confirmar" ou "remarcar" → IA processa

### 5. Confirmação automática via WhatsApp
- [ ] IA detecta "confirmo", "tô indo", "vou sim" → marca `confirmed`
- [ ] IA detecta "não vou", "preciso remarcar", "cancelar" → cria `hitl_request` para corretor remarcar
- [ ] IA detecta "que horas mesmo?" → responde com info do appointment

### 6. Pós-visita
- [ ] No dia seguinte (se status ainda for `confirmed`): pergunta ao broker "como foi?"
- [ ] Broker marca como `completed` ou `no_show`
- [ ] Se completed: prompt para atualizar pipeline stage e adicionar notas
- [ ] Se no_show: cria automaticamente uma tarefa de follow-up

### 7. Disponibilidade do broker
- [ ] `/configuracoes/disponibilidade` por broker
- [ ] Horários de trabalho (seg-dom, intervalos)
- [ ] Bloqueios pontuais (férias, dia off)
- [ ] IA respeita ao propor horários

### 8. Integração com Google Calendar (opcional, se tempo permitir)
- [ ] OAuth para conectar
- [ ] Two-way sync (appointments aparecem no Google e vice-versa)

---

## Entregável

Agenda funcional onde IA + humano agendam visitas, clientes confirmam por WhatsApp, lembretes vão sozinhos, e o status do funil reflete tudo.

---

## Notas

- Cuidado com timezone — sempre armazenar UTC, exibir local da org.
- Reagendamento é o caso mais frequente — fluir bem.
