import { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { ACADEMY_INFO, buildWhatsAppUrl } from '../data/academyData';

interface FloatingEnquiryPanelProps {
  onOpenFullForm: (stream: 'Commerce' | 'Arts & Humanities') => void;
}

export function FloatingEnquiryPanel({ onOpenFullForm }: FloatingEnquiryPanelProps) {
  const [open, setOpen] = useState(false);
  const [stream, setStream] = useState<'Commerce' | 'Arts & Humanities'>('Commerce');
  const [studentClass, setStudentClass] = useState('Class 11');

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open]);

  const quickMessage = `Hello LEAD Academy, I would like quick admission details for ${stream} (${studentClass}).`;

  return (
    <div className="fixed right-6 bottom-6 z-40 hidden lg:block">
      {open ? (
        <div
          role="dialog"
          aria-label="Quick Admission Enquiry"
          className="glass-panel-floating w-[320px] rounded-[12px] p-5 text-[#171717]"
        >
          <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3">
            <div>
              <p className="font-display text-[14px] font-bold text-[#171717]">
                Quick Admission Enquiry
              </p>
              <p className="text-[11.5px] text-[#171717]/60">{ACADEMY_INFO.locationShort}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick enquiry panel"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-[#171717]/70 transition-colors hover:bg-[#171717]/8 hover:text-[#171717] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3.5">
            <div>
              <label htmlFor="quick-stream" className="block text-[12px] font-medium text-[#171717]/75">
                Preferred Stream
              </label>
              <select
                id="quick-stream"
                value={stream}
                onChange={(e) => setStream(e.target.value as 'Commerce' | 'Arts & Humanities')}
                className="mt-1.5 w-full min-h-[40px] rounded-[8px] border border-[#171717]/15 bg-white px-3 text-[13.5px] text-[#171717] focus:border-[#C51E2B] focus:outline-none"
              >
                <option value="Commerce">Commerce</option>
                <option value="Arts & Humanities">Arts &amp; Humanities</option>
              </select>
            </div>

            <div>
              <label htmlFor="quick-class" className="block text-[12px] font-medium text-[#171717]/75">
                Class
              </label>
              <select
                id="quick-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="mt-1.5 w-full min-h-[40px] rounded-[8px] border border-[#171717]/15 bg-white px-3 text-[13.5px] text-[#171717] focus:border-[#C51E2B] focus:outline-none"
              >
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <a
                href={buildWhatsAppUrl(quickMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#C51E2B] px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenFullForm(stream);
                }}
                className="inline-flex min-h-[40px] w-full items-center justify-center rounded-[8px] border border-[#171717]/18 bg-white/80 px-4 py-2 text-[12.5px] font-medium text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-white cursor-pointer"
              >
                Open Full Admission Form
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="glass-panel-floating inline-flex min-h-[44px] items-center gap-2.5 rounded-[10px] px-4 py-2.5 text-[13px] font-semibold text-[#171717] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C51E2B]/40 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51E2B]"
        >
          <MessageCircle className="h-4 w-4 text-[#C51E2B]" aria-hidden="true" />
          <span>Admission Enquiry</span>
        </button>
      )}
    </div>
  );
}
