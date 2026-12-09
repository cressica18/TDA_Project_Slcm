import { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Badge, Button, ModalDialog } from '@/components/ui';
import { POLICY_FOLIOS, type PolicyFolio } from '@/mock/policyFolioPages';

export interface PolicyBookViewerProps {
  isOpen: boolean;
  onClose: () => void;
  documentCode: string;
  documentTitle: string;
  effectiveTerm: string;
  sourceUrl: string;
  initialExcerpt?: string;
  initialSectionRef?: string;
  initialPageNumber?: number;
}

export function PolicyBookViewer({
  isOpen,
  onClose,
  documentCode,
  documentTitle,
  effectiveTerm,
  sourceUrl,
  initialExcerpt,
  initialSectionRef,
  initialPageNumber,
}: PolicyBookViewerProps) {
  const folio: PolicyFolio = POLICY_FOLIOS[documentCode] ?? {
    documentCode,
    documentTitle,
    effectiveTerm,
    pages: [
      {
        pageNumber: initialPageNumber ?? 1,
        sectionHeading: initialSectionRef ?? 'Indexed Policy Excerpt',
        body: [
          'This archival folio view previews the indexed section metadata for the selected institutional document.',
        ],
        highlightedClause: initialExcerpt,
      },
      {
        pageNumber: (initialPageNumber ?? 1) + 1,
        sectionHeading: 'Document Verification & Citation Provenance',
        body: [
          `Recorded under ${documentCode} (${effectiveTerm}). Open the full source document link below to inspect the complete archival ordinance.`,
        ],
      },
    ],
  };

  const matchedStart = initialPageNumber
    ? Math.max(
        0,
        folio.pages.findIndex((p) => p.pageNumber === initialPageNumber),
      )
    : 0;

  const [pageIndex, setPageIndex] = useState(matchedStart);
  const [flipAngle, setFlipAngle] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') {
        setPageIndex((prev) => Math.min(folio.pages.length - 1, prev + 1));
      } else if (event.key === 'ArrowLeft') {
        setPageIndex((prev) => Math.max(0, prev - 1));
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, folio.pages.length]);

  function turnToPage(nextIndex: number) {
    if (nextIndex === pageIndex || nextIndex < 0 || nextIndex >= folio.pages.length) {
      return;
    }
    const direction = nextIndex > pageIndex ? -14 : 14;
    setFlipAngle(direction);
    window.setTimeout(() => {
      setPageIndex(nextIndex);
      setFlipAngle(0);
    }, 140);
  }

  const currentPage = folio.pages[pageIndex] ?? folio.pages[0];
  const progressPercent = Math.round(
    ((pageIndex + 1) / folio.pages.length) * 100,
  );

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      variant="lg"
      title={folio.documentTitle}
      description={`${folio.documentCode} · ${folio.effectiveTerm} · Archival Folio Reader`}
    >
      <div className="space-y-4">
        {/* Reading Progress Hairline */}
        <div className="h-0.5 w-full overflow-hidden rounded-full bg-surface-sunken">
          <div
            className="h-full bg-accent transition-[width] duration-300 ease-[var(--ease-silk)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* 3D Book Flip Stage */}
        <div className="slcm-book-stage">
          <div
            style={{
              transform: `rotateY(${flipAngle}deg)`,
            }}
            className="slcm-book-leaf relative rounded-[var(--radius-md)] border border-border-subtle bg-canvas p-5 shadow-[var(--shadow-md)] sm:p-7 motion-reduce:!transform-none"
          >
            {/* Subtle book spine & stacked page edge cue */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 start-0 w-1.5 rounded-e bg-gradient-to-r from-black/10 to-transparent"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-hairline pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-accent">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{currentPage.sectionHeading}</span>
              </div>
              <Badge variant="neutral">Page {currentPage.pageNumber}</Badge>
            </div>

            <div className="mt-4 min-h-[12rem] space-y-3 font-serif text-[0.985rem] leading-[1.7] text-ink-primary">
              {currentPage.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              {currentPage.highlightedClause ? (
                <blockquote className="rounded-[var(--radius-sm)] border border-accent-border/70 border-s-4 border-s-accent bg-accent-soft/55 p-4 font-sans text-sm leading-relaxed text-ink-primary">
                  <span className="mb-1 block font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-accent">
                    Cited Policy Clause
                  </span>
                  {currentPage.highlightedClause}
                </blockquote>
              ) : null}
            </div>
          </div>
        </div>

        {/* Folio Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline pt-3">
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={pageIndex === 0}
              onClick={() => turnToPage(pageIndex - 1)}
              leftIcon={<ChevronLeft className="h-3.5 w-3.5" />}
            >
              Previous
            </Button>
            <span className="font-mono text-xs tabular-nums text-ink-muted">
              Folio {pageIndex + 1} of {folio.pages.length}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={pageIndex >= folio.pages.length - 1}
              onClick={() => turnToPage(pageIndex + 1)}
              rightIcon={<ChevronRight className="h-3.5 w-3.5" />}
            >
              Next
            </Button>
          </div>

          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline no-underline"
          >
            <span>Open full source</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </ModalDialog>
  );
}

