import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Printer,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { FEE_COLUMNS, FEE_STRUCTURE_2027 } from '@/src/config/feeStructure';

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface FeeStructureModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfViewUrl: string;
  downloadHref: string;
}

export const FeeStructureModal: React.FC<FeeStructureModalProps> = ({
  isOpen,
  onClose,
  pdfViewUrl,
  downloadHref,
}) => {
  const [viewMode, setViewMode] = useState<'pdf' | 'document'>('pdf');
  const [zoom, setZoom] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const pagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || viewMode !== 'pdf') return;
    const container = pagesContainerRef.current;
    if (!container) return;

    let cancelled = false;
    setLoadingPdf(true);
    setPdfError(null);
    container.innerHTML = '';

    const loadingTask = getDocument({ url: pdfViewUrl });

    (async () => {
      try {
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;
        setPageCount(pdfDoc.numPages);

        const availableWidth = Math.max(container.clientWidth - 32, 280);
        const targetCssWidth = Math.min(availableWidth, 860) * zoom;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const cssScale = targetCssWidth / baseViewport.width;
          const displayViewport = page.getViewport({ scale: cssScale });
          const renderViewport = page.getViewport({ scale: cssScale * dpr });

          const wrapper = document.createElement('div');
          wrapper.className =
            'bg-white rounded-xl shadow-md border border-[#DCE8E2] overflow-hidden mx-auto';
          wrapper.style.width = `${Math.floor(displayViewport.width)}px`;

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = `${Math.floor(displayViewport.width)}px`;
          canvas.style.height = `${Math.floor(displayViewport.height)}px`;
          canvas.className = 'block';
          canvas.setAttribute(
            'aria-label',
            `Fee Structure Page ${pageNum} of ${pdfDoc.numPages}`
          );

          wrapper.appendChild(canvas);
          container.appendChild(wrapper);

          await page.render({
            canvas,
            viewport: renderViewport,
          }).promise;
        }
      } catch (err) {
        if (!cancelled) {
          setPdfError(
            err instanceof Error
              ? err.message
              : 'Unable to render the PDF inline.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingPdf(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [isOpen, viewMode, pdfViewUrl, zoom]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#071B3A]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fee-pdf-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[90vh] rounded-2xl bg-white border border-[#DCE8E2] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header Toolbar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-[#DCE8E2] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-[#F0F7F4] text-[#0A2A6B] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#287D19]">
                    {FEE_STRUCTURE_2027.academicYear} · Royal Metropolis Academy
                    {pageCount > 0 && viewMode === 'pdf'
                      ? ` · ${pageCount} Pages`
                      : ''}
                  </p>
                  <h3
                    id="fee-pdf-modal-title"
                    className="font-display font-bold text-base sm:text-lg text-[#071B3A] truncate"
                  >
                    Official 2027 Fee Structure
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="inline-flex rounded-full bg-[#F6FAF8] border border-[#DCE8E2] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('pdf')}
                    className={[
                      'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer',
                      viewMode === 'pdf'
                        ? 'bg-[#0A2A6B] text-white'
                        : 'text-[#314158] hover:text-[#071B3A]',
                    ].join(' ')}
                  >
                    PDF Document
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('document')}
                    className={[
                      'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer',
                      viewMode === 'document'
                        ? 'bg-[#0A2A6B] text-white'
                        : 'text-[#314158] hover:text-[#071B3A]',
                    ].join(' ')}
                  >
                    Full Schedule
                  </button>
                </div>

                {viewMode === 'pdf' && (
                  <div className="hidden sm:inline-flex items-center rounded-full border border-[#DCE8E2] bg-[#F6FAF8] px-1">
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                      aria-label="Zoom out PDF"
                      className="p-1.5 text-[#314158] hover:text-[#071B3A] cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-1.5 text-xs font-semibold text-[#071B3A] tabular-nums">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.25).toFixed(2)))}
                      aria-label="Zoom in PDF"
                      className="p-1.5 text-[#314158] hover:text-[#071B3A] cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <a
                  href={pdfViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full border border-[#0A2A6B]/25 text-xs font-semibold text-[#0A2A6B] hover:bg-[#F0F7F4] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Open Tab</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full border border-[#0A2A6B]/25 text-xs font-semibold text-[#0A2A6B] hover:bg-[#F0F7F4] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                <a
                  href={downloadHref}
                  download="Royal_Metropolis_Fee_Structure_2027.pdf"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full rm-gradient text-xs sm:text-sm font-semibold text-white hover:brightness-105 transition-all"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close fee structure viewer"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#3C4B62] hover:bg-[#F0F7F4] hover:text-[#071B3A] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {viewMode === 'pdf' ? (
              <div className="flex-1 overflow-auto bg-[#EEF3F1] p-4 sm:p-6">
                {loadingPdf && (
                  <div className="flex items-center justify-center gap-2.5 py-10 text-sm font-medium text-[#314158]">
                    <Loader2 className="w-4 h-4 animate-spin text-[#0A2A6B]" />
                    <span>Opening Official 2027 Fee Structure PDF…</span>
                  </div>
                )}

                {pdfError && (
                  <div className="max-w-lg mx-auto my-8 rounded-xl bg-white border border-[#DCE8E2] p-6 text-center space-y-4">
                    <p className="text-sm text-[#314158]">
                      Inline PDF rendering was interrupted ({pdfError}). You can
                      open the PDF in a new tab, download it, or switch to the
                      Full Schedule view.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <a
                        href={pdfViewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full rm-gradient text-sm font-semibold text-white"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Open PDF in New Tab</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setViewMode('document')}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[#0A2A6B]/25 text-sm font-semibold text-[#0A2A6B] cursor-pointer"
                      >
                        View Full Schedule
                      </button>
                    </div>
                  </div>
                )}

                <div ref={pagesContainerRef} className="space-y-5" />
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-[#F6FAF8]">
                {/* Day Scholars */}
                <section className="rounded-xl bg-white border border-[#DCE8E2] p-5 sm:p-6 space-y-3">
                  <h4 className="font-display text-lg font-bold text-[#071B3A]">
                    1. {FEE_STRUCTURE_2027.dayScholars.title} (KSh / Term)
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[620px] text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#071B3A] text-white">
                          <th className="py-2.5 px-3">Fee Item</th>
                          {FEE_COLUMNS.map((c) => (
                            <th key={c.key} className="py-2.5 px-3 text-right">
                              {c.label} {c.sublabel ? `(${c.sublabel})` : ''}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE8E2]">
                        {FEE_STRUCTURE_2027.dayScholars.rows.map((r) => (
                          <tr key={r.item}>
                            <td className="py-2.5 px-3 font-semibold text-[#071B3A]">
                              {r.item}
                            </td>
                            {FEE_COLUMNS.map((c) => (
                              <td
                                key={c.key}
                                className="py-2.5 px-3 text-right tabular-nums"
                              >
                                {r.values[c.key]}
                              </td>
                            ))}
                          </tr>
                        ))}
                        <tr className="bg-[#EEF7F3] font-bold text-[#0A2A6B]">
                          <td className="py-2.5 px-3">Total Per Term</td>
                          {FEE_COLUMNS.map((c) => (
                            <td
                              key={c.key}
                              className="py-2.5 px-3 text-right tabular-nums"
                            >
                              {FEE_STRUCTURE_2027.dayScholars.totals[c.key]}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Boarders */}
                <section className="rounded-xl bg-white border border-[#DCE8E2] p-5 sm:p-6 space-y-3">
                  <h4 className="font-display text-lg font-bold text-[#071B3A]">
                    2. {FEE_STRUCTURE_2027.boarders.title} (KSh / Term)
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[620px] text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#071B3A] text-white">
                          <th className="py-2.5 px-3">Fee Item</th>
                          {FEE_COLUMNS.map((c) => (
                            <th key={c.key} className="py-2.5 px-3 text-right">
                              {c.label} {c.sublabel ? `(${c.sublabel})` : ''}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE8E2]">
                        {FEE_STRUCTURE_2027.boarders.rows.map((r) => (
                          <tr key={r.item}>
                            <td className="py-2.5 px-3 font-semibold text-[#071B3A]">
                              {r.item}
                            </td>
                            {FEE_COLUMNS.map((c) => (
                              <td
                                key={c.key}
                                className="py-2.5 px-3 text-right tabular-nums"
                              >
                                {r.values[c.key]}
                              </td>
                            ))}
                          </tr>
                        ))}
                        <tr className="bg-[#EEF7F3] font-bold text-[#0A2A6B]">
                          <td className="py-2.5 px-3">Total Per Term</td>
                          {FEE_COLUMNS.map((c) => (
                            <td
                              key={c.key}
                              className="py-2.5 px-3 text-right tabular-nums"
                            >
                              {FEE_STRUCTURE_2027.boarders.totals[c.key]}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Other Charges & Payment Accounts */}
                <section className="grid md:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-white border border-[#DCE8E2] p-5 space-y-3">
                    <h4 className="font-display text-base font-bold text-[#071B3A]">
                      3. Other Charges (Term 1 unless stated)
                    </h4>
                    <ul className="divide-y divide-[#DCE8E2] text-xs sm:text-sm">
                      {FEE_STRUCTURE_2027.otherCharges.map((c) => (
                        <li key={c.item} className="py-2 flex justify-between gap-3">
                          <span>
                            <strong className="text-[#071B3A]">{c.item}</strong>{' '}
                            <span className="text-[#5C6F87]">({c.appliesTo})</span>
                          </span>
                          <span className="font-semibold text-[#0A2A6B] shrink-0">
                            {c.amount}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-white border border-[#DCE8E2] p-5 space-y-3">
                    <h4 className="font-display text-base font-bold text-[#071B3A]">
                      4. Payment Accounts
                    </h4>
                    <div className="text-xs space-y-1.5 text-[#314158]">
                      {FEE_STRUCTURE_2027.mpesaAccounts.map((acc) => (
                        <p key={`${acc.channel}-${acc.account}`}>
                          <strong className="text-[#071B3A]">{acc.channel}:</strong>{' '}
                          Paybill <span className="font-mono">{acc.paybill}</span> ·
                          Acct <span className="font-mono">{acc.account}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
