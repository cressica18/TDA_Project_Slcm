import { GraduationCap, Menu, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useSession } from '@/context/useSession';
import { ROUTE_TITLES } from './navigationConfig';

export interface TopBarProps {
  drawerId: string;
  isDrawerOpen: boolean;
  onOpenDrawer: () => void;
}

export function TopBar({
  drawerId,
  isDrawerOpen,
  onOpenDrawer,
}: TopBarProps) {
  const { pathname } = useLocation();
  const { user, switchRole } = useSession();

  const routeMeta =
    ROUTE_TITLES.find((entry) => pathname.startsWith(entry.prefix)) ?? {
      section: 'Meridian SLCM',
      title: 'Portal',
    };

  return (
    <header
      data-surface="topbar"
      className="sticky top-0 z-20 flex h-[var(--topbar-height)] shrink-0 items-center justify-between gap-4 border-b border-border-hairline bg-[var(--color-surface-glass)] px-4 backdrop-blur-md sm:px-6 lg:px-8"
    >
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          aria-controls={drawerId}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border-subtle bg-surface text-ink-primary hover:bg-surface-subtle lg:hidden cursor-pointer"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden font-mono text-xs uppercase tracking-[0.06em] text-ink-muted sm:inline">
            {routeMeta.section}
          </span>
          <span className="hidden text-border-subtle sm:inline" aria-hidden="true">
            /
          </span>
          <span className="truncate font-medium text-ink-primary">
            {routeMeta.title}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <div
          role="group"
          aria-label="Preview portal role"
          className="inline-flex items-center rounded-[var(--radius-sm)] border border-border-hairline bg-surface-subtle p-0.5"
        >
          <button
            type="button"
            onClick={() => switchRole('student')}
            aria-pressed={user?.role === 'student'}
            className={[
              'inline-flex items-center gap-1.5 rounded-[calc(var(--radius-sm)-2px)] px-2.5 py-1 text-xs font-medium cursor-pointer',
              'transition-colors duration-[var(--duration-fast)]',
              user?.role === 'student'
                ? 'bg-surface text-ink-primary shadow-[var(--shadow-xs)]'
                : 'text-ink-muted hover:text-ink-primary',
            ].join(' ')}
          >
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Student</span>
          </button>
          <button
            type="button"
            onClick={() => switchRole('admin')}
            aria-pressed={user?.role === 'admin'}
            className={[
              'inline-flex items-center gap-1.5 rounded-[calc(var(--radius-sm)-2px)] px-2.5 py-1 text-xs font-medium cursor-pointer',
              'transition-colors duration-[var(--duration-fast)]',
              user?.role === 'admin'
                ? 'bg-surface text-ink-primary shadow-[var(--shadow-xs)]'
                : 'text-ink-muted hover:text-ink-primary',
            ].join(' ')}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Admin</span>
          </button>
        </div>

        <Link
          to="/login"
          className="hidden sm:inline-flex h-8 items-center rounded-[var(--radius-sm)] border border-border-subtle bg-surface px-3 text-xs font-medium text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary no-underline"
        >
          {user ? 'Sign in' : 'Log in'}
        </Link>
      </div>
    </header>
  );
}
