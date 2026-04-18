# ADR-0002: Evolution API como gateway WhatsApp em todas as fases

**Status:** accepted
**Data:** 2026-04-18
**Decisores:** Eros, Claude

## Contexto

Blackhaus opera centralmente sobre WhatsApp dos corretores. Existem dois caminhos:

1. **WhatsApp Cloud API (oficial Meta)** — API oficial, exige número verificado, templates pré-aprovados, janela de 24h para mensagens proativas, custo por conversa, sem risco de ban.
2. **Evolution API (não-oficial)** — usa WhatsApp Web por baixo dos panos, conecta o WhatsApp pessoal/business do corretor via QR code, sem aprovação Meta, sem custo por mensagem, mas com risco de ban.

O mercado imobiliário brasileiro opera massivamente em WhatsApp pessoal/business dos corretores. Forçar migração para números oficiais Meta é fricção alta.

## Decisão

Adotar **Evolution API** como gateway oficial em **todas as fases**, incluindo produção.

WhatsApp Cloud API só será considerado se:
- Acontecer ban recorrente afetando clientes
- Cliente enterprise exigir contratualmente
- Limitações operacionais inviabilizarem Evolution

## Consequências

### Positivas
- Onboarding instantâneo: corretor escaneia QR e está pronto
- Sem custo por mensagem (apenas custo da infra Evolution)
- Sem janela de 24h — mensagens proativas livres
- Sem aprovação de templates
- Encaixa no comportamento real do mercado BR

### Negativas
- **Risco de ban** do número WhatsApp do corretor (mitigação: comportamento "humano" no envio, rate limits internos)
- API não-oficial — pode quebrar com updates do WhatsApp
- Não é "enterprise-grade" formalmente
- Necessidade de manter infra Evolution (Docker, Railway)

### Neutras
- Implementação do gateway é a mesma; trocar para Cloud API depois é localizado em `services/whatsapp-gateway/`

## Alternativas consideradas

### WhatsApp Cloud API desde o início
Rejeitada: fricção de onboarding inviabiliza adoção rápida no MVP. Custo por mensagem cresce com escala.

### Híbrido (Evolution para MVP, Cloud para enterprise)
Rejeitada por complexidade — manter dois gateways dobra superfície de bug. Pode ser revisitada se cliente enterprise específico exigir.

## Mitigações para risco de ban

1. Rate limiting interno (X mensagens/min por número)
2. Variação de templates (evitar mensagens idênticas em massa)
3. Respeitar opt-out imediatamente
4. Monitoramento de status da instância (alertas se desconectar)
5. Documentar para o cliente: o número usado deve ser o profissional, não pessoal
