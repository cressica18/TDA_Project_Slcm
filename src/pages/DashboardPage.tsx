import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  Database,
  FileText,
  HelpCircle,
  Mail,
  MessageSquarePlus,
  Sparkles,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  PageHeader,
  type BadgeVariant,
} from '@/components/ui';
import { useSession } from '@/context/useSession';
import { chatService, studentService } from '@/services';
import type {
  AcademicActivityItem,
  ConversationSummary,
  EvidenceStatus,
  UserProfile,
} from '@/types';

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

const ACTIVITY_ICON = {
  policy: FileText,
  academic: BookOpenCheck,
  calendar: CalendarClock,
};

function getGreetingByHour(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { user: sessionUser } = useSession();

  const [profile, setProfile] = useState<UserProfile | null>(sessionUser);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activities, setActivities] = useState<AcademicActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isStartingChat, setIsStartingChat] = useState<boolean>(false);

  const suggestedPrompts = studentService.getSuggestedPrompts();

  useEffect(() => {
    const controller = new AbortController();

    async function loadDashboard() {
      setIsLoading(true);
      setLoadError(null);
      try {
        const [studentProfile, conversationList, activityItems] =
          await Promise.all([
            studentService.getProfile(controller.signal),
            chatService.listConversations(controller.signal),
            studentService.getAcademicActivity(controller.signal),
          ]);
        if (!controller.signal.aborted) {
          setProfile(sessionUser?.role === 'admin' ? sessionUser : studentProfile);
          setConversations(conversationList);
          setActivities(activityItems);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error instanceof Error
              ? error.message
              : 'Unable to load dashboard records.',
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadDashboard();
    return () => controller.abort();
  }, [sessionUser]);

  async function handleStartNewConversation(initialPrompt?: string) {
    setIsStartingChat(true);
    try {
      const created = await chatService.createConversation(
        initialPrompt ? { initialMessage: initialPrompt } : {},
      );
      navigate(`/chat/${created.id}`, {
        state: initialPrompt ? { initialPrompt } : undefined,
      });
    } finally {
      setIsStartingChat(false);
    }
  }

  const displayUser = profile ?? sessionUser;
  const firstName = displayUser?.name.split(' ')[0] ?? 'Student';

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`${displayUser?.academicYear ?? '2026–27'} · ${displayUser?.registrationNumber ?? 'REG-DEMO'}`}
        title={`${getGreetingByHour()}, ${firstName}`}
        interactiveTitle
        description="Review your academic profile, resume policy inquiries with verified institutional citations, or launch a new policy conversation."
        actions={
          <>
            <Badge variant="brass" icon={<Database className="h-3 w-3" />}>
              Seeded Demo Data
            </Badge>
            <Button
              onClick={() => void handleStartNewConversation()}
              loading={isStartingChat}
              leftIcon={<MessageSquarePlus className="h-4 w-4" />}
            >
              New Policy Chat
            </Button>
          </>
        }
      />

      {loadError ? (
        <Card padding="md" className="border-[var(--color-danger-border)] bg-danger-soft/60">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-danger">{loadError}</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(0)}
            >
              Reload
            </Button>
          </div>
        </Card>
      ) : null}

      {/* Student Profile Details */}
      <section aria-labelledby="student-profile-heading">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="student-profile-heading"
            className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted"
          >
            Student Academic Record
          </h2>
          <span className="text-xs text-ink-muted">
            Demo profile fixture · Synced with <code className="font-mono">/api/v1/students/me</code>
          </span>
        </div>

        <Card padding="md">
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
                Student Name
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-ink-primary">
                {displayUser?.name ?? '—'}
              </dd>
              <dd className="mt-1 flex items-center gap-1.5 text-xs text-ink-secondary">
                <Mail className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
                <span className="truncate font-mono">
                  {displayUser?.email ?? '—'}
                </span>
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
                Department
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-ink-primary">
                {displayUser?.department ?? '—'}
              </dd>
              <dd className="mt-1 text-xs text-ink-secondary">
                {displayUser?.program ?? '—'}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
                Current Semester
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-ink-primary">
                {displayUser?.semester
                  ? `Semester ${displayUser.semester}`
                  : 'Administrative Role'}
              </dd>
              <dd className="mt-1.5">
                <Badge variant="success">
                  {displayUser?.standing ?? 'Active Record'}
                </Badge>
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
                Progress &amp; Advisor
              </dt>
              <dd className="mt-1.5 font-mono text-sm font-semibold tabular-nums text-ink-primary">
                {displayUser?.cgpa
                  ? `CGPA ${displayUser.cgpa} · ${displayUser.creditsCompleted ?? 0}/${displayUser.creditsRequired ?? 160} cr`
                  : displayUser?.registrationNumber ?? '—'}
              </dd>
              {displayUser?.creditsRequired ? (
                <dd className="mt-2" aria-hidden="true">
                  <div className="h-1 w-full max-w-[11rem] overflow-hidden rounded-full bg-surface-sunken">
                    <div
                      className="h-full rounded-full bg-accent transition-[width] duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round(
                            ((displayUser.creditsCompleted ?? 0) /
                              displayUser.creditsRequired) *
                              100,
                          ),
                        )}%`,
                      }}
                    />
                  </div>
                </dd>
              ) : null}
              <dd className="mt-1.5 text-xs text-ink-secondary">
                Advisor: {displayUser?.advisorName ?? 'Office of Academic Affairs'}
              </dd>
            </div>
          </dl>
        </Card>
      </section>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Conversations */}
        <section
          aria-labelledby="recent-conversations-heading"
          className="lg:col-span-7 xl:col-span-8"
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
                    Select a thread to review cited ordinances, evidence status,
                    or ask follow-up questions.
                  </CardDescription>
                </div>
                <Link
                  to="/chat"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline no-underline"
                >
                  <span>All conversations</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardHeader>
            </div>

            {isLoading ? (
              <div className="space-y-3 border-t border-border-hairline p-6">
                <div className="h-16 animate-pulse rounded-[var(--radius-sm)] bg-surface-subtle" />
                <div className="h-16 animate-pulse rounded-[var(--radius-sm)] bg-surface-subtle" />
              </div>
            ) : conversations.length === 0 ? (
              <div className="border-t border-border-hairline p-6">
                <EmptyState
                  title="No policy conversations yet"
                  description="Start your first conversation with the Meridian Policy Assistant to receive cited answers from approved college documents."
                  action={
                    <Button
                      onClick={() => void handleStartNewConversation()}
                      leftIcon={<MessageSquarePlus className="h-4 w-4" />}
                    >
                      Start conversation
                    </Button>
                  }
                />
              </div>
            ) : (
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
                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink-muted">
                          <span>{thread.topic}</span>
                          <span aria-hidden="true">·</span>
                          <time
                            dateTime={thread.updatedAtIso}
                            className="font-mono"
                          >
                            {thread.updatedAt}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {thread.messageCount} messages
                          </span>
                          {thread.isSeededDemo ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono text-[0.6875rem] text-brass">
                                Seeded demo
                              </span>
                            </>
                          ) : null}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </section>

        {/* Quick Inquiry Launchers & Recent Academic Activity */}
        <aside
          aria-label="Quick inquiries and academic updates"
          className="space-y-6 lg:col-span-5 xl:col-span-4"
        >
          <Card padding="md">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-ink-primary">
                Quick Policy Inquiries
              </h2>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Launch a fresh conversation pre-filled with common student policy
              questions.
            </p>
            <div className="mt-3.5 flex flex-col gap-2">
              {suggestedPrompts.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={isStartingChat}
                  onClick={() => void handleStartNewConversation(item.prompt)}
                  className="group flex items-start justify-between gap-2 rounded-[var(--radius-sm)] border border-border-hairline bg-surface-subtle/55 px-3 py-2.5 text-start text-xs transition-colors duration-[var(--duration-fast)] hover:border-accent-border hover:bg-accent-soft/50 cursor-pointer disabled:opacity-60"
                >
                  <div>
                    <span className="block font-medium text-ink-primary group-hover:text-accent">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.6875rem] text-ink-muted">
                      {item.topic}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-accent"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </Card>

          <Card padding="md">
            <h2 className="text-sm font-semibold text-ink-primary">
              Recent Academic &amp; Policy Notices
            </h2>
            <ul className="mt-4 space-y-4">
              {activities.map((item) => {
                const Icon = ACTIVITY_ICON[item.category];
                return (
                  <li
                    key={item.id}
                    className="border-s-2 border-border-hairline ps-3.5"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[0.6875rem] text-ink-muted">
                      <Icon className="h-3 w-3 text-accent" aria-hidden="true" />
                      <span>{item.timestamp}</span>
                      {item.documentCode ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-accent">{item.documentCode}</span>
                        </>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink-primary">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                    {item.actionTo && item.actionLabel ? (
                      <Link
                        to={item.actionTo}
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline no-underline"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
