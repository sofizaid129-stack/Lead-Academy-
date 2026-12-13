import { useState } from 'react';
import { ACHIEVEMENT_PLACEHOLDERS, ACADEMY_IMAGES } from '../data/academyData';
import { Reveal } from './Reveal';

type StreamFilter = 'All' | 'Commerce' | 'Arts & Humanities';

export function ResultsSection() {
  const [filter, setFilter] = useState<StreamFilter>('All');

  const filteredSlots =
    filter === 'All'
      ? ACHIEVEMENT_PLACEHOLDERS
      : ACHIEVEMENT_PLACEHOLDERS.filter((slot) => slot.stream === filter);

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="relative overflow-hidden border-b border-white/10 bg-[#171717] py-12 text-white sm:py-16 md:py-24 lg:py-28"
    >
      {/* Subtle architectural background photograph at very low luminance to enrich glass refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
      >
        <img
          src={ACADEMY_IMAGES.campusLecture}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center grayscale"
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Section Header + Interactive Stream Filter */}
        <Reveal className="grid grid-cols-1 items-end gap-6 pb-10 sm:gap-8 sm:pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#E54D59]">
              Student Achievements
            </p>
            <h2
              id="results-heading"
              className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance] sm:mt-3"
            >
              Academic Results &amp; Distinctions
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-[14.5px] leading-[1.68] text-white/75 sm:mt-4 sm:text-[15px]">
              This section is structured to publish verified JKBOSE and CBSE board examination
              achievements from LEAD Academy. No student names, marks, ranks, or statistics are
              fabricated in this demonstration.
            </p>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div
              role="group"
              aria-label="Filter achievement placeholder slots by stream"
              className="flex w-full items-center gap-1 rounded-[8px] border border-white/15 bg-white/8 p-1 sm:inline-flex sm:w-auto"
            >
              {(['All', 'Commerce', 'Arts & Humanities'] as StreamFilter[]).map((option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    aria-pressed={isActive}
                    className={`flex-1 min-h-[38px] rounded-[6px] px-2.5 py-1.5 text-[12px] font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer sm:flex-none sm:px-3.5 sm:text-[12.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isActive
                        ? 'bg-[#C51E2B] text-white'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {option === 'Arts & Humanities' ? (
                      <>
                        <span className="sm:hidden">Arts</span>
                        <span className="hidden sm:inline">Arts &amp; Humanities</span>
                      </>
                    ) : (
                      option
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Selective Frosted-Glass Student Achievement Overlays */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {filteredSlots.map((slot, index) => (
            <Reveal key={slot.id} delay={index * 0.05}>
              <article className="glass-dark-subtle flex h-full flex-col justify-between rounded-[10px] p-5 transition-transform duration-200 sm:p-6 sm:hover:-translate-y-0.5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 text-[12px] sm:pb-3.5">
                    <span className="font-display font-bold tabular-nums text-[#E54D59]">
                      {slot.slotCode}
                    </span>
                    <span className="text-white/65">{slot.stream}</span>
                  </div>

                  <h3 className="mt-4 font-display text-[18px] font-bold leading-snug text-white sm:mt-5 sm:text-[19px]">
                    {slot.title}
                  </h3>

                  <dl className="mt-4 space-y-3 text-[13.5px] sm:mt-5">
                    <div>
                      <dt className="text-[11.5px] text-white/55">Student Name</dt>
                      <dd className="mt-0.5 font-medium text-white/90">{slot.studentPlaceholder}</dd>
                    </div>
                    <div>
                      <dt className="text-[11.5px] text-white/55">Examination Result</dt>
                      <dd className="mt-0.5 font-display font-semibold tabular-nums text-white">
                        {slot.scorePlaceholder}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11.5px] text-white/55">Session &amp; Board</dt>
                      <dd className="mt-0.5 text-white/80">{slot.sessionPlaceholder}</dd>
                    </div>
                  </dl>
                </div>

                <p className="mt-5 border-t border-white/12 pt-3.5 text-[12px] leading-[1.55] text-white/60 sm:mt-6 sm:pt-4">
                  Demo Placeholder · {slot.note}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Structured Official Results Ledger Preview (Zero Invented Numbers) */}
        <Reveal delay={0.12} className="mt-6 sm:mt-8">
          <div className="glass-dark rounded-[10px] p-5 sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-[12px] font-semibold tracking-[0.04em] text-[#E54D59]">
                  Annual Examination Record Format
                </p>
                <h3 className="mt-2 font-display text-[20px] font-bold text-white">
                  Verified Academy Results Ledger
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-white/75">
                  Once official board result sheets are provided by LEAD Academy, verified batch
                  highlights and merit rolls will populate this register directly.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-5 sm:grid-cols-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div>
                    <p className="text-[12px] text-white/55">Board Distinctions</p>
                    <p className="mt-1.5 font-display text-[17px] font-bold tabular-nums text-white">
                      Pending Data
                    </p>
                    <p className="mt-1 text-[11.5px] text-white/55">Class 12 Annual Session</p>
                  </div>
                  <div>
                    <p className="text-[12px] text-white/55">Commerce Merit Roll</p>
                    <p className="mt-1.5 font-display text-[17px] font-bold tabular-nums text-white">
                      Pending Data
                    </p>
                    <p className="mt-1 text-[11.5px] text-white/55">Subject-wise verified scores</p>
                  </div>
                  <div>
                    <p className="text-[12px] text-white/55">Humanities Merit Roll</p>
                    <p className="mt-1.5 font-display text-[17px] font-bold tabular-nums text-white">
                      Pending Data
                    </p>
                    <p className="mt-1 text-[11.5px] text-white/55">Subject-wise verified scores</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
