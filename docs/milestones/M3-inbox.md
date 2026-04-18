# M3 — Inbox conversacional (core)

**Status:** ⚪ Não iniciado
**Pré-requisito:** M2 completo
**Objetivo:** O coração do produto. Inbox funcional com mensagens reais do WhatsApp via Evolution API. **Sem IA ainda** — só mensageria humana.

---

## Critério de "pronto"

- [ ] Corretor conecta seu WhatsApp via Evolution API
- [ ] Mensagens recebidas aparecem em tempo real no inbox
- [ ] Corretor responde do inbox e mensagem chega no WhatsApp do lead
- [ ] Lista de conversas com prioridade visual e estados claros
- [ ] Painel lateral de contexto (lead) renderiza
- [ ] Timeline de eventos misturados com mensagens
- [ ] Status de leitura/entrega visível
- [ ] Pesquisa em conversas funciona
- [ ] UX do inbox é "demo-grade" — bonito, fluido, intuitivo

---

## Tarefas

### 1. Integração Evolution API
- [ ] Serviço `services/whatsapp-gateway/` (Node + Express ou Hono)
- [ ] Endpoint para criar instância Evolution por corretor
- [ ] Página `/configuracoes/whatsapp` para conectar (QR code)
- [ ] Webhook receiver: mensagens entrantes, status, presença
- [ ] Mapeamento Evolution → schema interno (`conversation`, `message`)
- [ ] Função para enviar mensagem (texto, mídia)

### 2. Modelo de dados realtime
- [ ] Habilitar Supabase Realtime em `conversation` e `message`
- [ ] Subscription no client: novas mensagens aparecem sem refresh
- [ ] Notificações (toast + badge na sidebar)

### 3. Lista de conversas
- [ ] Coluna esquerda do inbox
- [ ] Ordenação: prioridade, sem resposta, mais recente
- [ ] Filtros: minhas, não atribuídas, todas, arquivadas
- [ ] Item da lista com:
  - avatar do lead
  - nome + telefone
  - última mensagem (truncada)
  - timestamp relativo ("há 5min")
  - badges: status IA/humano (placeholder), unread count, temperatura
  - indicador de prioridade visual
- [ ] Virtualização para listas grandes (TanStack Virtual)
- [ ] Pesquisa por nome/telefone/conteúdo

### 4. Thread de conversa
- [ ] Coluna central
- [ ] Header: nome do lead, telefone, ações rápidas (perfil, atribuir, arquivar)
- [ ] Mensagens com bolhas:
  - entrada (alinhada esq, cor neutra)
  - saída de humano (alinhada dir, cor brand sutil)
  - sistema (centralizada, discreta — ex: "visita agendada")
- [ ] Status de entrega/leitura nos out (✓ / ✓✓)
- [ ] Suporte a mídia (imagem, áudio, documento, localização)
- [ ] Preview de áudio com waveform
- [ ] Reply quoted (resposta a mensagem específica)
- [ ] Scroll com âncora (mantém posição quando entra mensagem nova abaixo)

### 5. Composer
- [ ] Textarea com auto-grow
- [ ] Atalhos: Enter envia, Shift+Enter quebra linha
- [ ] Anexar mídia
- [ ] Templates rápidos (snippets — futuro M7, mas placeholder UI)
- [ ] Indicador "digitando..." para o lead (presence)

### 6. Painel lateral de contexto (direita)
- [ ] Card do lead: avatar, nome, telefone, origem, score (placeholder)
- [ ] Pipeline stage (placeholder, conectado em M5)
- [ ] Empreendimentos de interesse (placeholder, conectado em M4)
- [ ] Tarefas e visitas próximas (placeholder, conectado em M6)
- [ ] Botões: editar lead, criar tarefa, agendar visita
- [ ] Colapsável (mais espaço para thread se preciso)

### 7. Timeline misturada
- [ ] Mensagens + eventos do sistema (atribuição, mudança de stage, visita) na mesma timeline
- [ ] Eventos discretos visualmente, não competem com mensagens
- [ ] Agrupamento por dia ("Hoje", "Ontem", "Quarta-feira")

### 8. Atribuição & status
- [ ] Atribuir conversa a corretor
- [ ] Marcar como resolvida / arquivada
- [ ] Snooze (reagendar para reaparecer em X tempo)
- [ ] Estado IA placeholder ("IA não está atendendo ainda" — ativada em M4)

### 9. Performance
- [ ] Subscription cleanup ao desmontar
- [ ] Cache otimista no envio (mensagem aparece antes da confirmação)
- [ ] Throttle em digitação para presence

---

## Entregável

Demo de um corretor recebendo WhatsApp real e respondendo pelo inbox. **A primeira vez que o produto "respira"**.

---

## Notas

- Sem IA ainda — disciplina!
- A qualidade visual e de microinteração do inbox é o que vende o produto. Não economizar polish aqui.
- Evolution API é frágil. Tratar erros de instância, reconexão, ban com graça.
