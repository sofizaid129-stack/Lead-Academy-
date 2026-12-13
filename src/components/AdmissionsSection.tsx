import { FormEvent, RefObject, useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_INFO, buildWhatsAppUrl } from '../data/academyData';
import { Reveal } from './Reveal';

interface AdmissionsSectionProps {
  preferredStream: string;
  onStreamChange: (stream: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormState {
  studentName: string;
  phone: string;
  studentClass: string;
  stream: string;
  message: string;
}

interface FormErrors {
  studentName?: string;
  phone?: string;
  studentClass?: string;
  stream?: string;
}

export function AdmissionsSection({
  preferredStream,
  onStreamChange,
  nameInputRef,
}: AdmissionsSectionProps) {
  const [form, setForm] = useState<FormState>({
    studentName: '',
    phone: '',
    studentClass: '',
    stream: preferredStream || 'Commerce',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    if (preferredStream) {
      setForm((prev) => ({ ...prev, stream: preferredStream }));
    }
  }, [preferredStream]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.studentName.trim() || values.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!values.studentClass) {
      nextErrors.studentClass = 'Please select the current class.';
    }
    if (!values.stream) {
      nextErrors.stream = 'Please choose a preferred stream.';
    }
    return nextErrors;
  };

  const formatWhatsAppMessage = (values: FormState) => {
    const lines = [
      'Hello LEAD Academy,',
      'I would like to submit an admission enquiry:',
      `• Student Name: ${values.studentName.trim() || 'Not specified'}`,
      `• Phone: ${values.phone.trim() || 'Not specified'}`,
      `• Class: ${values.studentClass || 'Not specified'}`,
      `• Preferred Stream: ${values.stream || 'Not specified'}`,
    ];
    if (values.message.trim()) {
      lines.push(`• Message: ${values.message.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedRecord({ ...form });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setForm({
      studentName: '',
      phone: '',
      studentClass: '',
      stream: preferredStream || 'Commerce',
      message: '',
    });
  };

  const whatsAppHref = buildWhatsAppUrl(formatWhatsAppMessage(form));
  const isFormValidForDirectWhatsApp = Object.keys(validate(form)).length === 0;

  return (
    <section
      id="admissions"
      aria-labelledby="admissions-heading"
      className="bg-[#C51E2B] py-12 text-white sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Admissions Narrative */}
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-white/80">
              Admissions &amp; Counselling
            </p>
            <h2
              id="admissions-heading"
              className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-white [text-wrap:balance] sm:mt-3"
            >
              Your Future Starts Here.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.68] text-white/90 sm:mt-5 sm:text-[15.5px]">
              Enquire for upcoming Class 11 and Class 12 batches in Commerce and Arts &amp;
              Humanities. Parents and students are also welcome to visit the K.P. Road campus for
              in-person academic counselling.
            </p>

            <div className="mt-7 space-y-5 border-t border-white/20 pt-6 sm:mt-10 sm:space-y-6 sm:pt-8">
              <div>
                <p className="text-[12px] font-medium text-white/75">Admissions Helpline</p>
                <a
                  href={`tel:${ACADEMY_INFO.phoneRaw}`}
                  className="mt-1 inline-flex items-center gap-2 font-display text-[19px] font-bold tabular-nums text-white transition-opacity hover:opacity-85 sm:text-[20px]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="text-[12px] font-medium text-white/75">Campus Address</p>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-white/95">
                  {ACADEMY_INFO.address}
                </p>
              </div>

              <div>
                <a
                  href={buildWhatsAppUrl(
                    'Hello LEAD Academy, I would like to enquire about admissions for the upcoming academic session.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] border border-white/30 bg-white/12 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-white/20 whitespace-nowrap sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Chat Directly on WhatsApp
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Frosted-Glass Admission Enquiry Panel */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-crimson rounded-[12px] p-4 sm:p-8 lg:p-10">
              {submittedRecord ? (
                <div className="rounded-[10px] bg-white p-5 text-[#171717] sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#C51E2B]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-[19px] font-bold text-[#171717] sm:text-[21px]">
                        Admission Enquiry Ready
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#171717]/75 sm:text-[14.5px]">
                        Thank you, <strong className="text-[#171717]">{submittedRecord.studentName}</strong>.
                        Your details for <strong className="text-[#171717]">{submittedRecord.stream}</strong> ({submittedRecord.studentClass}) have been validated. To send your enquiry directly to the LEAD Academy admissions desk right now, continue via WhatsApp below.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-b border-[#E5E2DC] py-4 text-[13.5px] sm:mt-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-[#171717]/55">Phone</dt>
                      <dd className="font-medium tabular-nums text-[#171717]">{submittedRecord.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-[#171717]/55">Stream &amp; Class</dt>
                      <dd className="font-medium text-[#171717]">
                        {submittedRecord.stream} · {submittedRecord.studentClass}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={buildWhatsAppUrl(formatWhatsAppMessage(submittedRecord))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#171717] px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-neutral-800 whitespace-nowrap sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Send Enquiry on WhatsApp
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[8px] border border-[#171717]/20 px-4 py-3 text-[14px] font-medium text-[#171717] transition-colors hover:border-[#171717] cursor-pointer sm:w-auto"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 pb-3.5 sm:mb-6 sm:pb-4">
                    <h3 className="font-display text-[18.5px] font-bold text-white sm:text-[20px]">
                      Admission Enquiry Form
                    </h3>
                    <span className="text-[12px] text-white/80 sm:text-[12.5px]">
                      Fields marked * are required
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                    {/* Student Name */}
                    <div>
                      <label
                        htmlFor="admission-name"
                        className="block text-[13px] font-medium text-white"
                      >
                        Student Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="admission-name"
                        name="studentName"
                        type="text"
                        autoComplete="name"
                        value={form.studentName}
                        onChange={(e) => {
                          setForm({ ...form, studentName: e.target.value });
                          if (errors.studentName) setErrors({ ...errors, studentName: undefined });
                        }}
                        placeholder="Enter full name"
                        aria-invalid={Boolean(errors.studentName)}
                        aria-describedby={errors.studentName ? 'admission-name-error' : undefined}
                        className="mt-1.5 w-full min-h-[46px] rounded-[8px] border border-white/30 bg-white px-3.5 py-2.5 text-[16px] text-[#171717] placeholder:text-neutral-400 focus:border-[#171717] focus:outline-none focus:ring-2 focus:ring-[#171717]/20 sm:mt-2 sm:text-[14.5px]"
                      />
                      {errors.studentName && (
                        <p id="admission-name-error" className="mt-1.5 text-[12.5px] font-medium text-white">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="admission-phone"
                        className="block text-[13px] font-medium text-white"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="admission-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 95413 30418"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'admission-phone-error' : undefined}
                        className="mt-1.5 w-full min-h-[46px] rounded-[8px] border border-white/30 bg-white px-3.5 py-2.5 text-[16px] tabular-nums text-[#171717] placeholder:text-neutral-400 focus:border-[#171717] focus:outline-none focus:ring-2 focus:ring-[#171717]/20 sm:mt-2 sm:text-[14.5px]"
                      />
                      {errors.phone && (
                        <p id="admission-phone-error" className="mt-1.5 text-[12.5px] font-medium text-white">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Class */}
                    <div>
                      <label
                        htmlFor="admission-class"
                        className="block text-[13px] font-medium text-white"
                      >
                        Class *
                      </label>
                      <select
                        id="admission-class"
                        name="studentClass"
                        value={form.studentClass}
                        onChange={(e) => {
                          setForm({ ...form, studentClass: e.target.value });
                          if (errors.studentClass)
                            setErrors({ ...errors, studentClass: undefined });
                        }}
                        aria-invalid={Boolean(errors.studentClass)}
                        aria-describedby={errors.studentClass ? 'admission-class-error' : undefined}
                        className="mt-1.5 w-full min-h-[46px] rounded-[8px] border border-white/30 bg-white px-3.5 py-2.5 text-[16px] text-[#171717] focus:border-[#171717] focus:outline-none focus:ring-2 focus:ring-[#171717]/20 sm:mt-2 sm:text-[14.5px]"
                      >
                        <option value="">Select class</option>
                        <option value="Class 11">Class 11</option>
                        <option value="Class 12">Class 12</option>
                        <option value="Class 10 Moving to 11">Class 10 (Moving to 11)</option>
                        <option value="Other / Repeat Batch">Other / Academic Counselling</option>
                      </select>
                      {errors.studentClass && (
                        <p id="admission-class-error" className="mt-1.5 text-[12.5px] font-medium text-white">
                          {errors.studentClass}
                        </p>
                      )}
                    </div>

                    {/* Preferred Stream */}
                    <div>
                      <label
                        htmlFor="admission-stream"
                        className="block text-[13px] font-medium text-white"
                      >
                        Preferred Stream *
                      </label>
                      <select
                        id="admission-stream"
                        name="stream"
                        value={form.stream}
                        onChange={(e) => {
                          setForm({ ...form, stream: e.target.value });
                          onStreamChange(e.target.value);
                          if (errors.stream) setErrors({ ...errors, stream: undefined });
                        }}
                        aria-invalid={Boolean(errors.stream)}
                        aria-describedby={errors.stream ? 'admission-stream-error' : undefined}
                        className="mt-1.5 w-full min-h-[46px] rounded-[8px] border border-white/30 bg-white px-3.5 py-2.5 text-[16px] text-[#171717] focus:border-[#171717] focus:outline-none focus:ring-2 focus:ring-[#171717]/20 sm:mt-2 sm:text-[14.5px]"
                      >
                        <option value="Commerce">Commerce</option>
                        <option value="Arts & Humanities">Arts &amp; Humanities</option>
                        <option value="Undecided — Need Counselling">
                          Undecided — Need Counselling
                        </option>
                      </select>
                      {errors.stream && (
                        <p id="admission-stream-error" className="mt-1.5 text-[12.5px] font-medium text-white">
                          {errors.stream}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="admission-message"
                        className="block text-[13px] font-medium text-white"
                      >
                        Message (Optional)
                      </label>
                      <textarea
                        id="admission-message"
                        name="message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share preferred subjects, timing questions, or board details"
                        className="mt-1.5 w-full rounded-[8px] border border-white/30 bg-white px-3.5 py-2.5 text-[16px] text-[#171717] placeholder:text-neutral-400 focus:border-[#171717] focus:outline-none focus:ring-2 focus:ring-[#171717]/20 sm:mt-2 sm:text-[14.5px]"
                      />
                    </div>
                  </div>

                  {/* Submit & WhatsApp Actions */}
                  <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#171717] px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-neutral-800 whitespace-nowrap cursor-pointer sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Submit Enquiry
                    </button>

                    {isFormValidForDirectWhatsApp ? (
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] border border-white/40 bg-white/15 px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-white/25 whitespace-nowrap sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Send via WhatsApp
                      </a>
                    ) : (
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] border border-white/40 bg-white/15 px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-white/25 whitespace-nowrap cursor-pointer sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Submit via WhatsApp
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
