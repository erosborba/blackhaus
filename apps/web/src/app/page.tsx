import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6">
      <div className="flex flex-col items-center gap-3">
        <h1 className="font-display text-5xl font-semibold tracking-[-0.04em] leading-[1.1] text-text-primary">
          Blackhaus
        </h1>
        <p className="text-sm text-text-tertiary">Em construção</p>
      </div>
      <Link
        href="/playground"
        className="rounded-md border border-border-default bg-bg-elevated px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
      >
        /playground
      </Link>
    </main>
  );
}
