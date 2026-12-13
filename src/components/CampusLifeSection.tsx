import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAMPUS_GALLERY, GalleryPhoto } from '../data/academyData';
import { ImageFrame } from './ImageFrame';
import { Reveal } from './Reveal';

export function CampusLifeSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % CAMPUS_GALLERY.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const activePhoto: GalleryPhoto | null =
    activeIndex !== null ? CAMPUS_GALLERY[activeIndex] : null;

  const leadPhoto = CAMPUS_GALLERY[0];
  const secondaryPhotos = CAMPUS_GALLERY.slice(1);

  return (
    <section
      aria-labelledby="campus-life-heading"
      className="border-b border-[#E5E2DC] bg-white py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <Reveal className="grid grid-cols-1 items-end gap-5 pb-10 sm:gap-6 sm:pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#C51E2B]">
              Editorial Gallery
            </p>
            <h2
              id="campus-life-heading"
              className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] [text-wrap:balance] sm:mt-3"
            >
              Life at LEAD Academy
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.65] text-[#171717]/70">
              A documentary look at lectures, study discussions, and quiet reading rooms. Authentic
              academy photographs from K.P. Road classrooms will replace representative demo imagery
              prior to launch.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Magazine-Style Gallery Composition */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Wide Lead Photograph (8 columns) + Contextual Editorial Note (4 columns) */}
          <Reveal className="lg:col-span-8">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C51E2B] rounded-[10px]"
            >
              <figure>
                <ImageFrame
                  src={leadPhoto.src}
                  alt={leadPhoto.alt}
                  fallbackTitle={leadPhoto.category}
                  className="aspect-[16/9] w-full rounded-[10px] border border-[#171717]/10"
                  imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13.5px] text-[#171717]/80">
                    <strong className="font-display font-bold text-[#171717]">
                      {leadPhoto.figureNumber}
                    </strong>{' '}
                    · {leadPhoto.category} — {leadPhoto.caption}
                  </span>
                </figcaption>
              </figure>
            </button>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col justify-between rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F6] p-5 sm:p-7 lg:col-span-4">
            <div>
              <p className="font-display text-[12px] font-bold tracking-[0.04em] text-[#C51E2B]">
                Campus Culture
              </p>
              <h3 className="mt-3 font-display text-[22px] font-bold leading-[1.25] text-[#171717]">
                Calm classrooms designed for sustained attention.
              </h3>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-[#171717]/74">
                Every day at the academy follows an intentional rhythm: structured subject lectures,
                board-focused writing practice, and dedicated hours for resolving conceptual doubts
                directly with teachers.
              </p>
            </div>

            <div className="mt-8 border-t border-[#E5E2DC] pt-5 text-[12.5px] leading-[1.6] text-[#171717]/60">
              Click any photograph to view full screen. Original academy event and classroom
              photographs will be prioritised in the live release.
            </div>
          </Reveal>

          {/* Paired 3-Column Documentary Row */}
          {secondaryPhotos.map((photo, idx) => (
            <Reveal key={photo.id} delay={idx * 0.06} className="lg:col-span-4">
              <button
                type="button"
                onClick={() => setActiveIndex(idx + 1)}
                className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C51E2B] rounded-[10px]"
              >
                <figure>
                  <ImageFrame
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.category}
                    className="aspect-[4/3] w-full rounded-[10px] border border-[#171717]/10"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <figcaption className="mt-3">
                    <div className="flex items-center gap-2 text-[12px] text-[#171717]/60">
                      <span className="font-display font-bold text-[#171717]">
                        {photo.figureNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{photo.category}</span>
                    </div>
                    <p className="mt-1 text-[13.5px] leading-[1.55] text-[#171717]/78">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Clean Architectural Lightbox Dialog */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.category}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[960px] overflow-hidden rounded-[12px] border border-white/15 bg-[#171717]"
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5 text-white">
              <div className="flex items-center gap-2 text-[13px]">
                <span className="font-display font-bold">{activePhoto.figureNumber}</span>
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
                <span className="text-white/85">{activePhoto.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] text-white/80 transition-colors hover:bg-white/12 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 px-5 py-4 text-white">
              <p className="max-w-[65ch] text-[13.5px] leading-[1.55] text-white/82">
                {activePhoto.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/20 text-white transition-colors hover:bg-white/12 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % CAMPUS_GALLERY.length)}
                  aria-label="Next photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/20 text-white transition-colors hover:bg-white/12 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
