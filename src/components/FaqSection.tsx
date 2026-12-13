import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react';
import { ACADEMY_INFO, FAQ_ITEMS, FaqCategory, buildWhatsAppUrl } from '../data/academyData';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  onEnquireClick: () => void;
}

type FilterOption = 'All' | FaqCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Admissions', 'Fee Structure', 'Class Timings'];

export function FaqSection({ onEnquireClick }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (category: FilterOption) => {
    setActiveCategory(category);
    const firstMatch =
      category === 'All'
        ? FAQ_ITEMS[0]
        : FAQ_ITEMS.find((item) => item.category === category);
    setOpenId(firstMatch ? firstMatch.id : null);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Context & Direct Enquiry Box */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#C51E2B]">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] [text-wrap:balance] sm:mt-3"
            >
              Clarity for Students &amp; Parents
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#171717]/74 sm:mt-4 sm:text-[15px]">
              Essential details on joining Commerce or Arts &amp; Humanities batches, understanding
              the fee process, and planning around school timings in Anantnag.
            </p>

            {/* Selective Light Frosted-Glass Help Container */}
            <div className="glass-light mt-6 rounded-[10px] p-4 sm:mt-8 sm:p-5">
              <p className="font-display text-[15px] font-bold text-[#171717]">
                Need exact batch timings or fee details?
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#171717]/70">
                Speak directly with our admissions desk on K.P. Road for the latest session
                schedule and subject-wise guidance.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={buildWhatsAppUrl(
                    'Hello LEAD Academy, I have a question regarding admissions, fee structure, and class timings.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[8px] bg-[#C51E2B] px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] whitespace-nowrap sm:w-auto"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Ask on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onEnquireClick}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[8px] border border-[#171717]/20 bg-white px-4 py-2 text-[13px] font-medium text-[#171717] transition-colors duration-200 hover:border-[#171717] whitespace-nowrap cursor-pointer sm:w-auto"
                >
                  Enquiry Form
                </button>
              </div>
              <p className="mt-4 border-t border-[#171717]/8 pt-3 text-[11.5px] text-[#171717]/55">
                Desk helpline: <span className="tabular-nums font-medium">{ACADEMY_INFO.phoneDisplay}</span>
              </p>
            </div>
          </Reveal>

          {/* Right Category Filter & Numbered Editorial Accordion */}
          <div className="lg:col-span-8">
            {/* Functional Category Filter Tabs */}
            <div
              role="group"
              aria-label="Filter frequently asked questions by topic"
              className="mb-6 grid grid-cols-2 gap-1.5 rounded-[8px] border border-[#E5E2DC] bg-white p-1.5 sm:mb-8 sm:inline-flex sm:w-fit"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] rounded-[6px] px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer sm:min-h-[38px] sm:px-3.5 sm:text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51E2B] ${
                      isActive
                        ? 'bg-[#171717] text-white'
                        : 'text-[#171717]/70 hover:bg-[#FAF9F6] hover:text-[#171717]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Accordion List */}
            <div className="divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
              {visibleItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;
                const displayIndex = String(idx + 1).padStart(2, '0');

                return (
                  <div key={item.id} className="transition-colors duration-200">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="group flex w-full items-start justify-between gap-4 py-5 text-left cursor-pointer sm:gap-6 sm:py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51E2B]"
                      >
                        <div className="flex items-start gap-3 sm:gap-6 min-w-0">
                          <span className="mt-0.5 font-display text-[13.5px] font-bold tabular-nums text-[#C51E2B] shrink-0 sm:text-[14px]">
                            {displayIndex}
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[11.5px] font-medium text-[#171717]/55 sm:text-[12px]">
                              {item.category}
                            </span>
                            <span className="mt-1 block font-display text-[16px] font-bold leading-[1.35] text-[#171717] transition-colors duration-200 group-hover:text-[#C51E2B] sm:text-[18.5px]">
                              {item.question}
                            </span>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-200 ${
                            isOpen
                              ? 'border-[#C51E2B] bg-[#C51E2B] text-white rotate-45'
                              : 'border-[#171717]/15 bg-white text-[#171717] group-hover:border-[#171717]/40'
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-5 pl-0 pr-0 sm:pb-6 sm:pl-12 sm:pr-12"
                    >
                      <p className="max-w-[65ch] text-[14.5px] leading-[1.7] text-[#171717]/78 sm:text-[15px]">
                        {item.answer}
                      </p>
                      {item.placeholderNote && (
                        <p className="mt-3 text-[12px] leading-[1.55] text-[#171717]/55 sm:text-[12.5px]">
                          {item.placeholderNote}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
