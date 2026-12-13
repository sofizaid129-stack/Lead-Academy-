import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_INFO, buildWhatsAppUrl } from '../data/academyData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const { lat, lng } = ACADEMY_INFO.mapCoordinates;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.015}%2C${
    lat - 0.01
  }%2C${lng + 0.015}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Near Axis Bank, K.P. Road, Anantnag, Jammu and Kashmir'
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Contact Information Column */}
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#C51E2B]">
              Contact &amp; Campus Visit
            </p>
            <h2
              id="contact-heading"
              className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.7rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] [text-wrap:balance] sm:mt-3"
            >
              Visit LEAD Academy in Anantnag
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#171717]/74 sm:mt-4 sm:text-[15px]">
              Reach our admissions desk by phone, WhatsApp, or in person on K.P. Road for course
              counselling and batch timing inquiries.
            </p>

            <dl className="mt-7 divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC] sm:mt-9">
              <div className="py-4 sm:py-5">
                <dt className="flex items-center gap-2 text-[12.5px] font-semibold text-[#171717]/60">
                  <MapPin className="h-4 w-4 text-[#C51E2B]" aria-hidden="true" />
                  Address
                </dt>
                <dd className="mt-1.5 text-[14.5px] font-medium leading-[1.6] text-[#171717] sm:text-[15px]">
                  {ACADEMY_INFO.address}
                </dd>
              </div>

              <div className="py-4 sm:py-5">
                <dt className="flex items-center gap-2 text-[12.5px] font-semibold text-[#171717]/60">
                  <Phone className="h-4 w-4 text-[#C51E2B]" aria-hidden="true" />
                  Phone
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={`tel:${ACADEMY_INFO.phoneRaw}`}
                    className="font-display text-[17px] font-bold tabular-nums text-[#171717] transition-colors hover:text-[#C51E2B]"
                  >
                    {ACADEMY_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4 sm:py-5">
                <dt className="flex items-center gap-2 text-[12.5px] font-semibold text-[#171717]/60">
                  <Instagram className="h-4 w-4 text-[#C51E2B]" aria-hidden="true" />
                  Instagram
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={ACADEMY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#171717] transition-colors hover:text-[#C51E2B]"
                  >
                    {ACADEMY_INFO.instagramHandle}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello LEAD Academy, I would like to visit the K.P. Road campus for admission counselling.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#C51E2B] px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] whitespace-nowrap sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-[8px] border border-[#171717]/20 bg-white px-5 py-3 text-[14px] font-medium text-[#171717] transition-colors duration-200 hover:border-[#171717] whitespace-nowrap sm:w-auto"
              >
                Open Directions
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Right Location Map Frame */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="relative flex flex-col overflow-hidden rounded-[10px] border border-[#171717]/12 bg-[#ECEAE4] sm:h-full sm:min-h-[440px]">
              <iframe
                title="Map showing K.P. Road, Anantnag, Kashmir near LEAD Academy"
                src={osmEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[260px] w-full border-0 grayscale-[20%] contrast-[1.02] sm:h-full sm:min-h-[440px]"
              />

              {/* Unobstructed footer bar on mobile, frosted-glass overlay on sm+ */}
              <div className="pointer-events-auto relative p-3 sm:absolute sm:inset-x-5 sm:bottom-5 sm:p-0">
                <div className="glass-light flex flex-col items-start justify-between gap-2.5 rounded-[9px] px-4 py-3.5 text-[#171717] sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <div>
                    <p className="font-display text-[13.5px] font-bold text-[#171717]">
                      K.P. Road, Anantnag (Near Axis Bank)
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#171717]/68">
                      Approximate area preview — exact building pin to be verified by LEAD Academy.
                    </p>
                  </div>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#C51E2B] hover:underline whitespace-nowrap"
                  >
                    View Larger Map
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
