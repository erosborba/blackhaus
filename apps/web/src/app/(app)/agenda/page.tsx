import { Button, PageHeader, Skeleton, cn } from '@blackhaus/ui';

const WEEKDAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export default function AgendaPage() {
  return (
    <>
      <PageHeader
        title="Agenda"
        description="Visitas, reuniões e follow-ups da equipe."
        actions={
          <>
            <Button size="md" variant="secondary">
              Hoje
            </Button>
            <Button size="md">Nova visita</Button>
          </>
        }
      />
      <div className="flex flex-col gap-4 p-6">
        <div className="rounded-xl border border-border-subtle bg-bg-subtle">
          <div className="grid grid-cols-7 border-b border-border-subtle">
            {WEEKDAYS.map((d) => (
              <div
                key={d}
                className="px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-text-tertiary"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 grid-rows-5">
            {Array.from({ length: 35 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'min-h-24 border-b border-r border-border-subtle p-2',
                  i % 7 === 6 && 'border-r-0',
                  i >= 28 && 'border-b-0',
                )}
              >
                <p className="text-xs text-text-tertiary">{((i % 30) + 1).toString()}</p>
                {i % 5 === 2 ? <Skeleton className="mt-2 h-4 w-4/5" /> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
