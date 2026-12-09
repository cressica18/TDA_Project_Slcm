import { useEffect, useMemo, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Clock,
  FileUp,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  DataTable,
  PageHeader,
  type BadgeVariant,
  type TableColumn,
} from '@/components/ui';
import { portalService } from '@/services';
import type { DocumentStatus, PolicyDocument } from '@/types';

const DOC_STATUS_META: Record<
  DocumentStatus,
  { label: string; variant: BadgeVariant; icon: typeof CheckCircle2 }
> = {
  approved: {
    label: 'Approved',
    variant: 'success',
    icon: CheckCircle2,
  },
  processing: {
    label: 'Processing',
    variant: 'warning',
    icon: Clock,
  },
  failed: {
    label: 'Failed',
    variant: 'danger',
    icon: XCircle,
  },
  retired: {
    label: 'Retired',
    variant: 'neutral',
    icon: Archive,
  },
};

const FILTER_OPTIONS: Array<{ value: DocumentStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All Documents' },
  { value: 'approved', label: 'Approved' },
  { value: 'processing', label: 'Processing' },
  { value: 'failed', label: 'Failed' },
  { value: 'retired', label: 'Retired' },
];

export function AdminDocumentsPage() {
  const [documents, setDocuments] = useState<PolicyDocument[]>([]);
  const [statusFilter, setStatusFilter] = useState<DocumentStatus | 'all'>('all');

  useEffect(() => {
    const controller = new AbortController();
    portalService
      .listPolicyDocuments(controller.signal)
      .then(setDocuments)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const filteredDocuments = useMemo(() => {
    if (statusFilter === 'all') return documents;
    return documents.filter((doc) => doc.status === statusFilter);
  }, [documents, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: documents.length,
      approved: documents.filter((d) => d.status === 'approved').length,
      processing: documents.filter((d) => d.status === 'processing').length,
      failed: documents.filter((d) => d.status === 'failed').length,
    };
  }, [documents]);

  const columns: TableColumn<PolicyDocument>[] = [
    {
      key: 'title',
      header: 'Policy Document',
      isRowHeader: true,
      render: (doc) => (
        <div className="min-w-[14rem]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-medium text-accent">
              {doc.code}
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {doc.version}
            </span>
          </div>
          <p className="mt-0.5 font-medium text-ink-primary">{doc.title}</p>
          {doc.errorNote ? (
            <p className="mt-1 text-xs text-danger">{doc.errorNote}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (doc) => <span>{doc.category}</span>,
    },
    {
      key: 'effectiveTerm',
      header: 'Effective Term',
      render: (doc) => <span className="whitespace-nowrap">{doc.effectiveTerm}</span>,
    },
    {
      key: 'chunks',
      header: 'Indexed Chunks',
      align: 'end',
      render: (doc) => (
        <span className="font-mono text-xs">
          {doc.chunkCount > 0 ? `${doc.chunkCount} chunks` : '—'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (doc) => {
        const meta = DOC_STATUS_META[doc.status];
        const Icon = meta.icon;
        return (
          <Badge variant={meta.variant} icon={<Icon className="h-3 w-3" />}>
            {meta.label}
          </Badge>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'end',
      render: (doc) => (
        <div className="inline-flex items-center gap-1.5">
          {doc.status === 'failed' ? (
            <Button
              variant="secondary"
              size="sm"
              disabled
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              title="Retry ingestion arrives in Phase 4"
            >
              Retry
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              disabled
              title="Lifecycle management arrives in Phase 4"
            >
              {doc.status === 'retired' ? 'Archived' : 'Manage'}
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Governance · Document Corpus"
        title="College Policy Documents"
        description="Upload, inspect ingestion status, retry failed OCR jobs, and retire superseded academic ordinances. Interactive ingestion pipelines will be wired in Phase 4."
        actions={
          <Button
            disabled
            leftIcon={<FileUp className="h-4 w-4" />}
            title="Upload workflow will be enabled in Phase 4"
          >
            Upload Document
          </Button>
        }
      />

      {/* Corpus Telemetry Strip */}
      <section aria-label="Corpus summary metrics">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card padding="sm">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
              Total Records
            </p>
            <p className="mt-1.5 font-serif text-2xl font-medium tabular-nums text-ink-primary">
              {counts.total}
            </p>
          </Card>
          <Card padding="sm">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
              Approved &amp; Indexed
            </p>
            <p className="mt-1.5 font-serif text-2xl font-medium tabular-nums text-success">
              {counts.approved}
            </p>
          </Card>
          <Card padding="sm">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
              Processing Queue
            </p>
            <p className="mt-1.5 font-serif text-2xl font-medium tabular-nums text-warning">
              {counts.processing}
            </p>
          </Card>
          <Card padding="sm">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-muted">
              Requires Retry
            </p>
            <p className="mt-1.5 font-serif text-2xl font-medium tabular-nums text-danger">
              {counts.failed}
            </p>
          </Card>
        </div>
      </section>

      {/* Filter Bar + Semantic Responsive Table */}
      <section aria-labelledby="corpus-registry-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="corpus-registry-heading"
            className="text-base font-semibold text-ink-primary"
          >
            Corpus Registry
          </h2>
          <div
            role="group"
            aria-label="Filter documents by status"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = statusFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setStatusFilter(option.value)}
                  className={[
                    'rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium cursor-pointer',
                    'transition-colors duration-[var(--duration-fast)]',
                    selected
                      ? 'border-accent bg-accent text-white'
                      : 'border-border-hairline bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary',
                  ].join(' ')}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <DataTable
          caption="College policy documents and processing status"
          rows={filteredDocuments}
          columns={columns}
          getRowKey={(doc) => doc.id}
          emptyMessage="No documents match the selected status filter."
        />
      </section>
    </div>
  );
}

