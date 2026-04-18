import { Avatar, Badge, Card, CardBody, PageHeader, SkeletonText } from '@blackhaus/ui';

interface Stage {
  id: string;
  label: string;
  color: 'neutral' | 'info' | 'warning' | 'brand' | 'success';
  cards: { name: string; property: string }[];
}

const STAGES: Stage[] = [
  {
    id: 'novo',
    label: 'Novo',
    color: 'neutral',
    cards: [
      { name: 'Ana Ferreira', property: 'Jardins Alto da Serra' },
      { name: 'Diego Martins', property: 'Marina Residence' },
    ],
  },
  {
    id: 'atendimento',
    label: 'Em atendimento',
    color: 'info',
    cards: [
      { name: 'Bruna Sanches', property: 'Parque Vertical' },
      { name: 'João Pereira', property: 'Bosque das Acácias' },
      { name: 'Tatiane Lopes', property: 'Vista Horizonte' },
    ],
  },
  {
    id: 'visita',
    label: 'Visita agendada',
    color: 'warning',
    cards: [
      { name: 'Marcos Teixeira', property: 'Marina Residence' },
      { name: 'Sofia Pinheiro', property: 'Jardins Alto da Serra' },
    ],
  },
  {
    id: 'proposta',
    label: 'Proposta',
    color: 'brand',
    cards: [{ name: 'Luciano Araujo', property: 'Residencial Atlântica' }],
  },
  {
    id: 'fechado',
    label: 'Fechado',
    color: 'success',
    cards: [{ name: 'Helena Prado', property: 'Parque Vertical' }],
  },
];

export default function PipelinePage() {
  return (
    <>
      <PageHeader
        title="Pipeline"
        description="Funil de leads. Arraste para mover entre estágios."
      />
      <div className="flex-1 overflow-x-auto p-6">
        <div className="flex min-w-max gap-4">
          {STAGES.map((stage) => (
            <div
              key={stage.id}
              className="flex w-72 shrink-0 flex-col gap-3 rounded-xl border border-border-subtle bg-bg-subtle p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant={stage.color} size="sm" dot>
                    {stage.label}
                  </Badge>
                </div>
                <span className="text-xs text-text-tertiary">{stage.cards.length}</span>
              </div>
              <div className="flex flex-col gap-2">
                {stage.cards.map((c, i) => (
                  <Card key={i} variant="interactive" padding="md">
                    <CardBody className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <Avatar name={c.name} size="sm" />
                        <p className="truncate text-sm font-medium text-text-primary">{c.name}</p>
                      </div>
                      <p className="truncate text-xs text-text-secondary">{c.property}</p>
                      <SkeletonText lines={1} className="opacity-40" />
                    </CardBody>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
