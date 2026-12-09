import type { ReactNode } from 'react';
import { BrandMark } from './BrandMark';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-[100dvh] bg-canvas text-ink-primary lg:grid-cols-12">
      {/* Left editorial institution panel */}
      <aside className="relative hidden flex-col justify-between border-e border-border-hairline bg-surface-subtle p-10 lg:col-span-5 lg:flex xl:p-14">
        <BrandMark to="/dashboard" subtitle="Institutional Policy & Student Records" />

        <div className="max-w-md space-y-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-accent">
            Academic Governance Portal
          </p>
          <h1 className="font-serif text-3xl font-medium leading-tight tracking-[-0.02em] text-ink-primary xl:text-4xl">
            Clarity across student life cycle records and college policy.
          </h1>
          <p className="text-sm leading-relaxed text-ink-secondary">
            Verify attendance rules, examination timelines, and academic ordinances
            through citations grounded strictly in approved institutional documents.
          </p>

          <dl className="grid grid-cols-2 gap-6 border-t border-border-hairline pt-6 text-sm">
            <div>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
                Evidence Modes
              </dt>
              <dd className="mt-1 font-medium text-ink-primary">
                Answered · Conflict · Gap
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
                Corpus Control
              </dt>
              <dd className="mt-1 font-medium text-ink-primary">
                Versioned &amp; Auditable
              </dd>
            </div>
          </dl>
        </div>

        <p className="text-xs text-ink-muted">
          Office of Academic Affairs · Meridian Institute
        </p>
      </aside>

      {/* Right form viewport */}
      <main className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-7 lg:px-14">
        <div className="mx-auto w-full max-w-[26rem]">
          <div className="mb-8 lg:hidden">
            <BrandMark to="/dashboard" subtitle="Academic Lifecycle" />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

