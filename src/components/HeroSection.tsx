import { ArrowDownRight, MapPin } from 'lucide-react';
import { ACADEMY_IMAGES, ACADEMY_INFO } from '../data/academyData';
import { ImageFrame } from './ImageFrame';

interface HeroSectionProps {
  onEnquireClick: () => void;
}

export function HeroSection({ onEnquireClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-8 sm:py-14 md:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Typography Column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
            <div>
              {/* Quiet Location Indicator */}
              <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] font-medium text-[#171717]/75 sm:mb-7 sm:text-[13px]">
                <MapPin className="h-3.5 w-3.5 text-[#C51E2B] shrink-0" aria-hidden="true" />
                <span>{ACADEMY_INFO.locationShort}</span>
                <span aria-hidden="true" className="text-[#171717]/30">
                  ·
                </span>
                <span>K.P. Road</span>
              </div>

              <h1
                id="hero-heading"
                className="font-display text-[2.05rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#171717] [text-wrap:balance] sm:text-[2.75rem] lg:text-[clamp(2.85rem,4.2vw,3.75rem)]"
              >
                Great Education.
                <br />
                Greater Possibilities.
              </h1>

              <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.66] text-[#171717]/75 sm:mt-6 sm:text-[16px]">
                Build a strong academic foundation in Commerce and Arts with focused learning at{' '}
                <span className="font-medium text-[#171717]">{ACADEMY_INFO.name}</span>, Anantnag.
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href="#courses"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#C51E2B] px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] whitespace-nowrap sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  Explore Courses
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onEnquireClick}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[8px] border border-[#171717]/25 bg-white px-6 py-3 text-[14px] font-semibold text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-white whitespace-nowrap cursor-pointer sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51E2B]"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Quiet Institutional Grounding Strip */}
            <div className="mt-8 border-t border-[#E5E2DC] pt-5 sm:mt-12 sm:pt-6">
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
                <div>
                  <dt className="text-[11.5px] font-medium text-[#171717]/55 sm:text-[12px]">
                    Specialisation
                  </dt>
                  <dd className="mt-1 font-display text-[13.5px] font-bold text-[#171717] sm:text-[14px]">
                    Commerce &amp; Arts
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-medium text-[#171717]/55 sm:text-[12px]">
                    Campus
                  </dt>
                  <dd className="mt-1 font-display text-[13.5px] font-bold text-[#171717] sm:text-[14px]">
                    Near Axis Bank, K.P. Road
                  </dd>
                </div>
                <div className="col-span-2 border-t border-[#E5E2DC]/80 pt-3 sm:col-span-1 sm:border-t-0 sm:pt-0">
                  <dt className="text-[11.5px] font-medium text-[#171717]/55 sm:text-[12px]">
                    Admissions Desk
                  </dt>
                  <dd className="mt-1 font-display text-[13.5px] font-bold tabular-nums text-[#171717] sm:text-[14px]">
                    <a
                      href={`tel:${ACADEMY_INFO.phoneRaw}`}
                      className="transition-colors duration-200 hover:text-[#C51E2B]"
                    >
                      {ACADEMY_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Authentic Classroom Photography with Responsive Architectural Frosted-Glass Caption */}
          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-[10px] border border-[#171717]/10 bg-[#171717] sm:h-full sm:min-h-[460px] lg:min-h-[540px]">
              <ImageFrame
                src={ACADEMY_IMAGES.heroClassroom}
                alt="Students taking handwritten notes during an Economics and Commerce classroom session at LEAD Academy, Anantnag"
                loading="eager"
                fallbackTitle="LEAD Academy Classroom"
                className="aspect-[4/3] w-full sm:aspect-auto sm:h-full"
                imgClassName="h-full w-full object-cover object-center"
              />

              {/* Subtle bottom scrim strictly on sm+ behind frosted glass overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
              />

              {/* Caption sits cleanly below photo on narrow phones, frosted glass overlay on tablet/desktop */}
              <div className="relative p-3 sm:absolute sm:inset-x-6 sm:bottom-6 sm:p-0 md:max-w-[440px]">
                <div className="glass-dark rounded-[9px] px-4 py-3.5 text-white transition-transform duration-300 sm:rounded-[10px] sm:px-5 sm:py-4 sm:hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-white/15 pb-2">
                    <span className="font-display text-[13px] font-bold tracking-[0.02em] text-white">
                      {ACADEMY_INFO.name}
                    </span>
                    <span className="text-[11.5px] text-white/75 sm:text-[12px]">
                      {ACADEMY_INFO.tagline}
                    </span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.55] text-white/90 sm:mt-2.5 sm:text-[13px]">
                    Focused senior-secondary classrooms for Accountancy, Economics, Business Studies,
                    and Humanities disciplines in Anantnag.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
