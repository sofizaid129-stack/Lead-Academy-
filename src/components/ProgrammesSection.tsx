import { ArrowRight } from 'lucide-react';
import { PROGRAMMES, buildWhatsAppUrl } from '../data/academyData';
import { Reveal } from './Reveal';

interface ProgrammesSectionProps {
  onSelectStreamEnquiry: (stream: 'Commerce' | 'Arts & Humanities') => void;
}

export function ProgrammesSection({ onSelectStreamEnquiry }: ProgrammesSectionProps) {
  const commerce = PROGRAMMES[0];
  const arts = PROGRAMMES[1];

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Section Introduction */}
        <Reveal className="grid grid-cols-1 items-end gap-5 pb-10 sm:gap-6 sm:pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#C51E2B]">
              Academic Programmes
            </p>
            <h2
              id="courses-heading"
              className="mt-2.5 font-display text-[clamp(1.75rem,3.1vw,2.8rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] [text-wrap:balance] sm:mt-3"
            >
              Two Dedicated Streams.
              <br />
              Focused Instruction.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[14.5px] leading-[1.65] text-[#171717]/70 lg:ml-auto lg:max-w-[42ch] lg:text-left">
              Structured senior-secondary coaching tailored to Commerce and Arts &amp; Humanities
              students in Anantnag. Subject combinations and batch details below are editable demo
              content.
            </p>
          </div>
        </Reveal>

        {/* PROGRAMME 01: COMMERCE — Warm Architectural Light Composition with Light Frosted-Glass Boxes */}
        <Reveal className="rounded-[12px] border border-[#E5E2DC] bg-[#F3F1EC] p-4 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Thesis */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-semibold text-[#171717]/60 sm:text-[13px]">
                  <span className="font-display tabular-nums text-[#C51E2B]">{commerce.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{commerce.subtitle}</span>
                </div>

                <h3 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-extrabold tracking-[-0.025em] text-[#171717] sm:mt-4">
                  {commerce.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#171717]/78 sm:mt-4 sm:text-[15px]">
                  {commerce.overview}
                </p>

                <dl className="mt-6 space-y-4 border-t border-[#171717]/10 pt-5 text-[13.5px] sm:mt-8 sm:pt-6">
                  <div>
                    <dt className="font-semibold text-[#171717]">Eligibility</dt>
                    <dd className="mt-1 text-[#171717]/72">{commerce.eligibility}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#171717]">Academic Structure</dt>
                    <dd className="mt-1 text-[#171717]/72">{commerce.format}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-[#171717]/10 pt-5 sm:mt-8 sm:pt-6">
                <p className="text-[12px] leading-[1.5] text-[#171717]/55">{commerce.demoNotice}</p>
                <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectStreamEnquiry('Commerce')}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#C51E2B] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] cursor-pointer sm:w-auto sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    Enquire for Commerce
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello LEAD Academy, I would like admission details for the Commerce programme.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[8px] border border-[#171717]/20 bg-white/80 px-4 py-2.5 text-[13.5px] font-medium text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-white sm:w-auto sm:whitespace-nowrap"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Right Course Information Frosted-Glass Boxes */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#171717]/10 pb-3">
                <span className="font-display text-[13.5px] font-bold text-[#171717]">
                  Core Subjects &amp; Focus Areas
                </span>
                <span className="text-[12px] text-[#171717]/55">Editable Sample Curriculum</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {commerce.subjects.map((subject, idx) => (
                  <div
                    key={subject.title}
                    className="glass-light flex flex-col justify-between rounded-[10px] p-4 transition-transform duration-200 sm:p-5 sm:hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="font-display text-[12px] font-bold tabular-nums text-[#C51E2B]">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-1.5 font-display text-[15.5px] font-bold text-[#171717] sm:mt-2 sm:text-[16px]">
                        {subject.title}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#171717]/74 sm:mt-2">
                        {subject.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* PROGRAMME 02: ARTS & HUMANITIES — Contrasting Charcoal Architectural Composition with Dark-Tinted Frosted Glass */}
        <Reveal delay={0.08} className="mt-6 rounded-[12px] bg-[#171717] p-4 text-white sm:mt-8 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Dark Frosted-Glass Subject Boxes (Reversed visual rhythm vs Commerce) */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-white/15 pb-3">
                <span className="font-display text-[13.5px] font-bold text-white">
                  Core Disciplines &amp; Seminar Focus
                </span>
                <span className="text-[12px] text-white/60">Editable Sample Curriculum</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {arts.subjects.map((subject, idx) => (
                  <div
                    key={subject.title}
                    className="glass-dark-subtle flex flex-col justify-between rounded-[10px] p-4 transition-transform duration-200 sm:p-5 sm:hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="font-display text-[12px] font-bold tabular-nums text-[#E54D59]">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-1.5 font-display text-[15.5px] font-bold tracking-[0.01em] text-white sm:mt-2 sm:text-[16px]">
                        {subject.title}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.62] text-white/80 sm:mt-2">
                        {subject.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Editorial Overview */}
            <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-semibold text-white/65 sm:text-[13px]">
                  <span className="font-display tabular-nums text-[#E54D59]">{arts.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{arts.subtitle}</span>
                </div>

                <h3 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-extrabold tracking-[-0.02em] text-white sm:mt-4">
                  {arts.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.7] text-white/80 sm:mt-4 sm:text-[15px]">
                  {arts.overview}
                </p>

                <dl className="mt-6 space-y-4 border-t border-white/15 pt-5 text-[13.5px] sm:mt-8 sm:pt-6">
                  <div>
                    <dt className="font-semibold text-white">Eligibility</dt>
                    <dd className="mt-1 text-white/75">{arts.eligibility}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white">Academic Structure</dt>
                    <dd className="mt-1 text-white/75">{arts.format}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5 sm:mt-8 sm:pt-6">
                <p className="text-[12px] leading-[1.5] text-white/55">{arts.demoNotice}</p>
                <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectStreamEnquiry('Arts & Humanities')}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#C51E2B] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] cursor-pointer sm:w-auto sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Enquire for Arts &amp; Humanities
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello LEAD Academy, I would like admission details for the Arts & Humanities programme.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[8px] border border-white/25 bg-white/10 px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-200 hover:bg-white/20 sm:w-auto sm:whitespace-nowrap"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
