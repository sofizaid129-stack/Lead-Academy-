import { FACULTY_PLACEHOLDERS } from '../data/academyData';
import { ImageFrame } from './ImageFrame';
import { Reveal } from './Reveal';

export function FacultySection() {
  return (
    <section
      id="faculty"
      aria-labelledby="faculty-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <Reveal className="grid grid-cols-1 items-end gap-5 pb-10 sm:gap-6 sm:pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#C51E2B]">
              Educators &amp; Mentors
            </p>
            <h2
              id="faculty-heading"
              className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] [text-wrap:balance] sm:mt-3"
            >
              Meet the Faculty
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.65] text-[#171717]/70">
              Clearly labelled demo profiles below demonstrate how authentic faculty portraits,
              subject specialisations, and academic credentials will be presented once confirmed by
              the institute.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY_PLACEHOLDERS.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.05}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[#171717]/12 bg-[#1D1C1A]">
                  {member.image ? (
                    <ImageFrame
                      src={member.image}
                      alt={`${member.role} representative editorial portrait`}
                      fallbackTitle={member.role}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    /* Dignified Architectural Portrait Frame for Pending Academy Faculty Photography */
                    <div className="relative flex h-full w-full flex-col items-center justify-center px-6 pb-32 text-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-4 rounded-[6px] border border-white/10"
                      />
                      <span className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-white/25">
                        0{index + 1}
                      </span>
                      <p className="mt-3 text-[12px] font-medium text-white/65">
                        Faculty Portrait Slot
                      </p>
                      <p className="mt-1 text-[11px] text-white/45">
                        Pending Academy Photography
                      </p>
                    </div>
                  )}

                  {/* Measured contrast scrim behind frosted-glass faculty overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
                  />

                  {/* Selective Dark-Tinted Frosted-Glass Faculty Information Overlay */}
                  <div className="absolute inset-x-3 bottom-3">
                    <div className="glass-dark rounded-[9px] p-3.5 text-white sm:p-4">
                      <p className="text-[11px] font-medium text-white/70">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-display text-[15px] font-bold leading-snug text-white">
                        {member.namePlaceholder}
                      </h3>
                      <div className="mt-2 border-t border-white/15 pt-2 text-[12px] leading-[1.45] text-white/85 sm:mt-2.5 sm:pt-2.5">
                        <p className="font-medium text-white">{member.subjects}</p>
                        <p className="mt-0.5 text-white/70">{member.qualificationPlaceholder}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quiet Editorial Placeholder Disclosure Beneath Frame */}
                <p className="mt-2.5 text-[11.5px] leading-[1.5] text-[#171717]/55">
                  {member.slotLabel} · {member.imageNote}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
