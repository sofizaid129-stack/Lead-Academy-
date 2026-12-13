import { ACADEMY_STRENGTHS } from '../data/academyData';
import { Reveal } from './Reveal';

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="border-b border-[#E5E2DC] bg-white py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Heading Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#C51E2B]">
              Academic Approach
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] [text-wrap:balance] sm:mt-3"
            >
              Why Choose LEAD Academy?
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-[#171717]/72 sm:mt-5 sm:text-[15px]">
              Strong outcomes in Commerce and Humanities are built through clear explanations,
              steady practice, and regular feedback—never shortcuts.
            </p>
            <p className="mt-5 border-t border-[#E5E2DC] pt-4 text-[12.5px] leading-[1.6] text-[#171717]/55 sm:mt-6">
              Note: Key academic highlights shown here are editable draft statements pending final
              confirmation by LEAD Academy.
            </p>
          </Reveal>

          {/* Right Numbered Typographic List */}
          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
              {ACADEMY_STRENGTHS.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 0.04}>
                  <li className="grid grid-cols-1 gap-2 py-5 transition-colors duration-200 hover:bg-[#FAF9F6] sm:grid-cols-12 sm:gap-6 sm:px-4 sm:py-7">
                    <div className="sm:col-span-2">
                      <span className="font-display text-[19px] font-extrabold tabular-nums tracking-[-0.02em] text-[#C51E2B] sm:text-[22px]">
                        {item.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-[18px] font-bold tracking-[-0.015em] text-[#171717] sm:text-[20px]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.68] text-[#171717]/74">
                        {item.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
