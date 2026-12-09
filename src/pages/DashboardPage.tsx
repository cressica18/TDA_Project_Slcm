import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpenCheck,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  MessageSquarePlus,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
  type BadgeVariant,
} from '@/components/ui';
import { useSession } from '@/context/useSession';
import { portalService } from '@/services';
import type { ConversationSummary, EvidenceStatus } from '@/types';

const EVIDENCE_META: Record<
  EvidenceStatus,
  { label: string; variant: BadgeVariant; icon: typeof CheckCircle2 }
> = {
  answered: {
    label: 'Answered',
    variant: 'success',
    icon: CheckCircle2,
  },
  conflicting_evidence: {
    label: 'Conflicting Evidence',
    variant: 'warning',
    icon: AlertTriangle,
  },
  insufficient_evidence: {
    label: 'Insufficient Evidence',
    variant: 'danger',
    icon: HelpCircle,
  },
};

export function DashboardPage() {
  const { user } = useSession();
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    portalService
      .listConversations(controller.signal)
      .then(setConversations)
      .catch(() => {
        // Handled cleanly in Phase 2/3 error boundary
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`${user.academicYear} · ${user.registrationNumber}`}
        title={`Academic Overview, ${user.name}`}
        description="Your institutional standing, current semester enrollment context, and recent policy inquiries grounded in approved college ordinances."
        actions={
          <>
            <Link to="/chat" className="no-underline">
              <Button leftIcon={<MessageSquarePlus className="h-4 w-4" />}>
                Ask Policy Assistant
              </Button>
            </Link>
            {user.role === 'admin' ? (
              <Link to="/admin/documents" className="no-underline">
                <Button variant="secondary">Manage Corpus</Button>
              </Link>
            ) : null}
          </>
        }
      />

      {/* Academic Profile Strip */}
      <section aria-labelledby="profile-summary-heading">
        <h2 id="profile-summary-heading" className="visually-hidden">
          Student Academic Profile Summary
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card padding="md">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
              Department &amp; Program
            </p>
            <p className="mt-2 text-base font-semibold text-ink-primary">
              {user.department}
            </p>
            <p className="mt-1 text-sm text-ink-secondary">{user.program}</p>
          </Card>

          <Card padding="md">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
              Semester &amp; Standing
            </p>
            <p className="mt-2 text-base font-semibold text-ink-primary">
              {user.semester ? `Semester ${user.semester}` : 'Administrative Governance'}
            </p>
            <div className="mt-1.5">
              <Badge variant="success">
                {user.standing ?? 'Active Record'}
              </Badge>
            </div>
          </Card>

          <Card padding="md" className="sm:col-span-2 lg:col-span-1">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
              Academic Advisor &amp; ID
            </p>
            <p className="mt-2 text-base font-semibold text-ink-primary">
              {user.advisorName ?? 'Office of the Registrar'}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-secondary">
              {user.email}
            </p>
          </Card>
        </div>
      </section>

      {/* Main Grid: Recent Conversations + Governance Snapshot */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section
          aria-labelledby="recent-conversations-heading"
          className="lg:col-span-8"
        >
          <Card padding="none">
            <div className="p-5 sm:p-6">
              <CardHeader>
                <div>
                  <CardTitle>
                    <span id="recent-conversations-heading">
                      Recent Policy Conversations
                    </span>
                  </CardTitle>
                  <CardDescription>
                    Resume previous inquiries or inspect source citations and
                    evidence verdicts.
                  </CardDescription>
                </div>
                <Link
                  to="/chat"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline no-underline"
                >
                  <span>Open workspace</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardHeader>
            </div>

            <ul className="divide-y divide-border-hairline border-t border-border-hairline">
              {conversations.map((thread) => {
                const status = EVIDENCE_META[thread.lastEvidenceStatus];
                const StatusIcon = status.icon;

                return (
                  <li key={thread.id}>
                    <Link
                      to={`/chat/${thread.id}`}
                      className="group flex flex-col gap-2 px-5 py-4 transition-colors duration-[var(--duration-fast)] hover:bg-surface-subtle/60 sm:px-6 no-underline"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-ink-primary group-hover:text-accent">
                          {thread.title}
                        </span>
                        <Badge
                          variant={status.variant}
                          icon={<StatusIcon className="h-3 w-3" />}
                        >
                          {status.label}
                        </Badge>
                      </div>
                      <p className="line-clamp-2 text-sm text-ink-secondary">
                        {thread.preview}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                        <span>{thread.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{thread.updatedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{thread.messageCount} messages</span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Card>
        </section>

        <aside aria-label="Portal roadmap and corpus readiness" className="lg:col-span-4 space-y-4">
          <Card tone="subtle" padding="md">
            <div className="flex items-start gap-3">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-accent-border bg-accent-soft text-accent"
                aria-hidden="true"
              >
                <BookOpenCheck className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-ink-primary">
                  Evidence-First Policy RAG
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Responses distinguish verified answers, conflicting circulars,
                  and documentation gaps before advising students.
                </p>
              </div>
            </div>
            <div className="mt-4 border-t border-border-hairline pt-3 text-xs text-ink-muted">
              Phase 1 structural scaffold · Interactive widgets arrive in
              subsequent phases.
            </div>
          </Card>

          <Card padding="md">
            <h2 className="text-sm font-semibold text-ink-primary">
              Quick Route Directory
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/chat"
                  className="flex items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-2 text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary no-underline"
                >
                  <span>Policy Assistant Workspace</span>
                  <span className="font-mono text-xs text-ink-muted">/chat</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/documents"
                  className="flex items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-2 text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary no-underline"
                >
                  <span>Admin Document Registry</span>
                  <span className="font-mono text-xs text-ink-muted">
                    /admin/documents
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="flex items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-2 text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary no-underline"
                >
                  <span>Authentication Screen</span>
                  <span className="font-mono text-xs text-ink-muted">/login</span>
                </Link>
              </li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
