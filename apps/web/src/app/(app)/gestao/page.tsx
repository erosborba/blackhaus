import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
  Skeleton,
  SkeletonText,
} from '@blackhaus/ui';

const KPI_CARDS = [
  { label: 'Leads ativos', value: '248', delta: '+12%' },
  { label: 'Em atendimento IA', value: '87', delta: '+4%' },
  { label: 'Visitas agendadas', value: '34', delta: '-2%' },
  { label: 'Conversão 30d', value: '6,8%', delta: '+1,1pp' },
];

export default function GestaoPage() {
  return (
    <>
      <PageHeader
        title="Gestão"
        description="Visão consolidada da operação. Métricas, funil e performance da equipe."
      />
      <div className="flex flex-col gap-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_CARDS.map((kpi) => (
            <Card key={kpi.label} variant="default" padding="md">
              <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                {kpi.label}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-text-secondary">{kpi.delta} vs semana anterior</p>
            </Card>
          ))}
        </div>

        <Card variant="default" padding="none">
          <CardHeader>
            <CardTitle>Funil de conversão</CardTitle>
            <CardDescription>Últimos 30 dias</CardDescription>
          </CardHeader>
          <CardBody>
            <Skeleton className="h-64 w-full" />
            <div className="mt-4">
              <SkeletonText lines={2} />
            </div>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
