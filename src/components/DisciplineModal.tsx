import React, { useEffect } from 'react';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { DisciplineItem, BUSINESS } from '../data/studioData';

interface DisciplineModalProps {
  discipline: DisciplineItem | null;
  onClose: () => void;
  onBookConsultation: (topic: string) => void;
}

export const DisciplineModal: React.FC<DisciplineModalProps> = ({
  discipline,
  onClose,
  onBookConsultation,
}) => {
  useEffect(() => {
    if (!discipline) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [discipline, onClose]);

  if (!discipline) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A18]/55 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discipline-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#D6D6CF] text-[#181A18]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-5 bg-[#FFFFFF] border-b border-[#D6D6CF]">
          <div className="flex items-center gap-3 text-xs font-mono text-[#525650]">
            <span className="tabular-nums">{discipline.index}</span>
            <span aria-hidden="true">·</span>
            <span>SITE COORDINATION SPEC</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 text-[#525650] hover:text-[#181A18] hover:bg-[#EEEEEA] transition-colors cursor-pointer"
            aria-label="Close specification sheet"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-8 py-7 space-y-7">
          <div className="space-y-3">
            <p className="text-xs text-[#525650] tracking-wide">{discipline.subtitle}</p>
            <h3
              id="discipline-modal-title"
              className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#181A18]"
            >
              {discipline.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#525650] max-w-[60ch]">
              {discipline.summary}
            </p>
          </div>

          <div className="border border-[#D6D6CF] bg-[#F6F6F4] p-5">
            <p className="text-[11px] font-mono text-[#525650] mb-1.5">EXECUTION STANDARD</p>
            <p className="text-sm text-[#181A18] leading-relaxed">{discipline.toleranceNote}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-1">
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-[#233D35] border-b border-[#D6D6CF] pb-2">
                DESIGNER COORDINATION
              </h4>
              <ul className="space-y-2.5">
                {discipline.coordinationFocus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#181A18]">
                    <Check className="w-3.5 h-3.5 text-[#233D35] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-[#233D35] border-b border-[#D6D6CF] pb-2">
                  HANDOVER DELIVERABLES
                </h4>
                <ul className="space-y-2">
                  {discipline.deliverables.map((item) => (
                    <li key={item} className="text-sm text-[#525650] leading-relaxed flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#8E7147]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-mono text-[#525650]">BEST SUITED FOR</p>
                <p className="text-sm text-[#181A18] leading-relaxed">{discipline.idealFor}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#D6D6CF]">
            <a
              href={BUSINESS.phoneHref}
              className="text-sm text-[#525650] hover:text-[#181A18] font-mono tabular-nums whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#D6D6CF] hover:decoration-[#181A18] transition-colors"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookConsultation(discipline.title);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#233D35] text-[#F6F6F4] hover:bg-[#1A2F28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discuss this scope</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
