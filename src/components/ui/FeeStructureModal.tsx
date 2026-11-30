import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, FileText, X } from 'lucide-react';
import { FEE_STRUCTURE_2027 } from '@/src/config/feeStructure';

interface FeeStructureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export async function downloadFeeStructurePdf(): Promise<void> {
  const response = await fetch(`${FEE_STRUCTURE_2027.pdfPath}?download=1`);
  if (!response.ok) {
    throw new Error('Unable to download the fee structure PDF.');
  }
  const blob = await response.blob();
  const blobUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = 'Royal_Metropolis_Fee_Structure_2027.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
}

export const FeeStructureModal: React.FC<FeeStructureModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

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

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(null);
    try {
      await downloadFeeStructurePdf();
    } catch (err) {
      setDownloadError(
        err instanceof Error ? err.message : 'Download failed. Please try again.'
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B3A]/80 backdrop-blur-sm"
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
            className="w-full max-w-4xl h-[86vh] rounded-2xl bg-white border border-[#DCE8E2] shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#DCE8E2] flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-[#F0F7F4] text-[#0A2A6B] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#287D19]">
                    {FEE_STRUCTURE_2027.academicYear}
                  </p>
                  <h3
                    id="fee-pdf-modal-title"
                    className="font-display font-bold text-base sm:text-lg text-[#071B3A] truncate"
                  >
                    Official 2027 Fee Structure (PDF)
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full rm-gradient text-xs sm:text-sm font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{downloading ? 'Downloading...' : 'Download PDF'}</span>
                </button>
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

            {downloadError && (
              <div
                role="alert"
                className="px-6 py-2 bg-[#FFF5F5] border-b border-[#E6C5C5] text-xs font-medium text-[#B71C1C]"
              >
                {downloadError}
              </div>
            )}

            <div className="flex-1 bg-[#F6FAF8] overflow-hidden">
              <iframe
                src={FEE_STRUCTURE_2027.pdfPath}
                title="Royal Metropolis Academy 2027 Fee Structure PDF"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
