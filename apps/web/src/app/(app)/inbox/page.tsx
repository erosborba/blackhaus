import {
  Avatar,
  Badge,
  PageHeader,
  Separator,
  Skeleton,
  SkeletonAvatar,
  SkeletonText,
  cn,
} from '@blackhaus/ui';

const CONVERSATIONS = [
  {
    name: 'Mariana Azevedo',
    preview: 'Gostaria de saber sobre o Marina…',
    time: '2m',
    unread: true,
    ai: true,
  },
  {
    name: 'Carlos Ribeiro',
    preview: 'Obrigado pelo contato, vou pensar',
    time: '18m',
    unread: false,
    ai: false,
  },
  {
    name: 'Fernanda Duarte',
    preview: 'Podemos marcar visita no sábado?',
    time: '1h',
    unread: true,
    ai: true,
  },
  {
    name: 'Rafael Moura',
    preview: 'Qual a condição de pagamento?',
    time: '3h',
    unread: false,
    ai: true,
  },
  {
    name: 'Patrícia Lima',
    preview: 'Preciso de mais fotos do apto',
    time: '1d',
    unread: false,
    ai: false,
  },
];

export default function InboxPage() {
  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Inbox"
        description="Conversas unificadas do WhatsApp. IA atendendo em tempo real."
      />
      <div className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-[320px_1fr] xl:grid-cols-[320px_1fr_360px]">
        {/* Conversations list */}
        <aside className="flex min-h-0 flex-col border-r border-border-subtle bg-bg-subtle">
          <div className="border-b border-border-subtle p-3">
            <Skeleton className="h-8 w-full" />
          </div>
          <ul className="flex-1 overflow-y-auto">
            {CONVERSATIONS.map((c, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={cn(
                    'flex w-full items-start gap-3 border-b border-border-subtle px-3 py-3 text-left',
                    'transition-colors hover:bg-bg-hover',
                    i === 0 && 'bg-bg-hover',
                  )}
                >
                  <Avatar name={c.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium text-text-primary">{c.name}</p>
                      <span className="shrink-0 text-[11px] text-text-tertiary">{c.time}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-text-secondary">{c.preview}</p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {c.ai ? (
                        <Badge variant="info" size="sm" dot>
                          IA
                        </Badge>
                      ) : (
                        <Badge variant="neutral" size="sm">
                          Humano
                        </Badge>
                      )}
                      {c.unread ? (
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500" />
                      ) : null}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Thread */}
        <section className="flex min-h-0 flex-col bg-bg-base">
          <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
            <Avatar name="Mariana Azevedo" size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">Mariana Azevedo</p>
              <p className="truncate text-xs text-text-tertiary">+55 11 9 9999-0001</p>
            </div>
            <Badge variant="info" size="sm" dot>
              IA atendendo
            </Badge>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            <div className="flex gap-3">
              <SkeletonAvatar size="md" />
              <Skeleton className="h-16 w-2/3" />
            </div>
            <div className="flex flex-row-reverse gap-3">
              <SkeletonAvatar size="md" />
              <Skeleton className="h-12 w-1/2" />
            </div>
            <div className="flex gap-3">
              <SkeletonAvatar size="md" />
              <Skeleton className="h-20 w-3/4" />
            </div>
          </div>
          <Separator />
          <div className="border-t border-border-subtle p-4">
            <Skeleton className="h-10 w-full" />
          </div>
        </section>

        {/* Lead panel */}
        <aside className="hidden min-h-0 flex-col border-l border-border-subtle bg-bg-subtle p-4 xl:flex">
          <div className="flex flex-col items-center gap-3 border-b border-border-subtle pb-4">
            <Avatar name="Mariana Azevedo" size="xl" />
            <div className="text-center">
              <p className="text-sm font-medium text-text-primary">Mariana Azevedo</p>
              <p className="text-xs text-text-tertiary">Lead quente · Marina Residence</p>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <SkeletonText lines={3} />
            <Separator label="Atividade" />
            <SkeletonText lines={4} />
          </div>
        </aside>
      </div>
    </div>
  );
}
