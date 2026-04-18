# Design System — Blackhaus

> Premium operacional. Apple-like. Sem cara de admin.

---

## Princípios visuais

1. **Clareza primeiro** — hierarquia óbvia, sem ambiguidade
2. **Espaço como elemento** — densidade controlada, breathing room generoso
3. **Tipografia carrega o produto** — peso, tracking e escala dizem mais que cor
4. **Cor com intenção** — neutros dominam, cor para sinal e ação
5. **Movimento discreto** — microinterações para feedback, nunca para decoração
6. **Profundidade sutil** — sombras suaves, separação por elevação, sem skeumorfismo
7. **Estado sempre visível** — usuário nunca se pergunta "o que está acontecendo?"

---

## Identidade

**Nome do produto:** Blackhaus (definitivo)
**Tom:** confiante, preciso, calmo, técnico-elegante
**Inspirações:** Linear, Raycast, Arc Browser, Things, Notion Calendar, Apple Mail (macOS)
**Anti-inspirações:** Salesforce, HubSpot, Pipedrive padrão, qualquer admin dashboard genérico

### Regra de branding (Blackhaus + organização do cliente)

Blackhaus é a plataforma; cada organização (imobiliária) é o tenant. A UI deve **dar foco à org do cliente sem nunca esconder Blackhaus**.

**Onde a org aparece em primeiro plano:**
- Topbar: logo + nome da org como elemento principal
- Switcher de organização: nome da org em destaque
- Página de configurações da org: identidade visual da org
- Comunicações enviadas ao lead via WhatsApp: assinadas pela org (nunca por "Blackhaus")
- Onboarding de corretores: "Bem-vindo à [Org]"
- Relatórios e exports: cabeçalho com logo da org

**Onde Blackhaus aparece (sempre presente, discreto):**
- Footer da sidebar: "powered by Blackhaus" em micro tipografia
- Tela de login (antes de ter org): logo Blackhaus em destaque
- Tela vazia/erro 404: branding Blackhaus
- Páginas de billing, settings de plataforma: Blackhaus visível
- Email transacional do sistema (não relacionado a lead): assinado por Blackhaus
- Favicon e meta tags em rotas internas: Blackhaus

**Resumo:** o cliente final (lead) nunca sabe que existe Blackhaus — vê apenas a imobiliária. Mas o usuário do produto (corretor, gestor) sempre tem ciência discreta de que opera sobre Blackhaus.

---

## Tokens

### Cores (dark mode primeiro)

```
# Neutros (canvas + superfícies)
--bg-base           #0A0A0B    ← canvas principal
--bg-subtle         #111113    ← painéis, sidebar
--bg-elevated       #18181B    ← cards, modais
--bg-overlay        #1F1F23    ← popover, dropdown
--bg-hover          #232328
--bg-active         #2A2A30

# Bordas
--border-subtle     #1F1F23
--border-default    #2A2A30
--border-strong     #3A3A42

# Texto
--text-primary      #F4F4F5
--text-secondary    #A1A1AA
--text-tertiary     #71717A
--text-disabled     #52525B

# Brand (a definir — placeholder)
--brand-500         #6366F1    ← ação primária
--brand-400         #818CF8
--brand-600         #4F46E5

# Sinais
--success           #22C55E
--warning           #F59E0B
--danger            #EF4444
--info              #3B82F6

# Estados de lead/conversa
--lead-cold         #71717A    ← cinza
--lead-warm         #F59E0B    ← laranja
--lead-hot          #EF4444    ← vermelho
--lead-customer     #22C55E    ← verde
--ai-active         #8B5CF6    ← roxo (IA atendendo)
--human-active      #06B6D4    ← ciano (humano assumiu)
```

Light mode: derivar com mesma escala, manter contraste WCAG AA mínimo.

### Tipografia

```
Família primária:    Inter (var)  — UI inteira
Família mono:        JetBrains Mono — código, IDs
Família display:     Inter Tight — títulos grandes, números

Escala (rem):
display-2xl   3.0     line 1.1   tracking -0.04em   weight 600
display-xl    2.25    line 1.15  tracking -0.03em   weight 600
display-lg    1.75    line 1.2   tracking -0.025em  weight 600
heading       1.25    line 1.3   tracking -0.02em   weight 600
title         1.0     line 1.4   tracking -0.01em   weight 600
body          0.875   line 1.5   tracking 0         weight 400
body-strong   0.875   line 1.5   tracking 0         weight 500
caption       0.8125  line 1.4   tracking 0.005em   weight 400
micro         0.75    line 1.3   tracking 0.01em    weight 500
```

### Espaçamento (4px base)

```
0    0
0.5  2px
1    4px
1.5  6px
2    8px
3    12px
4    16px
5    20px
6    24px
8    32px
10   40px
12   48px
16   64px
20   80px
24   96px
```

Densidade preferida em telas operacionais: spacing 3–4. Em telas executivas (gestor): spacing 6–8.

### Radii

