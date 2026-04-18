import {
  Badge,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
  Skeleton,
} from '@blackhaus/ui';

const PLACEHOLDERS = [
  { name: 'Jardins Alto da Serra', status: 'Lançamento', units: '120 unidades' },
  { name: 'Marina Residence', status: 'Em obras', units: '84 unidades' },
  { name: 'Bosque das Acácias', status: 'Pronto para morar', units: '56 unidades' },
  { name: 'Parque Vertical', status: 'Lançamento', units: '200 unidades' },
  { name: 'Vista Horizonte', status: 'Em obras', units: '72 unidades' },
  { name: 'Residencial Atlântica', status: 'Pronto para morar', units: '48 unidades' },
];

export default function EmpreendimentosPage() {
  return (
    <>
      <PageHeader
        title="Empreendimentos"
        description="Catálogo de imóveis e lançamentos. Base de conhecimento da IA."
        actions={<Button size="md">Novo empreendimento</Button>}
      />
      <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDERS.map((p) => (
          <Card key={p.name} variant="interactive" padding="none" className="overflow-hidden">
            <Skeleton className="h-32 w-full rounded-none" />
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{p.name}</CardTitle>
                <Badge variant="brand" size="sm">
                  {p.status}
                </Badge>
              </div>
              <CardDescription>{p.units}</CardDescription>
            </CardHeader>
            <CardBody>
              <p className="text-xs text-text-tertiary">Dossiê e assets em processamento</p>
            </CardBody>
          </Card>
        ))}
      </div>
    </>
  );
}
