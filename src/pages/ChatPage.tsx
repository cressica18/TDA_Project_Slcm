import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  MessageSquareText,
  Send,
} from 'lucide-react';
import { Link, NavLink, useParams } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  type BadgeVariant,
} from '@/components/ui';
import { portalService } from '@/services';
import type {
  ConversationSummary,
  ConversationThread,
  EvidenceStatus,
} from '@/types';

const STATUS_BADGE: Record<
  EvidenceStatus,
  { label: string; variant: BadgeVariant; icon: typeof CheckCircle2 }
> = {
  answered: {
    label: 'Answered from Policy',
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

export function ChatPage() {
  const { id } = useParams<{ id: string }>();
  const [threads, setThreads] = useState<ConversationSummary[]>([]);
  const [threadResult, setThreadResult] = useState<{
    requestedId: string;
    thread: ConversationThread | null;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    portalService
      .listConversations(controller.signal)
      .then(setThreads)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();
    portalService
      .getConversationById(id, controller.signal)
      .then((thread) => {
        if (!controller.signal.aborted) {
          setThreadResult({ requestedId: id, thread });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setThreadResult({ requestedId: id, thread: null });
        }
      });

    return () => controller.abort();
  }, [id]);

  const isLoadingThread = Boolean(id && threadResult?.requestedId !== id);
  const activeThread =
    id && threadResult?.requestedId === id ? threadResult.thread : null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={id ? `Thread · ${id}` : 'Policy RAG Workspace'}
        title={activeThread ? activeThread.title : 'College Policy Assistant'}
        description="Ask academic, examination, attendance, or residency questions. Answers cite approved documents and flag gaps or conflicting circulars."
        actions={
          <Link to="/chat" className="no-underline">
            <Button variant="secondary" size="sm">
              New Inquiry Scaffold
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Conversation History Rail */}
        <aside
          aria-label="Conversation history"
          className="lg:col-span-4 xl:col-span-3"
        >
          <Card padding="none">
            <div className="border-b border-border-hairline px-4 py-3">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Conversation History
              </h2>
            </div>
            <ul className="divide-y divide-border-hairline">
              {threads.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={`/chat/${item.id}`}
                    className={({ isActive }) =>
                      [
                        'block px-4 py-3.5 text-start no-underline transition-colors duration-[var(--duration-fast)]',
                        isActive
                          ? 'bg-accent-soft/75 border-s-2 border-accent'
                          : 'hover:bg-surface-subtle/60',
                      ].join(' ')
                    }
                  >
                    <p className="text-sm font-medium text-ink-primary">
                      {item.title}
                    </p>
                    <p className="mt-1 font-mono text-[0.6875rem] text-ink-muted">
                      {item.topic} · {item.updatedAt}
                    </p>
                  </NavLink>
                </li>
              ))}
            </ul>
          </Card>
        </aside>

        {/* Thread Viewport */}
        <section
          aria-label="Policy conversation thread"
          className="lg:col-span-8 xl:col-span-9"
        >
          <Card padding="none" className="flex min-h-[28rem] flex-col justify-between">
            <div className="space-y-6 p-5 sm:p-6">
              {!id ? (
                <EmptyState
                  icon={<MessageSquareText className="h-5 w-5" />}
                  title="Select a policy thread or start a new inquiry"
                  description="Phase 1 scaffolds the conversation layout, evidence badges, and citation architecture. Full RAG streaming and prompt submission will be wired in Phase 3."
                  action={
                    threads[0] ? (
                      <Link to={`/chat/${threads[0].id}`} className="no-underline">
                        <Button variant="secondary">
                          Inspect Sample Cited Thread
                        </Button>
                      </Link>
                    ) : null
                  }
                />
              ) : isLoadingThread ? (
                <p className="py-12 text-center text-sm text-ink-muted">
                  Loading conversation record…
                </p>
              ) : !activeThread ? (
                <EmptyState
                  icon={<HelpCircle className="h-5 w-5" />}
                  title="Conversation not found"
                  description={`No conversation record matches identifier "${id}". Select an existing thread from the history rail.`}
                />
              ) : (
                <div className="space-y-6">
                  {activeThread.messages.map((message) => {
                    const isUser = message.role === 'user';
                    const evidenceMeta = message.evidenceStatus
                      ? STATUS_BADGE[message.evidenceStatus]
                      : null;
                    const StatusIcon = evidenceMeta?.icon;

                    return (
                      <article
                        key={message.id}
                        className={[
                          'rounded-[var(--radius-md)] border p-4 sm:p-5',
                          isUser
                            ? 'border-border-hairline bg-surface-subtle/60'
                            : 'border-border-hairline bg-surface',
                        ].join(' ')}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                            {isUser ? 'Student Inquiry' : 'Meridian Policy Assistant'}
                          </span>
                          <div className="flex items-center gap-2">
                            {evidenceMeta && StatusIcon ? (
                              <Badge
                                variant={evidenceMeta.variant}
                                icon={<StatusIcon className="h-3 w-3" />}
                              >
                                {evidenceMeta.label}
                              </Badge>
                            ) : null}
                            <span className="font-mono text-xs text-ink-muted">
                              {message.timestamp}
                            </span>
                          </div>
                        </div>

                        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-primary">
                          {message.content}
                        </p>

                        {message.citations && message.citations.length > 0 ? (
                          <div className="mt-4 border-t border-border-hairline pt-4">
                            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                              Source Citations ({message.citations.length})
                            </p>
                            <ul className="mt-2.5 grid gap-3 sm:grid-cols-2">
                              {message.citations.map((citation) => (
                                <li
                                  key={citation.id}
                                  className="rounded-[var(--radius-sm)] border border-border-hairline bg-surface-subtle/50 p-3 text-xs"
                                >
                                  <div className="flex items-center gap-1.5 font-mono font-medium text-accent">
                                    <BookOpen
                                      className="h-3.5 w-3.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{citation.documentCode}</span>
                                  </div>
                                  <p className="mt-1 font-semibold text-ink-primary">
                                    {citation.documentTitle}
                                  </p>
                                  <p className="mt-0.5 text-ink-muted">
                                    {citation.sectionRef} · {citation.effectiveTerm}
                                  </p>
                                  <blockquote className="mt-2 border-s-2 border-accent-border ps-2.5 italic text-ink-secondary">
                                    “{citation.excerpt}”
                                  </blockquote>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Scaffold Composer Footer */}
            <div className="border-t border-border-hairline bg-surface-subtle/50 p-4 sm:px-6">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col gap-2 sm:flex-row sm:items-center"
              >
                <label htmlFor="chat-scaffold-input" className="visually-hidden">
                  Policy question composer (Phase 1 preview)
                </label>
                <input
                  id="chat-scaffold-input"
                  type="text"
                  disabled
                  placeholder="Ask about attendance, grading, or hostel ordinances (enabled in Phase 3)…"
                  className="w-full rounded-[var(--radius-sm)] border border-border-subtle bg-surface px-3.5 py-2 text-sm text-ink-muted disabled:cursor-not-allowed disabled:opacity-75"
                />
                <Button
                  type="submit"
                  disabled
                  rightIcon={<Send className="h-3.5 w-3.5" />}
                >
                  Send
                </Button>
              </form>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
