'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { CommandPaletteControlled } from '../../components/shell/command-palette';
import { Toaster } from '../../components/shell/toaster';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EmptyState,
  Input,
  Kbd,
  Popover,
  PopoverContent,
  PopoverTrigger,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  SkeletonAvatar,
  SkeletonText,
  Spinner,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Tooltip,
} from '@blackhaus/ui';

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="font-display text-lg font-semibold tracking-[-0.01em]">{title}</h3>
      {children}
    </div>
  );
}

export function ComponentsShowcase() {
  const [value, setValue] = useState('');
  const [errorValue, setErrorValue] = useState('email@invalido');
  const [notify, setNotify] = useState(true);
  const [compact, setCompact] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [textareaValue, setTextareaValue] = useState('');
  const [checkA, setCheckA] = useState<boolean | 'indeterminate'>(true);
  const [checkB, setCheckB] = useState<boolean | 'indeterminate'>('indeterminate');
  const [plan, setPlan] = useState('pro');
  const [switchOn, setSwitchOn] = useState(true);

  return (
    <TooltipProvider delayDuration={300}>
      <Toaster />
      <div className="flex flex-col gap-10">
        {/* Buttons */}
        <Section title="Button">
          <SubSection title="Variantes (size md)">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="icon" aria-label="Ícone">
              <DotIcon />
            </Button>
          </SubSection>
          <SubSection title="Sizes (variant primary)">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </SubSection>
          <SubSection title="Estados">
            <Button>Default</Button>
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
            <Button variant="secondary" loading>
              Salvando
            </Button>
          </SubSection>
          <SubSection title="asChild (compõe com <a>)">
            <Button asChild variant="ghost">
              <a href="#showcase">Link estilizado como botão</a>
            </Button>
          </SubSection>
        </Section>

        {/* Inputs */}
        <Section title="Input">
          <div className="grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              placeholder="Nome do lead"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <Input placeholder="Desabilitado" disabled />
            <Input
              error
              value={errorValue}
              onChange={(e) => setErrorValue(e.target.value)}
              placeholder="Com erro"
            />
            <Input placeholder="Buscar conversas" startSlot={<SearchGlyph />} />
            <Input placeholder="Valor" startSlot={<span className="font-mono">R$</span>} />
            <Input placeholder="Com ação" endSlot={<Kbd>⌘K</Kbd>} />
          </div>
        </Section>

        {/* Badges */}
        <Section title="Badge">
          <SubSection title="Variantes (size md)">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="brand">Brand</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
          </SubSection>
          <SubSection title="Com dot (status)">
            <Badge dot variant="success">
              Online
            </Badge>
            <Badge dot variant="warning">
              Away
            </Badge>
            <Badge dot variant="danger">
              Offline
            </Badge>
            <Badge dot variant="neutral">
              Rascunho
            </Badge>
          </SubSection>
          <SubSection title="Sizes">
            <Badge size="sm" variant="brand">
              sm
            </Badge>
            <Badge size="md" variant="brand">
              md
            </Badge>
          </SubSection>
        </Section>

        {/* Avatar */}
        <Section title="Avatar">
          <SubSection title="Sizes (fallback com iniciais)">
            <Avatar size="sm" name="Ana Paula" />
            <Avatar size="md" name="Bruno Costa" />
            <Avatar size="lg" name="Carla Dias" />
            <Avatar size="xl" name="Diego Emílio" />
          </SubSection>
          <SubSection title="Com imagem (src)">
            <Avatar size="lg" name="Eros Borba" src="https://i.pravatar.cc/80?img=12" />
            <Avatar
              size="lg"
              name="Falha ao carregar"
              src="https://this-domain-does-not-exist.invalid/x.png"
            />
          </SubSection>
          <SubSection title="AvatarGroup (com overflow)">
            <AvatarGroup max={3}>
              <Avatar name="Ana Paula" />
              <Avatar name="Bruno Costa" />
              <Avatar name="Carla Dias" />
              <Avatar name="Diego Emílio" />
              <Avatar name="Eros Borba" />
            </AvatarGroup>
          </SubSection>
        </Section>

        {/* Separator */}
        <Section title="Separator">
          <div className="flex max-w-md flex-col gap-4">
            <div className="text-sm text-text-secondary">Conteúdo acima</div>
            <Separator />
            <div className="text-sm text-text-secondary">Conteúdo abaixo</div>
            <Separator label="ou" />
            <div className="flex h-10 items-center gap-3 text-sm text-text-secondary">
              <span>Esquerda</span>
              <Separator orientation="vertical" />
              <span>Direita</span>
            </div>
          </div>
        </Section>

        {/* Kbd */}
        <Section title="Kbd">
          <SubSection title="Atalhos">
            <span className="inline-flex items-center gap-1 text-sm text-text-secondary">
              Abrir paleta <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-text-secondary">
              Salvar <Kbd>⌘</Kbd>
              <Kbd>S</Kbd>
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-text-secondary">
              Shift <Kbd>⇧</Kbd> Enter <Kbd>↵</Kbd>
            </span>
          </SubSection>
        </Section>

        {/* Skeleton */}
        <Section title="Skeleton">
          <div className="grid max-w-2xl grid-cols-1 gap-6 md:grid-cols-2">
            <Card padding="md" variant="flat">
              <div className="flex items-center gap-3">
                <SkeletonAvatar size="md" />
                <div className="flex-1">
                  <SkeletonText lines={2} />
                </div>
              </div>
            </Card>
            <Card padding="md" variant="flat">
              <div className="flex flex-col gap-3">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-24 w-full" />
                <SkeletonText lines={3} />
              </div>
            </Card>
          </div>
        </Section>

        {/* Tooltip */}
        <Section title="Tooltip">
          <SubSection title="Hover/focus (delay 300ms)">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary">Sem arrow</Button>
              </TooltipTrigger>
              <TooltipContent>Texto de apoio curto</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary">Com arrow</Button>
              </TooltipTrigger>
              <TooltipContent arrow>Com pequena seta apontando</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="icon" aria-label="Mais detalhes">
                  <DotIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Mais detalhes</TooltipContent>
            </Tooltip>
          </SubSection>
        </Section>

        {/* DropdownMenu */}
        <Section title="DropdownMenu">
          <SubSection title="Menu com item, shortcut, submenu e checkbox">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">Ações</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Lead · Ana Paula</DropdownMenuLabel>
                <DropdownMenuItem>
                  Abrir conversa
                  <DropdownMenuShortcut>
                    <Kbd>↵</Kbd>
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Editar
                  <DropdownMenuShortcut>
                    <Kbd>⌘</Kbd>
                    <Kbd>E</Kbd>
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>Mover para…</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>Qualificação</DropdownMenuItem>
                    <DropdownMenuItem>Visita agendada</DropdownMenuItem>
                    <DropdownMenuItem>Proposta</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={notify}
                  onCheckedChange={(v) => setNotify(Boolean(v))}
                >
                  Notificar equipe
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={compact}
                  onCheckedChange={(v) => setCompact(Boolean(v))}
                >
                  Modo compacto
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-danger data-highlighted:text-danger">
                  Arquivar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <span className="text-xs text-text-tertiary">
              Teclado: ↑↓ navega, ↵ confirma, Esc fecha
            </span>
          </SubSection>
        </Section>

        {/* Dialog */}
        <Section title="Dialog">
          <SubSection title="Modal com Header / Body / Footer">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Abrir modal</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Arquivar conversa</DialogTitle>
                  <DialogDescription>
                    Esta conversa será movida para o arquivo. Você pode restaurá-la depois.
                  </DialogDescription>
                </DialogHeader>
                <DialogBody>
                  <p>
                    Arquivar não notifica o lead. Mensagens continuam acessíveis via busca, mas saem
                    da caixa principal.
                  </p>
                </DialogBody>
                <DialogFooter>
                  <Button variant="ghost">Cancelar</Button>
                  <Button variant="danger">Arquivar</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </SubSection>
        </Section>

        {/* Cards */}
        <Section title="Card">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Default</CardTitle>
                <CardDescription>Superfície elevada, sombra sutil, borda discreta.</CardDescription>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-text-secondary">
                  Usado como container padrão em páginas operacionais.
                </p>
              </CardBody>
              <CardFooter>
                <Button size="sm" variant="ghost">
                  Ação
                </Button>
              </CardFooter>
            </Card>
            <Card variant="interactive">
              <CardHeader>
                <CardTitle>Interactive</CardTitle>
                <CardDescription>
                  Hover com translate sutil; use para cards clicáveis.
                </CardDescription>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-text-secondary">Lead cards, empreendimentos, etc.</p>
              </CardBody>
            </Card>
            <Card variant="flat">
              <CardHeader>
                <CardTitle>Flat</CardTitle>
                <CardDescription>Sem sombra. Para agrupamentos densos.</CardDescription>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-text-secondary">Usado em listas aninhadas.</p>
              </CardBody>
            </Card>
          </div>
        </Section>

        {/* CommandPalette */}
        <Section title="CommandPalette">
          <SubSection title="Palette com cmdk (busca fuzzy, grupos, atalhos)">
            <Button variant="secondary" onClick={() => setPaletteOpen(true)}>
              Abrir palette
            </Button>
            <span className="inline-flex items-center gap-1 text-xs text-text-tertiary">
              No app real abre com <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </span>
          </SubSection>
          <CommandPaletteControlled open={paletteOpen} onOpenChange={setPaletteOpen} />
        </Section>

        {/* Toast */}
        <Section title="Toast (sonner)">
          <SubSection title="Variantes">
            <Button variant="secondary" onClick={() => toast('Mensagem enviada')}>
              Default
            </Button>
            <Button
              variant="secondary"
              onClick={() => toast.success('Lead criado', { description: 'Ana Paula · hot' })}
            >
              Success
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.error('Falha ao sincronizar', { description: 'Tentando de novo em 10s' })
              }
            >
              Error
            </Button>
            <Button variant="secondary" onClick={() => toast.warning('Confirme antes de arquivar')}>
              Warning
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast('Lead movido para Proposta', {
                  action: { label: 'Desfazer', onClick: () => toast('Desfeito') },
                })
              }
            >
              Com ação
            </Button>
          </SubSection>
        </Section>

        {/* Textarea */}
        <Section title="Textarea">
          <div className="grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
            <Textarea
              placeholder="Observações sobre o lead…"
              value={textareaValue}
              onChange={(e) => setTextareaValue(e.target.value)}
            />
            <Textarea placeholder="Desabilitado" disabled rows={3} />
            <Textarea error defaultValue="Campo com erro" />
            <Textarea autoGrow maxRows={8} placeholder="Auto-grow (até 8 linhas)…" />
          </div>
        </Section>

        {/* Checkbox */}
        <Section title="Checkbox">
          <SubSection title="Estados">
            <label className="inline-flex items-center gap-2 text-sm text-text-primary">
              <Checkbox checked={checkA} onCheckedChange={(v) => setCheckA(v === true)} />
              Notificar equipe
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-text-primary">
              <Checkbox
                checked={checkB}
                onCheckedChange={(v) =>
                  setCheckB(v === 'indeterminate' ? 'indeterminate' : v === true)
                }
              />
              Parcial (indeterminate)
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-text-secondary">
              <Checkbox disabled />
              Desabilitado
            </label>
          </SubSection>
        </Section>

        {/* Radio */}
        <Section title="RadioGroup">
          <SubSection title="Plano">
            <RadioGroup value={plan} onValueChange={setPlan} className="gap-3">
              {(['free', 'pro', 'team'] as const).map((value) => (
                <label
                  key={value}
                  className="inline-flex items-center gap-2 text-sm text-text-primary"
                >
                  <RadioGroupItem value={value} />
                  <span className="capitalize">{value}</span>
                </label>
              ))}
            </RadioGroup>
          </SubSection>
        </Section>

        {/* Switch */}
        <Section title="Switch">
          <SubSection title="Toggle">
            <label className="inline-flex items-center gap-2 text-sm text-text-primary">
              <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
              Receber notificações
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-text-secondary">
              <Switch disabled />
              Desabilitado
            </label>
          </SubSection>
        </Section>

        {/* Tabs */}
        <Section title="Tabs">
          <SubSection title="Underline (default)">
            <Tabs defaultValue="conversa" className="w-full max-w-lg">
              <TabsList>
                <TabsTrigger value="conversa">Conversa</TabsTrigger>
                <TabsTrigger value="historico">Histórico</TabsTrigger>
                <TabsTrigger value="notas">Notas</TabsTrigger>
              </TabsList>
              <TabsContent value="conversa" className="text-sm text-text-secondary">
                Transcript da conversa aparece aqui.
              </TabsContent>
              <TabsContent value="historico" className="text-sm text-text-secondary">
                Linha do tempo do lead.
              </TabsContent>
              <TabsContent value="notas" className="text-sm text-text-secondary">
                Notas internas da equipe.
              </TabsContent>
            </Tabs>
          </SubSection>
          <SubSection title="Segmented">
            <Tabs defaultValue="dia" variant="segmented">
              <TabsList>
                <TabsTrigger value="dia">Dia</TabsTrigger>
                <TabsTrigger value="semana">Semana</TabsTrigger>
                <TabsTrigger value="mes">Mês</TabsTrigger>
              </TabsList>
            </Tabs>
          </SubSection>
        </Section>

        {/* Popover */}
        <Section title="Popover">
          <SubSection title="Content anchored">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="secondary">Filtrar</Button>
              </PopoverTrigger>
              <PopoverContent align="start">
                <div className="flex flex-col gap-3">
                  <div className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
                    Temperatura
                  </div>
                  <div className="flex flex-col gap-2">
                    {['Frio', 'Morno', 'Quente'].map((t) => (
                      <label key={t} className="inline-flex items-center gap-2 text-sm">
                        <Checkbox />
                        {t}
                      </label>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </SubSection>
        </Section>

        {/* EmptyState */}
        <Section title="EmptyState">
          <div className="max-w-lg">
            <EmptyState
              icon={<DotIcon />}
              title="Nenhum lead ainda"
              description="Novos leads aparecem aqui assim que alguém iniciar uma conversa no WhatsApp."
              action={<Button size="sm">Importar CSV</Button>}
              secondaryAction={
                <Button size="sm" variant="ghost">
                  Ver demo
                </Button>
              }
            />
          </div>
        </Section>

        {/* Select */}
        <Section title="Select">
          <div className="grid gap-6 md:grid-cols-2">
            <SubSection title="Default (estágio do lead)">
              <div className="w-full max-w-xs">
                <Select>
                  <SelectTrigger aria-label="Estágio">
                    <SelectValue placeholder="Selecione um estágio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="novo">Novo</SelectItem>
                    <SelectItem value="qualificado">Qualificado</SelectItem>
                    <SelectItem value="visita-agendada">Visita agendada</SelectItem>
                    <SelectItem value="proposta">Em proposta</SelectItem>
                    <SelectItem value="fechado">Fechado</SelectItem>
                    <SelectItem value="perdido">Perdido</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </SubSection>

            <SubSection title="Com valor default">
              <div className="w-full max-w-xs">
                <Select defaultValue="quente">
                  <SelectTrigger aria-label="Temperatura">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frio">Frio</SelectItem>
                    <SelectItem value="morno">Morno</SelectItem>
                    <SelectItem value="quente">Quente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </SubSection>

            <SubSection title="Com grupos e separator">
              <div className="w-full max-w-xs">
                <Select>
                  <SelectTrigger aria-label="Corretor responsável">
                    <SelectValue placeholder="Atribuir a alguém" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Corretores</SelectLabel>
                      <SelectItem value="ana">Ana Lima</SelectItem>
                      <SelectItem value="bruno">Bruno Sato</SelectItem>
                      <SelectItem value="carla">Carla Duarte</SelectItem>
                    </SelectGroup>
                    <SelectSeparator />
                    <SelectGroup>
                      <SelectLabel>IA</SelectLabel>
                      <SelectItem value="ai">Atendimento automático</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </SubSection>

            <SubSection title="Com item disabled">
              <div className="w-full max-w-xs">
                <Select>
                  <SelectTrigger aria-label="Plano">
                    <SelectValue placeholder="Escolha um plano" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="pro">Pro</SelectItem>
                    <SelectItem value="enterprise" disabled>
                      Enterprise (em breve)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </SubSection>

            <SubSection title="Estado de erro">
              <div className="flex w-full max-w-xs flex-col gap-1">
                <Select>
                  <SelectTrigger aria-label="Empreendimento" error>
                    <SelectValue placeholder="Selecione o empreendimento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eden">Edén Residences</SelectItem>
                    <SelectItem value="vista">Vista Alta Towers</SelectItem>
                    <SelectItem value="parque">Parque das Flores</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-xs text-danger">Campo obrigatório</span>
              </div>
            </SubSection>

            <SubSection title="Disabled">
              <div className="w-full max-w-xs">
                <Select disabled defaultValue="novo">
                  <SelectTrigger aria-label="Estágio (bloqueado)">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="novo">Novo</SelectItem>
                    <SelectItem value="qualificado">Qualificado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </SubSection>
          </div>
        </Section>

        {/* Spinner */}
        <Section title="Spinner">
          <div className="flex items-center gap-6 text-text-primary">
            <div className="flex flex-col items-center gap-2">
              <Spinner size="sm" />
              <span className="font-mono text-xs text-text-tertiary">sm</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="md" />
              <span className="font-mono text-xs text-text-tertiary">md</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="lg" />
              <span className="font-mono text-xs text-text-tertiary">lg</span>
            </div>
            <div className="flex items-center gap-2 text-brand-500">
              <Spinner size="md" />
              <span className="text-sm">Em cor brand (via currentColor)</span>
            </div>
          </div>
        </Section>
      </div>
    </TooltipProvider>
  );
}

function DotIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="3" fill="currentColor" />
    </svg>
  );
}

function SearchGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
