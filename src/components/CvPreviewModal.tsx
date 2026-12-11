import React, { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CV_PDF_URL } from '../data/portfolioData';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
  labels: {
    title: string;
    subtitle: string;
    downloadBtn: string;
    closeBtn: string;
    fallbackText: string;
  };
}

export const CvPreviewModal: React.FC<CvPreviewModalProps> = ({ open, onClose, labels }) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4">
          <div>
            <h3 id="cv-modal-title" className="text-base sm:text-lg font-semibold text-zinc-950">
              {labels.title}
            </h3>
            <p className="text-xs text-zinc-500">{labels.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={CV_PDF_URL}
              download="Ibrahim_Alnablsi_ATS_CV_EN_AR.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[#007A3D] px-4 py-2 text-xs font-medium text-white hover:bg-[#005F2F] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{labels.downloadBtn}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={labels.closeBtn}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-zinc-100">
          <iframe
            src={CV_PDF_URL}
            title={labels.title}
            className="h-full w-full border-0"
          />
        </div>

        <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-2.5 text-xs text-zinc-600">
          {labels.fallbackText}
        </div>
      </div>
    </div>
  );
};
