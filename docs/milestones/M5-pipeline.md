# M5 — Pipeline & Lead profile

**Status:** ⚪ Não iniciado
**Pré-requisito:** M4 completo
**Objetivo:** Kanban premium do funil + perfil completo do lead. Conectado a tudo: conversa, empreendimentos, agenda, IA.

---

## Critério de "pronto"

- [ ] Pipeline Kanban com drag-and-drop fluido
- [ ] Cards ricos sem poluição
- [ ] Perfil do lead com tudo (timeline, dados, interesses, visitas, follow-ups)
- [ ] Mudança de stage gera evento na timeline
- [ ] Filtros e visões salvas
- [ ] Sugestões da IA sobre próximo passo

---

## Tarefas

### 1. Pipeline Kanban
- [ ] Página `/pipeline`
- [ ] Colunas configuráveis por org (CRUD em `pipeline_stage`)
- [ ] Drag-and-drop com `@dnd-kit/core` (Framer Motion friendly)
- [ ] Cada coluna mostra: nome, contagem, valor total estimado, leads
- [ ] Card de lead com:
  - avatar + nome
  - última atividade (timestamp)
  - empreendimento(s) de interesse (pills)
  - temperatura (frio/morno/quente)
  - próxima ação (visita, follow-up)
  - badge da IA (atendendo / aguardando humano)
  - assignee (corretor)
- [ ] Hover do card revela ações rápidas (assumir, agendar, mover)
- [ ] Click no card abre painel lateral com perfil resumido
- [ ] Click duplo / "abrir" → vai para `/leads/[id]`

### 2. Filtros e visões
- [ ] Filtros: corretor, empreendimento, temperatura, origem, sem resposta há X dias
- [ ] Salvar visões ("Meus quentes", "Visitas próximas")
- [ ] Toggle: por estágio (Kanban) | por corretor | por empreendimento

### 3. Perfil do lead — `/leads/[id]`
Layout 3 áreas: header, abas, painel lateral.

**Header:**
- Avatar grande, nome, telefone (clique → abre WhatsApp/conversa)
- Stage atual (mudável inline)
- Temperatura (mudável inline)
- Score (calculado)
- Atribuído a (mudável)

**Abas:**
- **Timeline** — eventos + mensagens + ações da IA, ordem cronológica reversa
- **Dados** — qualificação completa: budget, horizon, interesses, objections
- **Empreendimentos** — lista relacionada com interest_level
- **Agenda** — visitas passadas e futuras
- **Notas** — notas livres do corretor
- **IA** — knowledge gaps detectados, sugestões, custo da conversa

**Painel lateral:**
- Próxima ação recomendada pela IA
- Botões rápidos (agendar, mandar mensagem, mudar stage, criar nota)
- Empreendimentos sugeridos (matching budget + interesses)

### 4. Score & temperatura
- [ ] Função `calculate_lead_score(lead)` — heurística simples no início:
  - resposta rápida (+pontos)
  - menciona orçamento explícito (+)
  - agendou visita (+)
  - sem resposta há 7 dias (-)
- [ ] Recalcular em background quando lead_event muda
- [ ] Temperatura derivada do score + manual override

### 5. Sugestões da IA
- [ ] Endpoint que dado um lead retorna "próxima ação sugerida"
- [ ] Mostra no perfil + no card do pipeline (quando hover)
- [ ] Exemplos: "Agendar visita ao [X]", "Enviar tabela de preços", "Marcar como esfriando"

### 6. Notas e tarefas
- [ ] Notas em markdown leve, ancoradas a um lead
- [ ] Tarefas (mais simples que automações): título, due, owner
- [ ] Aparecem na timeline e no painel lateral

### 7. Bulk actions
- [ ] Multi-select no Kanban
- [ ] Ações em massa: mover stage, atribuir, exportar CSV

---

## Entregável

Pipeline visual de cair o queixo. Perfil de lead que dá orgulho de mostrar para um gestor. Tudo conecta com o resto do produto.

---

## Notas

- Não fazer um Kanban "Trello-like" genérico. Pesquisar Linear, Height, Things.
- Performance importa muito — pipelines com 500+ leads não podem travar.
