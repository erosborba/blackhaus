# Blackhaus

**CRM imobiliário AI-first para imóveis novos e lançamentos.**

Plataforma operacional comercial premium para imobiliárias. Centraliza atendimento, qualificação, agenda, follow-up, conhecimento de empreendimentos e supervisão humana em um único sistema.

A operação gira em torno do WhatsApp do corretor, de uma agenda interna própria, de um pipeline comercial claro e de uma base viva de empreendimentos construída a partir de PDFs, tabelas, memoriais e materiais comerciais.

---

## Visão

Não é um CRM tradicional com chatbot acoplado. É um **sistema operacional comercial** onde a IA participa do fluxo principal:

- Atende inicialmente o lead
- Responde perguntas frequentes
- Consulta o conhecimento dos empreendimentos
- Ajuda a qualificar
- Agenda visitas
- Mantém follow-ups
- Pede ajuda humana quando necessário

O corretor pode assumir a conversa a qualquer momento, pausar a IA, retomar a IA depois ou orientar suas respostas de forma invisível para o cliente.

## Usuários

- **Corretor** — atendimento, agenda, fechamento
- **Gestor / Dono** — visão executiva, performance da equipe
- **Operação / Admin** — cadastros, conhecimento, configuração

## Princípios de produto

1. **AI-first, não AI-bolted-on** — IA é parte nativa do fluxo, não plugin
2. **Premium operacional** — nível Apple-like de polimento, mesmo nas áreas operacionais
3. **Human-in-the-loop nativo** — handoff IA ↔ humano deve ser invisível e fluido
4. **Velocidade e clareza** — o usuário entende tudo em segundos
5. **Memória institucional** — nada se perde, tudo é registrado
6. **Disciplina comercial automática** — o sistema cria o ritmo

## Stack

Ver [docs/architecture/stack.md](docs/architecture/stack.md) para detalhes.

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind v4, shadcn/ui customizado, Framer Motion
- **Backend / DB:** Supabase (Postgres + Auth + Realtime + Storage + pgvector)
- **IA:** Claude Sonnet 4.6 (atendimento), Claude Haiku 4.5 (classificação), LangGraph (orquestração + HITL)
- **WhatsApp:** Evolution API (MVP) → WhatsApp Cloud API (produção)
- **Workflows:** Inngest (follow-ups, agendamentos, retentativas)
- **Observabilidade:** Sentry, PostHog, Langfuse, Axiom

## Como navegar este repositório

| Diretório | O que contém |
|-----------|--------------|
| `docs/` | Documentação viva do produto |
| `docs/milestones/` | Plano de execução por milestone (M0–M8) |
| `docs/architecture/` | Decisões técnicas, stack, integrações |
| `docs/design/` | Design system, princípios visuais, telas-chave |
| `docs/database/` | Schema, migrations, RLS |
| `docs/ai/` | Prompts, fluxos LangGraph, RAG, HITL |
| `STATE.md` | **Estado atual do projeto — sempre ler primeiro** |
| `CLAUDE.md` | Instruções para desenvolvimento assistido por IA |
| `ROADMAP.md` | Visão geral de milestones e progresso |

## Como continuar de onde paramos

1. Ler [STATE.md](STATE.md) — mostra milestone atual, última tarefa concluída e próximo passo
2. Abrir o arquivo do milestone ativo em `docs/milestones/`
3. Seguir o checklist de tarefas do milestone
4. Atualizar `STATE.md` ao final de cada sessão

## Status

🟡 **M0 — Fundações & Planejamento** (em andamento)

Ver [ROADMAP.md](ROADMAP.md) para visão completa.
