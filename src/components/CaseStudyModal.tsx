import React, { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { CaseStudyItem } from '../data/portfolioData';
import { CaseDiagram } from './CaseDiagram';

interface CaseStudyModalProps {
  item: CaseStudyItem | null;
  onClose: () => void;
  labels: {
    close: string;
    stackLabel: string;
    deliverablesLabel: string;
  };
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ item, onClose, labels }) => {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-mono tabular-nums">
              <span>{item.index}</span>
              <span aria-hidden="true">·</span>
              <span>{item.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.period}</span>
            </div>
            <h3 id="case-modal-title" className="text-xl sm:text-2xl font-semibold text-zinc-950">
              {item.title}
            </h3>
            <p className="text-sm text-zinc-600">{item.context}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <CaseDiagram type={item.diagramType} />

          <p className="text-base leading-relaxed text-zinc-700">{item.summary}</p>

          <div className="border-t border-zinc-200 pt-5">
            <h4 className="text-sm font-semibold text-zinc-950 mb-3">{labels.deliverablesLabel}</h4>
            <ul className="space-y-2.5">
              {item.deliverables.map((entry, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700">
                  <Check className="h-4 w-4 shrink-0 text-[#007A3D] mt-1" />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-zinc-200 pt-5">
            <h4 className="text-sm font-semibold text-zinc-950 mb-2">{labels.stackLabel}</h4>
            <p className="text-sm text-zinc-600 font-mono">
              {item.stack.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
