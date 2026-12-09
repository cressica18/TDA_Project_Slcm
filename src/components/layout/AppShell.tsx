import { useId, useState } from 'react';
import { Outlet } from 'react-router-dom';
import {
  GlassShatterTransition,
  LiquidGlassDefs,
} from '@/components/effects';
import { MobileNavDrawer } from './MobileNavDrawer';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppShell() {
  const drawerId = useId();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-[100dvh] bg-canvas text-ink-primary">
      <LiquidGlassDefs />
      <GlassShatterTransition />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Sidebar />

      <MobileNavDrawer
        id={drawerId}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          drawerId={drawerId}
          isDrawerOpen={isDrawerOpen}
          onOpenDrawer={() => setIsDrawerOpen(true)}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[var(--content-max-width)] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          <Outlet />
        </main>

        <footer className="border-t border-border-hairline bg-surface/60 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[var(--content-max-width)] flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span>Meridian Student Life Cycle Management · Academic Year 2026–27</span>
            <span className="font-mono">Meridian Academic Registry</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
