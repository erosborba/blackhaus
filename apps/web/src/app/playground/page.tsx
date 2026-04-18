import { colors, duration, easing, fontScale, radii, shadows, spacing } from '@blackhaus/ui';
import { ComponentsShowcase } from './components-showcase';
import { ThemeToggle } from './theme-toggle';

export const metadata = {
  title: 'Playground — Blackhaus',
};

type Swatch = { label: string; value: string; cssVar?: string };

function flattenColors(): Array<{ group: string; items: Swatch[] }> {
  return [
    {
      group: 'Backgrounds',
      items: Object.entries(colors.bg).map(([k, v]) => ({
        label: `bg.${k}`,
        value: v,
        cssVar: `--bg-${k}`,
      })),
    },
    {
      group: 'Borders',
      items: Object.entries(colors.border).map(([k, v]) => ({
        label: `border.${k}`,
        value: v,
        cssVar: `--border-${k}`,
      })),
    },
    {
      group: 'Text',
      items: Object.entries(colors.text).map(([k, v]) => ({
        label: `text.${k}`,
        value: v,
        cssVar: `--text-${k}`,
      })),
    },
    {
      group: 'Brand',
      items: Object.entries(colors.brand).map(([k, v]) => ({
        label: `brand.${k}`,
        value: v,
        cssVar: `--brand-${k}`,
      })),
    },
    {
      group: 'Signals',
      items: Object.entries(colors.signal).map(([k, v]) => ({
        label: `signal.${k}`,
        value: v,
        cssVar: `--${k}`,
      })),
    },
    {
      group: 'Lead temperature',
      items: Object.entries(colors.lead).map(([k, v]) => ({
        label: `lead.${k}`,
        value: v,
        cssVar: `--lead-${k}`,
      })),
    },
    {
      group: 'Agent state',
      items: Object.entries(colors.agent).map(([k, v]) => ({
        label: `agent.${k}`,
        value: v,
        cssVar: k === 'ai' ? '--ai-active' : '--human-active',
      })),
    },
  ];
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-border-subtle pt-8">
      <h2 className="font-display text-[1.75rem] font-semibold tracking-[-0.025em] leading-[1.2]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Mono({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-xs text-text-tertiary">{children}</span>;
}

export default function Playground() {
  const colorGroups = flattenColors();

  return (
    <main className="mx-auto flex max-w-[1200px] flex-col gap-12 px-8 py-16">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-text-tertiary">
            Blackhaus · Design tokens
          </span>
          <h1 className="font-display text-5xl font-semibold tracking-[-0.04em] leading-[1.1]">
            Playground
          </h1>
          <p className="text-sm text-text-secondary">
            Sanity check visual dos tokens canônicos e primeiros componentes. Dark mode é o default;
            alterne com o toggle ao lado.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <Section title="Componentes">
        <ComponentsShowcase />
      </Section>

      {/* Colors */}
      <Section title="Cores">
        <div className="flex flex-col gap-8">
          {colorGroups.map((group) => (
            <div key={group.group} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-text-secondary">{group.group}</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {group.items.map((swatch) => (
                  <div
                    key={swatch.label}
                    className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-bg-subtle p-3"
                  >
                    <div
                      className="h-16 w-full rounded-md border border-border-subtle"
                      style={{ backgroundColor: swatch.value }}
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-medium text-text-primary">{swatch.label}</span>
                      <Mono>{swatch.value.toUpperCase()}</Mono>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section title="Tipografia">
        <div className="flex flex-col gap-6">
          {Object.entries(fontScale).map(([key, def]) => {
            const isDisplay = key.startsWith('display');
            return (
              <div
                key={key}
                className="flex flex-col gap-1 border-b border-border-subtle pb-4 last:border-0"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={isDisplay ? 'font-display' : 'font-sans'}
                    style={{
                      fontSize: def.size,
                      lineHeight: def.lineHeight,
                      letterSpacing: def.letterSpacing,
                      fontWeight: def.weight,
                    }}
                  >
                    The quick brown fox — 1234567890
                  </span>
                </div>
                <Mono>
                  {key} · {def.size} · lh {def.lineHeight} · tracking {def.letterSpacing} · weight{' '}
                  {def.weight}
                </Mono>
              </div>
            );
          })}
          <div className="flex flex-col gap-1 pt-2">
            <span className="font-mono text-sm">const id = &quot;usr_01HQ...&quot;;</span>
            <Mono>mono · JetBrains Mono</Mono>
          </div>
        </div>
      </Section>

      {/* Spacing */}
      <Section title="Espaçamento">
        <div className="flex flex-col gap-2">
          {Object.entries(spacing).map(([key, value]) => (
            <div key={key} className="flex items-center gap-4">
              <span className="w-12 shrink-0 font-mono text-xs text-text-tertiary">{key}</span>
              <div
                className="h-3 rounded-sm bg-brand-500"
                style={{ width: value === '0' ? '1px' : value }}
              />
              <Mono>{value}</Mono>
            </div>
          ))}
        </div>
      </Section>

      {/* Radii */}
      <Section title="Radii">
        <div className="flex flex-wrap gap-6">
          {Object.entries(radii).map(([key, value]) => (
            <div key={key} className="flex flex-col items-center gap-2">
              <div
                className="h-20 w-20 border border-border-default bg-bg-elevated"
                style={{ borderRadius: value }}
              />
              <span className="text-xs font-medium text-text-primary">{key}</span>
              <Mono>{value}</Mono>
            </div>
          ))}
        </div>
      </Section>

      {/* Shadows */}
      <Section title="Sombras">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {Object.entries(shadows).map(([key, value]) => (
            <div key={key} className="flex flex-col items-center gap-3">
              <div className="h-24 w-full rounded-lg bg-bg-elevated" style={{ boxShadow: value }} />
              <span className="text-xs font-medium text-text-primary">{key}</span>
              <Mono>{value}</Mono>
            </div>
          ))}
        </div>
      </Section>

      {/* Motion */}
      <Section title="Motion">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            {Object.entries(duration).map(([key, value]) => (
              <div
                key={key}
                className="flex flex-col gap-1 rounded-md border border-border-subtle bg-bg-subtle px-3 py-2"
              >
                <span className="text-xs font-medium text-text-primary">duration.{key}</span>
                <Mono>{value}</Mono>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {Object.entries(easing).map(([key, value]) => (
              <div
                key={key}
                className="flex flex-col gap-1 rounded-md border border-border-subtle bg-bg-subtle px-3 py-2"
              >
                <span className="text-xs font-medium text-text-primary">easing.{key}</span>
                <Mono>{value}</Mono>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="w-fit rounded-md border border-border-default bg-bg-elevated px-4 py-2 text-sm font-medium text-text-primary transition-all hover:-translate-y-px hover:bg-bg-hover hover:shadow-elev-2"
          >
            Hover me — transition tokens
          </button>
        </div>
      </Section>
    </main>
  );
}
