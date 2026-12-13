import { ACADEMY_IMAGES, ACADEMY_INFO } from '../data/academyData';
import { ImageFrame } from './ImageFrame';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E5E2DC] bg-white py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Photograph with Archival Figure Caption */}
          <Reveal className="lg:col-span-6">
            <figure>
              <ImageFrame
                src={ACADEMY_IMAGES.aboutLibrary}
                alt="Quiet reading room and reference library for Commerce and Arts students at LEAD Academy"
                fallbackTitle="LEAD Academy Study Hall"
                className="aspect-[4/3] w-full rounded-[10px] border border-[#171717]/10"
              />
              <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#171717]/60">
                <span>Academic study &amp; reference environment — Representative campus view</span>
                <span className="font-medium text-[#171717]/80">Anantnag, Kashmir</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right Editorial Narrative Column */}
          <Reveal delay={0.08} className="lg:col-span-6 lg:pl-4">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#C51E2B]">
              About the Academy
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-[clamp(1.85rem,3vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#171717] [text-wrap:balance]"
            >
              Where Ambition Meets Direction
            </h2>

            <div className="mt-6 space-y-5 text-[15.5px] leading-[1.75] text-[#171717]/78">
              <p>
                <strong className="font-semibold text-[#171717]">
                  {ACADEMY_INFO.name} — {ACADEMY_INFO.tagline}
                </strong>{' '}
                is a dedicated educational institute on K.P. Road, Anantnag, built specifically for
                students pursuing Commerce and Arts &amp; Humanities.
              </p>
              <p>
                While most coaching centres treat Commerce and Humanities as secondary streams, LEAD
                Academy places them at the core of its teaching culture. Every classroom lecture,
                reading assignment, and assessment is designed to build clear conceptual reasoning,
                disciplined study habits, and confident examination writing.
              </p>
              <p>
                Our purpose is straightforward: give students in South Kashmir a serious, structured
                academic environment where questions are welcomed, fundamentals are taught with
                patience, and long-term academic goals receive consistent direction.
              </p>
            </div>

            {/* Clean Hairline Institutional Summary */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E2DC] pt-7 sm:grid-cols-3">
              <div>
                <p className="font-display text-[14px] font-bold text-[#171717]">
                  Dedicated Focus
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#171717]/68">
                  Exclusively committed to Commerce and Arts &amp; Humanities streams.
                </p>
              </div>
              <div>
                <p className="font-display text-[14px] font-bold text-[#171717]">
                  Central Anantnag
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#171717]/68">
                  Accessible campus located near Axis Bank on K.P. Road.
                </p>
              </div>
              <div>
                <p className="font-display text-[14px] font-bold text-[#171717]">
                  Guided Preparation
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#171717]/68">
                  Structured syllabus coverage paired with regular answer evaluation.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
