import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { servicesData } from '../data/portfolio';

interface ContactProps {
  selectedTopic: string;
}

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmittedInquiry {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const topicOptions = [
  'General Inquiry',
  ...servicesData.map((item) => item.topicLabel),
];

export function Contact({ selectedTopic }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    topic: selectedTopic || 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<SubmittedInquiry | null>(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (selectedTopic) {
      setValues((prev) => ({ ...prev, topic: selectedTopic }));
      setSubmittedInquiry(null);
    }
  }, [selectedTopic]);

  const validate = (draft: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (draft.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(draft.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (draft.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'topic' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent duplicate submissions during an active request
    if (submittingRef.current || isSubmitting) {
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    submittingRef.current = true;
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const submittedData: SubmittedInquiry = {
      name: values.name.trim(),
      email: values.email.trim(),
      topic: values.topic,
      message: values.message.trim(),
    };

    try {
      const response = await fetch(siteConfig.contact.endpointUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: submittedData.name,
          email: submittedData.email,
          projectType: submittedData.topic,
          message: submittedData.message,
        }),
      });

      if (!response.ok) {
        let errorMessage =
          'Could not send your message right now. Please check your details and try again.';
        try {
          const errorBody = (await response.json()) as {
            errors?: Array<{ message?: string }>;
          };
          const apiMessages = errorBody.errors
            ?.map((item) => item.message)
            .filter((msg): msg is string => Boolean(msg));
          if (apiMessages && apiMessages.length > 0) {
            errorMessage = apiMessages.join(' ');
          }
        } catch {
          // Keep the helpful default error message if the response isn't JSON.
        }
        throw new Error(errorMessage);
      }

      setSubmittedInquiry(submittedData);
      setValues({
        name: '',
        email: '',
        topic: 'General Inquiry',
        message: '',
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to send your message due to a network error. Please try again.'
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setValues({
      name: '',
      email: '',
      topic: 'General Inquiry',
      message: '',
    });
    setErrors({});
    setSubmitError(null);
  };

  const hasDirectContact =
    Boolean(siteConfig.contact.email) ||
    Boolean(siteConfig.contact.phone) ||
    Boolean(siteConfig.contact.location);

  const hasSocialLinks = siteConfig.socials.length > 0;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[30rem] bg-[radial-gradient(ellipse_65%_55%_at_50%_100%,rgba(124,58,237,0.14),transparent_70%)]"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Honest configurable contact info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-violet-300">Contact</p>
            <h2
              id="contact-heading"
              className="mt-3 text-balance font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-white"
            >
              Let&apos;s turn your idea into something real
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Have a website, landing page, or AI-powered app idea in mind? Use the form to send your project inquiry.
            </p>

            {/* Direct details appear automatically once configured in siteConfig.ts */}
            {hasDirectContact ? (
              <div className="mt-8 space-y-4 border-t border-slate-800/80 pt-7 text-sm text-slate-300">
                {siteConfig.contact.email && (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                )}
                {siteConfig.contact.phone && (
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    <span>{siteConfig.contact.phone}</span>
                  </a>
                )}
                {siteConfig.contact.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    <span>{siteConfig.contact.location}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-8 rounded-xl border border-slate-800/90 bg-[#070b18]/75 p-5">
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5 text-sm leading-relaxed text-slate-300">
                    <p className="font-medium text-white">
                      Contact details not published yet
                    </p>
                    <p className="text-slate-400">
                      Direct email, phone, and social links are intentionally left blank until real details are configured in{' '}
                      <span className="font-mono text-xs text-slate-300">
                        src/config/siteConfig.ts
                      </span>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}

            {hasSocialLinks && (
              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-300 transition-colors hover:text-violet-300"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              {submittedInquiry ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        Message sent successfully
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        Thank you for reaching out. Your inquiry has been submitted and I&apos;ll get back to you soon.
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-3 rounded-xl border border-slate-800/80 bg-[#050812]/80 p-5 text-sm">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                      <dt className="w-28 shrink-0 font-medium text-slate-400">Full Name</dt>
                      <dd className="text-slate-100">{submittedInquiry.name}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                      <dt className="w-28 shrink-0 font-medium text-slate-400">Email</dt>
                      <dd className="text-slate-100">{submittedInquiry.email}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                      <dt className="w-28 shrink-0 font-medium text-slate-400">Project Type</dt>
                      <dd className="text-slate-100">{submittedInquiry.topic}</dd>
                    </div>
                    <div className="border-t border-slate-800/80 pt-3">
                      <dt className="font-medium text-slate-400">Message</dt>
                      <dd className="mt-1.5 whitespace-pre-wrap leading-relaxed text-slate-200">
                        {submittedInquiry.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Send Another Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  action={siteConfig.contact.endpointUrl}
                  method="POST"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        disabled={isSubmitting}
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your full name"
                        className={`mt-2 block w-full rounded-lg border bg-[#050812]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70 ${
                          errors.name ? 'border-rose-400/80' : 'border-slate-700/80'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        disabled={isSubmitting}
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-2 block w-full rounded-lg border bg-[#050812]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70 ${
                          errors.email ? 'border-rose-400/80' : 'border-slate-700/80'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-topic"
                      name="projectType"
                      disabled={isSubmitting}
                      value={values.topic}
                      onChange={(e) => handleChange('topic', e.target.value)}
                      className="mt-2 block w-full rounded-lg border border-slate-700/80 bg-[#050812]/80 px-4 py-3 text-sm text-white transition-colors focus:border-violet-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {topicOptions.map((topic) => (
                        <option key={topic} value={topic} className="bg-[#070b18] text-white">
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      disabled={isSubmitting}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell me about the website or AI app you want to build..."
                      className={`mt-2 block w-full resize-y rounded-lg border bg-[#050812]/80 px-4 py-3 text-sm leading-relaxed text-white placeholder:text-slate-500 transition-colors focus:border-violet-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70 ${
                        errors.message ? 'border-rose-400/80' : 'border-slate-700/80'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(99,102,241,0.7)] transition-[filter,transform,opacity] duration-200 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
