import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_INFO, NAV_ITEMS, buildWhatsAppUrl } from '../data/academyData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectStreamEnquiry: (stream: 'Commerce' | 'Arts & Humanities') => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Footer({ onSelectStreamEnquiry }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem('lead_academy_newsletter_email');
    } catch {
      return null;
    }
  });

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribedEmail(trimmed);
    setEmail('');
    try {
      window.localStorage.setItem('lead_academy_newsletter_email', trimmed);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleResetSubscription = () => {
    setSubscribedEmail(null);
    setEmailError('');
    try {
      window.localStorage.removeItem('lead_academy_newsletter_email');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <footer className="bg-[#171717] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        {/* Email Newsletter Strip */}
        <div className="mb-12 border-b border-white/12 pb-10 sm:mb-14 sm:pb-12">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold tracking-[0.04em] text-[#E54D59]">
                Academic Newsletter
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-white [text-wrap:balance]">
                Receive admission notices, batch dates, and exam updates.
              </h2>
              <p className="mt-2 max-w-[52ch] text-[13.5px] leading-[1.6] text-white/68 sm:text-[14px]">
                Occasional updates for Class 11 &amp; 12 Commerce and Arts &amp; Humanities
                students and parents in Anantnag.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribedEmail ? (
                <div className="glass-dark-subtle flex flex-col items-start justify-between gap-3 rounded-[10px] p-4 sm:flex-row sm:items-center sm:p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E54D59]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-[14px] font-bold text-white">
                        Subscribed to academic updates
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-[1.5] text-white/75">
                        <span className="font-medium text-white">{subscribedEmail}</span> has been
                        recorded in this preview.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetSubscription}
                    className="text-[12.5px] font-medium text-white/75 underline underline-offset-4 transition-colors hover:text-white whitespace-nowrap cursor-pointer"
                  >
                    Use another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for LEAD Academy newsletter
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Mail
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
                        aria-hidden="true"
                      />
                      <input
                        id="newsletter-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError('');
                        }}
                        placeholder="Enter your email address"
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={emailError ? 'newsletter-email-error' : undefined}
                        className="min-h-[46px] w-full rounded-[8px] border border-white/18 bg-white/[0.08] py-2.5 pr-4 pl-10 text-[16px] text-white placeholder:text-white/45 transition-colors focus:border-white/50 focus:bg-white/[0.12] focus:outline-none sm:text-[14px]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#C51E2B] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#A51722] whitespace-nowrap cursor-pointer sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Subscribe
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                  {emailError ? (
                    <p
                      id="newsletter-email-error"
                      className="mt-2 text-[12.5px] font-medium text-[#F0727C]"
                    >
                      {emailError}
                    </p>
                  ) : (
                    <p className="mt-2 text-[11.5px] text-white/45">
                      No spam — only official admission openings and exam schedule updates.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BrandMark variant="dark" showTagline />
            </a>
            <p className="mt-5 max-w-[36ch] text-[14px] leading-[1.7] text-white/68">
              Dedicated coaching in Commerce and Arts &amp; Humanities for senior-secondary
              students in Anantnag, Kashmir.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={ACADEMY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LEAD Academy on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 text-white/80 transition-colors duration-200 hover:border-white/40 hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl('Hello LEAD Academy, I have an academic enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message LEAD Academy on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 text-white/80 transition-colors duration-200 hover:border-white/40 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${ACADEMY_INFO.phoneRaw}`}
                aria-label="Call LEAD Academy"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 text-white/80 transition-colors duration-200 hover:border-white/40 hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[13px] font-bold tracking-[0.03em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/70">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="transition-colors duration-200 hover:text-white"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Academic Programmes */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-bold tracking-[0.03em] text-white">
              Academic Programmes
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/70">
              <li>
                <a
                  href="#courses"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Commerce (Class 11 &amp; 12)
                </a>
              </li>
              <li>
                <a
                  href="#courses"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Arts &amp; Humanities (Class 11 &amp; 12)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectStreamEnquiry('Commerce')}
                  className="text-left transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  Commerce Admission Enquiry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectStreamEnquiry('Arts & Humanities')}
                  className="text-left transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  Arts Admission Enquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-bold tracking-[0.03em] text-white">
              Contact
            </h3>
            <address className="mt-4 not-italic space-y-3 text-[14px] leading-[1.6] text-white/70">
              <p>{ACADEMY_INFO.address}</p>
              <p>
                <a
                  href={`tel:${ACADEMY_INFO.phoneRaw}`}
                  className="font-medium tabular-nums text-white/90 transition-colors hover:text-white"
                >
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={ACADEMY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Instagram: {ACADEMY_INFO.instagramHandle}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Legal & Agency Credit Bar */}
        <div className="mt-14 flex flex-col items-center justify-center gap-2 border-t border-white/12 pt-7 text-center text-[12.5px] text-white/55">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span>&copy; {currentYear} {ACADEMY_INFO.name}, Anantnag</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>{ACADEMY_INFO.tagline}</span>
          </div>
          <p className="text-white/50">Designed and Developed by Skylark Web Works.</p>
        </div>
      </div>

      {/* Full-Width Monumental Wordmark Band (Bond-style Architectural Footer Signature) */}
      <div className="border-t border-white/10 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pt-8 lg:pb-3 overflow-hidden">
        <div className="mx-auto max-w-[1440px]">
          <span className="sr-only">LEAD Academy</span>
          <svg
            viewBox="0 0 1200 138"
            className="block h-auto w-full select-none"
            aria-hidden="true"
            role="presentation"
          >
            <text
              x="600"
              y="118"
              textAnchor="middle"
              fill="#FAF9F6"
              fontFamily="Manrope, system-ui, sans-serif"
              fontWeight="800"
              fontSize="152"
              letterSpacing="-5.5"
            >
              <tspan fill="#C51E2B">LEAD</tspan>
              <tspan fill="#FAF9F6"> ACADEMY</tspan>
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