```
none    0
sm      4px    ← inputs, badges pequenos
md      6px    ← botões, badges
lg      8px    ← cards
xl      12px   ← modais, painéis grandes
2xl     16px   ← hero cards
full    9999
```

### Sombras (sutis, dark-friendly)

```
elev-1   0 1px 2px rgba(0,0,0,0.4)
elev-2   0 4px 12px rgba(0,0,0,0.3)
elev-3   0 12px 32px rgba(0,0,0,0.4)
elev-4   0 24px 64px rgba(0,0,0,0.5)
```

### Motion

```
duration-instant   100ms
duration-fast      180ms    ← maioria das microinterações
duration-base      240ms
duration-slow      360ms    ← entradas de painéis grandes

easing-out         cubic-bezier(0.16, 1, 0.3, 1)    ← entradas
easing-in          cubic-bezier(0.7, 0, 0.84, 0)    ← saídas
easing-inout       cubic-bezier(0.65, 0, 0.35, 1)
spring-soft        { type: 'spring', stiffness: 260, damping: 28 }
spring-tight       { type: 'spring', stiffness: 400, damping: 32 }
```

---

## Componentes-base (M1)

Base do design system a construir no M1. Cada um deve ter: variantes, estados (default, hover, active, focus, disabled, loading), dark/light, responsivo.

- [ ] Button (primary, secondary, ghost, danger, icon)
- [ ] Input (text, search, with-icon, with-prefix)
- [ ] Textarea (auto-grow)
- [ ] Select / Combobox (single, multi, command-style)
- [ ] Checkbox, Radio, Switch
- [ ] Badge (status, tag, count, lead-temperature)
- [ ] Avatar (user, lead, group)
- [ ] Card (default, interactive, padded, dense)
- [ ] Dialog / Sheet / Drawer
- [ ] Popover, Tooltip, ContextMenu, DropdownMenu
- [ ] Tabs (segmented, underline)
- [ ] Toast / Notification
- [ ] Skeleton (text, avatar, card, list-item)
- [ ] EmptyState
- [ ] CommandPalette (⌘K)
- [ ] DataTable (com virtualização, sort, filter)
- [ ] Kbd (atalhos visualizados)
- [ ] Separator, Divider
- [ ] ScrollArea (custom scrollbar discreta)
- [ ] Spinner / ProgressBar
- [ ] Calendar / DatePicker / TimePicker
- [ ] Stepper / Timeline

---

## Componentes de domínio (M3+)

- [ ] **ConversationListItem** — item da lista do inbox
- [ ] **MessageBubble** — mensagem WhatsApp (entrada, saída, sistema, IA)
- [ ] **TimelineEvent** — evento na timeline (agendamento, no-show, takeover)
- [ ] **LeadCard** — card de lead no pipeline
- [ ] **LeadHeader** — cabeçalho do perfil de lead
- [ ] **LeadTemperaturePill** — frio/morno/quente/cliente
- [ ] **AIStatusBadge** — IA atendendo / humano / aguardando
- [ ] **TakeoverButton** — botão de assumir conversa
- [ ] **PropertyCard** — card de empreendimento
- [ ] **VisitCard** — visita agendada
- [ ] **PipelineStageColumn** — coluna do Kanban
- [ ] **AgendaDayView**, **AgendaWeekView**
- [ ] **HITLReviewCard** — item de revisão da IA
- [ ] **MetricTile** — métrica do dashboard do gestor
- [ ] **FunnelChart**, **ConversionTable**

---

## Patterns de UX

### Hierarquia de prioridade visual

1. **Item que precisa ação agora** → cor de sinal + leve animação ambient
2. **Item importante** → texto strong + sem decoração
3. **Item normal** → texto regular
4. **Item secundário** → text-secondary

### Loading states

- Skeletons sempre que possível (não spinners)
- Skeletons devem espelhar o layout final
- Otimistic updates para ações imediatas (likes, status, etc)

### Empty states

- Sempre com ilustração discreta + texto + CTA
- Tom sempre ativo: "Nada por aqui ainda. Comece [ação]"

### Erros

- Inline quando relacionado a um campo
- Toast para ações pontuais
- Page-level apenas para falhas catastróficas

### Confirmações destrutivas

- Sempre com Dialog
- Botão de ação destrutiva à direita, em vermelho
- Texto exigindo confirmação para ações irreversíveis ("Digite EXCLUIR para confirmar")

---

## Acessibilidade

- Contraste WCAG AA mínimo, AAA preferido em texto principal
- Foco visível sempre (ring de 2px com cor brand)
- Tab order lógico
- ARIA labels em ícones-only buttons
- Suporte a screen reader em estados dinâmicos (live regions)
- Respeitar `prefers-reduced-motion`
- Atalhos de teclado consistentes (J/K para navegar, ⌘K para command palette, etc.)

---

## Densidade

Três modos de densidade configuráveis pelo usuário:
- **Compact** — operação intensa (gestor, supervisão)
- **Cozy** (default) — corretor no dia-a-dia
- **Comfortable** — apresentações, telas grandes
