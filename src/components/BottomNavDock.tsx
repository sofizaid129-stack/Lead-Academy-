import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Building2,
  GraduationCap,
  Home,
  Phone,
  Users,
} from 'lucide-react';

interface BottomNavDockProps {
  onApplyClick: () => void;
}

type SectionId =
  | 'home'
  | 'about'
  | 'courses'
  | 'faculty'
  | 'results'
  | 'contact'
  | 'admissions';

interface DockItem {
  id: SectionId;
  label: string;
  href?: string;
  isApply?: boolean;
  icon: typeof Home;
}

const MOBILE_ITEMS: DockItem[] = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'about', label: 'About Us', href: '#about', icon: Building2 },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Phone },
  { id: 'admissions', label: 'Apply Now', isApply: true, icon: GraduationCap },
];

const TABLET_ITEMS: DockItem[] = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'about', label: 'About Us', href: '#about', icon: Building2 },
  { id: 'courses', label: 'Courses', href: '#courses', icon: BookOpen },
  { id: 'faculty', label: 'Faculty', href: '#faculty', icon: Users },
  { id: 'results', label: 'Results', href: '#results', icon: Award },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Phone },
  { id: 'admissions', label: 'Apply Now', isApply: true, icon: GraduationCap },
];

const OBSERVED_SECTIONS: SectionId[] = [
  'home',
  'about',
  'courses',
  'faculty',
  'results',
  'admissions',
  'contact',
];

function LeadCircleLogo() {
  return (
    <a
      href="#home"
      aria-label="Scroll to top — LEAD Academy"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C51E2B] shadow-[0_4px_14px_rgba(197,30,43,0.45)] transition-transform duration-200 active:scale-95 hover:bg-[#A51722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-11"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M9.5 8.5H14V22.5H26.5V27H9.5V8.5Z" fill="#FFFFFF" />
        <rect x="19" y="8.5" width="7.5" height="3.8" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="19" y="15" width="5" height="3.8" fill="#FFFFFF" fillOpacity="0.65" />
      </svg>
    </a>
  );
}

export function BottomNavDock({ onApplyClick }: BottomNavDockProps) {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const nextId = visible[0].target.id as SectionId;
          setActiveSection(nextId);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Map sections not present in the 4-item mobile dock to the closest logical active tab
  const mobileActiveId: SectionId =
    activeSection === 'about' ||
    activeSection === 'contact' ||
    activeSection === 'admissions'
      ? activeSection
      : 'home';

  const handleItemPress = (item: DockItem) => {
    setActiveSection(item.id);
    if (item.isApply) {
      onApplyClick();
      return;
    }
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-3 sm:bottom-4 sm:px-5 lg:hidden">
      {/* MOBILE DOCK (< md): Brand Logo + Home, About Us, Contact, Apply Now */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto relative mx-auto flex max-w-[420px] items-center justify-between gap-1 rounded-full border border-white/14 bg-[#171717]/94 p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.34)] backdrop-blur-[16px] md:hidden"
      >
        {/* Subtle bottom crimson accent thread inspired by reference */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 bottom-0 h-[1.5px] rounded-full bg-[#C51E2B]/55"
        />

        <LeadCircleLogo />

        <div className="grid flex-1 grid-cols-4 items-center gap-0.5">
          {MOBILE_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = mobileActiveId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemPress(item)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-full px-1 py-1.5 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
                  item.isApply && !isActive
                    ? 'text-[#F0727C] hover:text-white'
                    : isActive
                      ? 'text-white'
                      : 'text-white/65 hover:text-white/90'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-active-arch"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-x-0.5 inset-y-0.5 rounded-[20px] border-t-2 ${
                      item.isApply
                        ? 'border-white/60 bg-[#C51E2B]'
                        : 'border-[#C51E2B] bg-white/[0.11]'
                    }`}
                  />
                )}

                <Icon
                  className={`relative z-10 h-[17px] w-[17px] transition-colors duration-200 ${
                    isActive
                      ? item.isApply
                        ? 'text-white'
                        : 'text-[#E54D59]'
                      : item.isApply
                        ? 'text-[#E54D59]'
                        : 'text-current'
                  }`}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  aria-hidden="true"
                />
                <span className="relative z-10 text-[10px] font-semibold leading-none tracking-[0.01em] whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* TABLET DOCK (md to lg): Brand Logo + Full Menu (Home, About Us, Courses, Faculty, Results, Contact, Apply Now) */}
      <nav
        aria-label="Tablet Bottom Navigation"
        className="pointer-events-auto relative mx-auto hidden max-w-[740px] items-center justify-between gap-2 rounded-full border border-white/14 bg-[#171717]/94 p-2 shadow-[0_16px_42px_rgba(0,0,0,0.34)] backdrop-blur-[16px] md:flex lg:hidden"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 bottom-0 h-[1.5px] rounded-full bg-[#C51E2B]/55"
        />

        <LeadCircleLogo />

        <div className="grid flex-1 grid-cols-7 items-center gap-1">
          {TABLET_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemPress(item)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-full px-2 py-1.5 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
                  item.isApply && !isActive
                    ? 'text-[#F0727C] hover:text-white'
                    : isActive
                      ? 'text-white'
                      : 'text-white/65 hover:text-white/95'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tablet-dock-active-arch"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-x-0.5 inset-y-0.5 rounded-[22px] border-t-2 ${
                      item.isApply
                        ? 'border-white/60 bg-[#C51E2B]'
                        : 'border-[#C51E2B] bg-white/[0.11]'
                    }`}
                  />
                )}

                <Icon
                  className={`relative z-10 h-[18px] w-[18px] transition-colors duration-200 ${
                    isActive
                      ? item.isApply
                        ? 'text-white'
                        : 'text-[#E54D59]'
                      : item.isApply
                        ? 'text-[#E54D59]'
                        : 'text-current'
                  }`}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  aria-hidden="true"
                />
                <span className="relative z-10 text-[10.5px] font-semibold leading-none tracking-[0.01em] whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
