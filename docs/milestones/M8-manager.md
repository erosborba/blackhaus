# M8 — Painel do gestor & Analytics

**Status:** ⚪ Não iniciado
**Pré-requisito:** M7 completo
**Objetivo:** Dashboard executivo premium que dá leitura imediata da saúde da operação. Métricas de tempo de resposta, conversão, performance por corretor/empreendimento, gargalos.

---

## Critério de "pronto"

- [ ] Gestor abre `/gestao` e entende a saúde da operação em 10 segundos
- [ ] Métricas-chave em destaque
- [ ] Drill-down: clicar em métrica leva ao detalhe
- [ ] Comparativos temporais (vs semana passada, mês passado)
- [ ] Filtros: período, corretor, empreendimento
- [ ] Performance por corretor com leaderboard sutil
- [ ] Gargalos do funil destacados visualmente
- [ ] Exportação CSV/PDF

---

## Tarefas

### 1. Hero do dashboard
- [ ] 4-6 métricas-chave em destaque visual:
  - **Leads novos** (período, vs anterior)
  - **Tempo médio de primeira resposta** (com sparkline)
  - **Visitas agendadas / realizadas / no-show**
  - **Conversão lead → visita → venda**
  - **% atendido por IA** vs **assumido por humano**
  - **Leads sem retorno** (alerta visual)
- [ ] Cada tile com:
  - número grande
  - delta vs período anterior (verde/vermelho discreto)
  - sparkline mini
  - click → detalhe

### 2. Funil visual
- [ ] Funil clássico mas com estética premium
- [ ] Cada etapa: contagem absoluta + % vs etapa anterior + tempo médio na etapa
- [ ] Destaque de gargalos (etapa com taxa de saída anormal)

### 3. Performance por corretor
- [ ] Tabela com:
  - leads atribuídos
  - tempo médio de resposta
  - visitas agendadas
  - visitas realizadas
  - taxa de no-show
  - conversão
- [ ] Sort por qualquer coluna
- [ ] Leaderboard sutil (top 3 destacados, não constrangedor)
- [ ] Drill-down → perfil do corretor com detalhes

### 4. Performance por empreendimento
- [ ] Tabela: leads interessados, visitas, conversão por empreendimento
- [ ] Insights automáticos: "Empreendimento X tem 3x mais interesse mas 50% menos visitas — investigar"

### 5. Saúde da IA
- [ ] Volume de mensagens IA vs humano
- [ ] Taxa de aprovação de HITL
- [ ] Knowledge gaps mais frequentes
- [ ] Custo de IA por lead / por venda

### 6. Disciplina operacional
- [ ] % de leads com primeira resposta < 5min
- [ ] % de visitas confirmadas com 24h de antecedência
- [ ] % de pós-visita registrado em até 24h
- [ ] Score geral de disciplina (gamificação leve)

### 7. Filtros e períodos
- [ ] Date picker: 7d, 30d, 90d, custom
- [ ] Filtro por corretor, empreendimento, origem do lead
- [ ] Comparação: período atual vs período anterior

### 8. Alertas inteligentes
- [ ] Card de alertas no topo:
  - "5 leads sem resposta há mais de 2h"
  - "Corretor X está com tempo de resposta 3x maior que a média"
  - "Empreendimento Y tem 0 visitas agendadas esta semana"
- [ ] Click → ação direta

### 9. Exportação
- [ ] CSV de qualquer tabela
- [ ] PDF do dashboard mensal (relatório executivo, layout impresso premium)

### 10. Refresh & realtime
- [ ] Métricas refrescam em background a cada N min
- [ ] Indicador "atualizado há X" no topo

---

## Entregável

Dashboard que faz o gestor parar de pedir relatório por planilha. Apresentável em reunião com sócios.

---

## Notas

- **Não usar Tremor / Mantine charts.** Recharts ou Visx + customização pesada.
- Cor com extrema parcimônia. Métrica "ruim" não precisa ficar piscando vermelho.
- Mais sinal, menos ruído. Cada elemento ganha lugar na tela ou some.
