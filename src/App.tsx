import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock, Plus, X } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  GolfFlyerCanvas,
  THEME_OPTIONS,
  type GolfFlyerData,
} from './components/GolfFlyerCanvas';
import type {
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface GolfFlyerFormState extends GolfFlyerData, Record<string, unknown> {
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'modern-golf-lesson-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const MAX_HIGHLIGHTS = 6;

const DEFAULT_FORM_STATE: GolfFlyerFormState = {
  headlineTop: 'GOLF',
  headlineBottom: 'LESSON',
  tagline:
    'Golf teaches us that hard work, focus, and persistence can turn any challenge into a victory',
  showBadge: true,
  badgeTop: '35%',
  badgeBottom: 'OFF',
  highlightsHeading: 'OUR GOLF LESSONS INCLUDE',
  highlights: [
    'Personalized instruction',
    'Cutting-edge technology',
    'Practice and play',
  ],
  contactHeading: 'CONTACT US',
  phone: '(555) 234-5678',
  website: 'www.fairwaygolfacademy.com',
  address: '450 Fairway Drive, Pinehurst',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeString(
  value: unknown,
  fallback: string,
  maxLength: number
): string {
  return typeof value === 'string' ? value.slice(0, maxLength) : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: GolfFlyerFormState
): GolfFlyerFormState {
  const rawHighlights = Array.isArray(raw.highlights)
    ? raw.highlights
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.slice(0, 50))
        .slice(0, MAX_HIGHLIGHTS)
    : defaults.highlights;

  const highlights =
    rawHighlights.length > 0 ? rawHighlights : [...defaults.highlights];

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    headlineTop: sanitizeString(raw.headlineTop, defaults.headlineTop, 18),
    headlineBottom: sanitizeString(raw.headlineBottom, defaults.headlineBottom, 18),
    tagline: sanitizeString(raw.tagline, defaults.tagline, 160),
    showBadge:
      typeof raw.showBadge === 'boolean' ? raw.showBadge : defaults.showBadge,
    badgeTop: sanitizeString(raw.badgeTop, defaults.badgeTop, 10),
    badgeBottom: sanitizeString(raw.badgeBottom, defaults.badgeBottom, 12),
    highlightsHeading: sanitizeString(
      raw.highlightsHeading,
      defaults.highlightsHeading,
      38
    ),
    highlights,
    contactHeading: sanitizeString(raw.contactHeading, defaults.contactHeading, 28),
    phone: sanitizeString(raw.phone, defaults.phone, 28),
    website: sanitizeString(raw.website, defaults.website, 46),
    address: sanitizeString(raw.address, defaults.address, 54),
    paperSize,
    themeId,
  };
}

function toSafeFilename(headlineTop: string, headlineBottom: string): string {
  const combined = `${headlineTop.trim()} ${headlineBottom.trim()}`.trim();
  if (!combined) {
    return `${TOOL_SLUG}.pdf`;
  }
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  return `${slug ? `${slug}-flyer` : TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );

  const {
    headlineTop,
    headlineBottom,
    tagline,
    showBadge,
    badgeTop,
    badgeBottom,
    highlightsHeading,
    highlights,
    contactHeading,
    phone,
    website,
    address,
    paperSize,
    themeId,
  } = formState;

  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof GolfFlyerFormState>(
      field: K,
      value: GolfFlyerFormState[K]
    ) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const handleUpdateHighlight = useCallback(
    (index: number, value: string) => {
      setFormState((prev) => {
        const next = [...prev.highlights];
        next[index] = value.slice(0, 50);
        return { ...prev, highlights: next };
      });
    },
    [setFormState]
  );

  const handleAddHighlight = useCallback(() => {
    setFormState((prev) => {
      if (prev.highlights.length >= MAX_HIGHLIGHTS) {
        return prev;
      }
      return {
        ...prev,
        highlights: [...prev.highlights, ''],
      };
    });
  }, [setFormState]);

  const handleRemoveHighlight = useCallback(
    (index: number) => {
      setFormState((prev) => {
        if (prev.highlights.length <= 1) {
          return prev;
        }
        return {
          ...prev,
          highlights: prev.highlights.filter((_, i) => i !== index),
        };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default golf lesson copy, US Letter paper size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headlineTop, headlineBottom);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector flyer for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const inputBaseClass =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

  const controls = (
    <>
      {/* 1. Headline & Intro */}
      <section aria-labelledby="section-headline" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-headline" className="text-xs font-semibold text-slate-900">
            1. Headline &amp; Intro
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-top" className="text-xs font-medium text-slate-700">
                Headline Line 1
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineTop.length}/18
              </span>
            </div>
            <input
              id="headline-top"
              type="text"
              value={headlineTop}
              maxLength={18}
              onChange={(e) => updateFormField('headlineTop', e.target.value)}
              placeholder="GOLF"
              className={inputBaseClass}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-bottom" className="text-xs font-medium text-slate-700">
                Headline Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineBottom.length}/18
              </span>
            </div>
            <input
              id="headline-bottom"
              type="text"
              value={headlineBottom}
              maxLength={18}
              onChange={(e) => updateFormField('headlineBottom', e.target.value)}
              placeholder="LESSON"
              className={inputBaseClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-tagline" className="text-xs font-medium text-slate-700">
              Intro Message
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {tagline.length}/160
            </span>
          </div>
          <textarea
            id="flyer-tagline"
            rows={3}
            value={tagline}
            maxLength={160}
            onChange={(e) => updateFormField('tagline', e.target.value)}
            placeholder="Golf teaches us that hard work, focus, and persistence can turn any challenge into a victory"
            className={`${inputBaseClass} resize-none leading-relaxed`}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Promotional Badge */}
      <section aria-labelledby="section-badge" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-badge" className="text-xs font-semibold text-slate-900">
            2. Promotional Badge
          </h2>
          <button
            type="button"
            role="switch"
            aria-checked={showBadge}
            aria-label="Show offer badge on flyer"
            onClick={() => updateFormField('showBadge', !showBadge)}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
          >
            <span>{showBadge ? 'Visible' : 'Hidden'}</span>
            <span
              aria-hidden="true"
              className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                showBadge ? 'bg-slate-900 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
            </span>
          </button>
        </div>

        {showBadge ? (
          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1">
                <label htmlFor="badge-top" className="text-xs font-medium text-slate-700">
                  Offer Value
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {badgeTop.length}/10
                </span>
              </div>
              <input
                id="badge-top"
                type="text"
                value={badgeTop}
                maxLength={10}
                onChange={(e) => updateFormField('badgeTop', e.target.value)}
                placeholder="35%"
                className={inputBaseClass}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1">
                <label htmlFor="badge-bottom" className="text-xs font-medium text-slate-700">
                  Offer Label
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {badgeBottom.length}/12
                </span>
              </div>
              <input
                id="badge-bottom"
                type="text"
                value={badgeBottom}
                maxLength={12}
                onChange={(e) => updateFormField('badgeBottom', e.target.value)}
                placeholder="OFF"
                className={inputBaseClass}
              />
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500 leading-relaxed">
            The hexagon offer badge is hidden from the flyer preview and exported PDF.
          </p>
        )}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Lesson Highlights */}
      <section aria-labelledby="section-highlights" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-highlights" className="text-xs font-semibold text-slate-900">
            3. Lesson Highlights
          </h2>
          <span className="text-[11px] text-slate-500 font-mono font-tabular">
            {highlights.length}/{MAX_HIGHLIGHTS} items
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="highlights-heading" className="text-xs font-medium text-slate-700">
              Section Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {highlightsHeading.length}/38
            </span>
          </div>
          <input
            id="highlights-heading"
            type="text"
            value={highlightsHeading}
            maxLength={38}
            onChange={(e) => updateFormField('highlightsHeading', e.target.value)}
            placeholder="OUR GOLF LESSONS INCLUDE"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-slate-700 block">
            Bullet Points
          </span>
          {highlights.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item}
                maxLength={50}
                aria-label={`Lesson highlight ${idx + 1}`}
                onChange={(e) => handleUpdateHighlight(idx, e.target.value)}
                placeholder={`Highlight ${idx + 1}`}
                className={inputBaseClass}
              />
              <button
                type="button"
                onClick={() => handleRemoveHighlight(idx)}
                disabled={highlights.length <= 1}
                aria-label={`Remove highlight ${idx + 1}`}
                className="w-10 h-10 shrink-0 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}

          {highlights.length < MAX_HIGHLIGHTS ? (
            <button
              type="button"
              onClick={handleAddHighlight}
              className="w-full min-h-[38px] px-3 py-2 rounded-xl border border-dashed border-slate-300 text-xs font-medium text-slate-700 hover:border-slate-900 hover:text-slate-900 hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add highlight</span>
            </button>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Contact Information */}
      <section aria-labelledby="section-contact" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-contact" className="text-xs font-semibold text-slate-900">
            4. Contact Details
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Blank lines hide
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-heading" className="text-xs font-medium text-slate-700">
              Section Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {contactHeading.length}/28
            </span>
          </div>
          <input
            id="contact-heading"
            type="text"
            value={contactHeading}
            maxLength={28}
            onChange={(e) => updateFormField('contactHeading', e.target.value)}
            placeholder="CONTACT US"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-phone" className="text-xs font-medium text-slate-700">
              Phone Number
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {phone.length}/28
            </span>
          </div>
          <input
            id="contact-phone"
            type="text"
            value={phone}
            maxLength={28}
            onChange={(e) => updateFormField('phone', e.target.value)}
            placeholder="(555) 234-5678"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-website" className="text-xs font-medium text-slate-700">
              Website or Booking Link
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {website.length}/46
            </span>
          </div>
          <input
            id="contact-website"
            type="text"
            value={website}
            maxLength={46}
            onChange={(e) => updateFormField('website', e.target.value)}
            placeholder="www.fairwaygolfacademy.com"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-address" className="text-xs font-medium text-slate-700">
              Location / Address
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {address.length}/54
            </span>
          </div>
          <input
            id="contact-address"
            type="text"
            value={address}
            maxLength={54}
            onChange={(e) => updateFormField('address', e.target.value)}
            placeholder="450 Fairway Drive, Pinehurst"
            className={inputBaseClass}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 5. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            5. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 32–80 lb (120–216 gsm) matte brochure or cardstock paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          the angled geometric frames and margins stay accurately aligned.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. 36 pt Safe Margins
          </strong>
          All vector artwork and contact text sit inside a 0.5 in (12.7 mm) safe margin so pro
          shop bulletin flyers never clip on standard printers.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp Vector Artwork
          </strong>
          Both golf illustrations, hexagon badge, and headlines export as pure scalable vectors for
          razor-sharp home inkjet or commercial print-shop output.
        </div>
      </div>
    </section>
  );

  const flyerData: GolfFlyerData = {
    headlineTop,
    headlineBottom,
    tagline,
    showBadge,
    badgeTop,
    badgeBottom,
    highlightsHeading,
    highlights,
    contactHeading,
    phone,
    website,
    address,
  };

  return (
    <WorkspaceLayout
      toolTitle="Modern Golf Lesson Flyer Maker"
      toolSubtitle="Customize headlines, offer badge, highlights & contact info"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <GolfFlyerCanvas
          data={flyerData}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
