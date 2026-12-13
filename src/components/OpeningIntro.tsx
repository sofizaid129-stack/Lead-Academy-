import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ACADEMY_INFO } from '../data/academyData';

const INTRO_STORAGE_KEY = 'lead_academy_intro_played';
let hasPlayedIntroInMemory = false;

function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  if (hasPlayedIntroInMemory) {
    return false;
  }

  try {
    if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') {
      return false;
    }
  } catch {
    // Ignore storage restrictions in sandboxed environments
  }

  return true;
}

export function OpeningIntro() {
  const [visible, setVisible] = useState<boolean>(() => shouldShowIntro());

  useEffect(() => {
    if (!visible) {
      return;
    }

    hasPlayedIntroInMemory = true;
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions in sandboxed environments
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1750);

    return () => {
      window.clearTimeout(timer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          aria-label="LEAD Academy opening introduction"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#171717] px-6 text-white"
        >
          <div className="flex flex-col items-center text-center">
            {/* Architectural Brand Emblem */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shadow-[0_14px_36px_rgba(197,30,43,0.28)]"
              >
                <rect width="36" height="36" rx="7" fill="#C51E2B" />
                <path d="M10.5 9.5H14.5V22.5H25.5V26.5H10.5V9.5Z" fill="#FFFFFF" />
                <rect x="19" y="9.5" width="6.5" height="3.5" fill="#FFFFFF" fillOpacity="0.9" />
                <rect x="19" y="15.5" width="4.5" height="3.5" fill="#FFFFFF" fillOpacity="0.65" />
              </svg>
            </motion.div>

            {/* Academy Name */}
            <div className="mt-6 overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2rem,4.6vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
              >
                {ACADEMY_INFO.name}
              </motion.p>
            </div>

            {/* Tagline & Location */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 text-[13.5px] font-medium tracking-[0.04em] text-white/70 sm:text-[14.5px]"
            >
              {ACADEMY_INFO.tagline}
              <span aria-hidden="true" className="mx-2 text-white/30">
                ·
              </span>
              {ACADEMY_INFO.locationShort}
            </motion.p>

            {/* Restrained Architectural Progress Line */}
            <div
              aria-hidden="true"
              className="mt-8 h-[2px] w-36 overflow-hidden rounded-full bg-white/12"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#C51E2B]"
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 bottom-7 px-6 text-center text-[12px] font-medium tracking-[0.03em] text-white/50 sm:bottom-8 sm:text-[12.5px]"
          >
            Designed and Developed by Sky Lark Webworks
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
