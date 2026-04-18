import { Avatar, Badge, Button, Card, CardBody, PageHeader, Separator } from '@blackhaus/ui';

const QUEUE = [
  { name: 'Mariana Azevedo', reason: 'Confidence baixa em proposta comercial', minutes: 3 },
  { name: 'Carlos Ribeiro', reason: 'Menção a financiamento específico', minutes: 8 },
  { name: 'Fernanda Duarte', reason: 'Pedido fora do script', minutes: 14 },
  { name: 'Rafael Moura', reason: 'Cliente insatisfeito — risco churn', minutes: 22 },
  { name: 'Patrícia Lima', reason: 'Solicitação de desconto fora da alçada', minutes: 45 },
];

export default function HitlPage() {
  return (
    <>
      <PageHeader
        title="HITL"
        description="Conversas aguardando revisão humana antes de a IA seguir."
        actions={
          <Button size="md" variant="secondary">
            Configurar triggers
          </Button>
        }
      />
      <div className="flex flex-col gap-3 p-6">
        {QUEUE.map((item, idx) => (
          <Card key={idx} variant="interactive" padding="md">
            <CardBody className="flex items-center gap-4">
              <Avatar name={item.name} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium text-text-primary">{item.name}</p>
                  <Badge variant="warning" size="sm" dot>
                    Pendente
                  </Badge>
                </div>
                <p className="mt-0.5 truncate text-xs text-text-secondary">{item.reason}</p>
              </div>
              <Separator orientation="vertical" className="h-8" />
              <p className="shrink-0 text-xs text-text-tertiary">há {item.minutes} min</p>
              <Button size="sm" variant="primary">
                Revisar
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </>
  );
}
