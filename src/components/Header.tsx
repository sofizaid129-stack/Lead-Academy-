import { useEffect, useState } from 'react';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { ACADEMY_INFO, NAV_ITEMS } from '../data/academyData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onApplyClick: () => void;
}

export function Header({ onApplyClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar: Address, Email & Contact */}
      <div className="bg-[#171717] text-white/85 border-b border-white/10">
        <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-between gap-3 px-4 text-[11.5px] sm:px-8 sm:text-[12px] lg:px-10">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 text-white/80 transition-colors duration-200 hover:text-white min-w-0"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E54D59]" aria-hidden="true" />
            <span className="truncate">{ACADEMY_INFO.addressShort}, Kashmir</span>
          </a>

          <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-end md:gap-5">
            <a
              href={`mailto:${ACADEMY_INFO.email}`}
              className="inline-flex min-w-0 items-center gap-1.5 text-white/85 transition-colors duration-200 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#E54D59]" aria-hidden="true" />
              <span className="truncate">{ACADEMY_INFO.email}</span>
            </a>

            <span aria-hidden="true" className="hidden md:inline text-white/25">
              |
            </span>

            <a
              href={`tel:${ACADEMY_INFO.phoneRaw}`}
              className="inline-flex shrink-0 items-center gap-1.5 font-medium tabular-nums text-white transition-colors duration-200 hover:text-[#E54D59] whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#E54D59]" aria-hidden="true" />
              <span>{ACADEMY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? 'glass-nav'
            : 'bg-[#FAF9F6] border-b border-[#E5E2DC]'
        }`}
      >
        <div className="mx-auto flex h-[60px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:h-[68px] sm:gap-8 sm:px-8 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={handleNavClick}
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C51E2B]"
            aria-label="LEAD Academy Home"
          >
            <BrandMark variant="light" />
          </a>

          {/* Zone 2: Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-[14px] font-medium text-[#171717]/80 transition-colors duration-200 hover:text-[#171717] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C51E2B] after:transition-[width] after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C51E2B]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onApplyClick();
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-[8px] bg-[#C51E2B] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              Apply for Admission
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-[8px] border border-[#171717]/15 bg-white/80 text-[#171717] transition-colors duration-200 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51E2B]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="lg:hidden max-h-[calc(100dvh-60px)] overflow-y-auto border-t border-[#171717]/10 bg-[#FAF9F6]/98 backdrop-blur-md shadow-lg"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-[1280px] flex-col px-4 py-4 sm:px-8 sm:py-5"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center border-b border-[#171717]/8 text-[15px] font-medium text-[#171717] transition-colors duration-200 hover:text-[#C51E2B]"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-4 space-y-2 border-b border-[#171717]/10 pb-4 text-[13px] text-[#171717]/75">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C51E2B]" aria-hidden="true" />
                  <span>{ACADEMY_INFO.addressShort}, Kashmir</span>
                </p>
                <p>
                  <a
                    href={`mailto:${ACADEMY_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#C51E2B]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#C51E2B]" aria-hidden="true" />
                    <span>{ACADEMY_INFO.email}</span>
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${ACADEMY_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 font-medium tabular-nums text-[#171717] hover:text-[#C51E2B]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#C51E2B]" aria-hidden="true" />
                    <span>{ACADEMY_INFO.phoneDisplay}</span>
                  </a>
                </p>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onApplyClick();
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-[8px] bg-[#C51E2B] px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] cursor-pointer"
                >
                  Apply for Admission
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
