import {useState} from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  PencilLine,
  Send,
} from 'lucide-react';
import type {SocialLinks} from '../types';

interface SocialAndContactSectionProps {
  socials: SocialLinks;
  onConfigureSocials: () => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function SocialAndContactSection({
  socials,
  onConfigureSocials,
}: SocialAndContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please include a short subject.';
    }
    if (values.message.trim().length < 12) {
      next.message = 'Please share a brief message (at least 12 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmittedDraft({...values});
    setCopied(false);
  };

  const formattedMessage = submittedDraft
    ? `From: ${submittedDraft.name} (${submittedDraft.email})\nSubject: ${submittedDraft.subject}\n\n${submittedDraft.message}`
    : '';

  const handleCopy = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const hasEmail = socials.email.trim().length > 0;
  const mailtoDraftHref =
    hasEmail && submittedDraft
      ? `mailto:${encodeURIComponent(socials.email)}?subject=${encodeURIComponent(
          submittedDraft.subject
        )}&body=${encodeURIComponent(
          `Hello Malka,\n\n${submittedDraft.message}\n\n— ${submittedDraft.name} (${submittedDraft.email})`
        )}`
      : '';

  const socialProfiles = [
    {
      key: 'linkedin',
      label: 'LinkedIn',
      placeholder: 'Add your LinkedIn profile URL',
      href: socials.linkedinUrl.trim(),
      icon: Linkedin,
      isExternal: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      placeholder: 'Add your GitHub profile URL',
      href: socials.githubUrl.trim(),
      icon: Github,
      isExternal: true,
    },
    {
      key: 'email',
      label: 'Email',
      placeholder: 'Add your email address',
      href: hasEmail ? `mailto:${socials.email.trim()}` : '',
      displayValue: hasEmail ? socials.email.trim() : '',
      icon: Mail,
      isExternal: false,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 md:py-28 bg-gradient-to-b from-[#FFF8ED]/75 via-[#F1ECFA]/55 to-white border-t border-[#EAE2F3]"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Heading + Social Profiles */}
          <div className="lg:col-span-5 reveal-section">
            <p className="text-sm text-[#8C7040] font-medium mb-3">06. Social &amp; Contact</p>
            <h2
              id="contact-heading"
              className="font-editorial text-[clamp(2.35rem,3.8vw,3.4rem)] leading-[1.06] font-semibold text-[#292633]"
            >
              Let&apos;s Connect
            </h2>
            <p className="mt-5 text-[15px] md:text-base leading-[1.78] text-[#5A5568] max-w-md">
              Have an idea, collaboration, or opportunity? I&apos;d love to connect and explore new
              possibilities.
            </p>

            {/* Social Media & Professional Profiles */}
            <div className="mt-10">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-[#8C7040] font-medium">Professional Profiles</p>
                <button
                  type="button"
                  onClick={onConfigureSocials}
                  className="inline-flex items-center gap-1.5 text-xs text-[#5A5568] hover:text-[#292633] transition-colors cursor-pointer"
                >
                  <PencilLine className="w-3.5 h-3.5 text-[#8C7040]" aria-hidden="true" />
                  Edit links
                </button>
              </div>

              <div className="space-y-3">
                {socialProfiles.map((profile) => {
                  const Icon = profile.icon;
                  const configured = profile.href.length > 0;
                  const subText = configured
                    ? profile.displayValue || profile.href.replace(/^https?:\/\//, '')
                    : profile.placeholder;

                  const inner = (
                    <>
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-[#F1ECFA] flex items-center justify-center text-[#292633] shrink-0 transition-colors group-hover:bg-[#E6DDF5]">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#292633]">{profile.label}</p>
                          <p className="text-xs text-[#5A5568] truncate">{subText}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#8C7040] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </>
                  );

                  return configured ? (
                    <a
                      key={profile.key}
                      href={profile.href}
                      target={profile.isExternal ? '_blank' : undefined}
                      rel={profile.isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/85 border border-[#EAE2F3] hover:border-[#D6C19A] transition-colors"
                    >
                      {inner}
                    </a>
                  ) : (
                    <button
                      key={profile.key}
                      type="button"
                      onClick={onConfigureSocials}
                      className="group w-full text-left flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/75 border border-dashed border-[#D6C19A]/80 hover:bg-white transition-colors cursor-pointer"
                    >
                      {inner}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7 reveal-section">
            <div className="rounded-[28px] bg-white p-7 sm:p-9 md:p-10 border border-[#EAE2F3] shadow-[0_24px_60px_-38px_rgba(41,38,51,0.18)]">
              {submittedDraft ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-full bg-[#F1ECFA] flex items-center justify-center text-[#292633] mb-5">
                    <Check className="w-5 h-5 text-[#8C7040]" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial text-3xl font-semibold text-[#292633]">
                    Your message is validated and ready
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#5A5568]">
                    Because this portfolio is currently a static site without a connected email
                    delivery service, your message has not been sent automatically. You can copy it
                    below{hasEmail ? ' or open it directly in your email app.' : ' or configure your email address under Edit links.'}
                  </p>

                  <div className="mt-6 rounded-2xl bg-[#FFF8ED] border border-[#EDE2CF] p-5 text-sm text-[#292633] whitespace-pre-wrap leading-relaxed">
                    {formattedMessage}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn-luxe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#D6C19A]" aria-hidden="true" />
                          Copied to clipboard
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#D6C19A]" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>

                    {hasEmail && (
                      <a
                        href={mailtoDraftHref}
                        className="btn-luxe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F1ECFA] text-[#292633] text-sm font-medium hover:bg-[#E6DDF5]"
                      >
                        <Mail className="w-4 h-4 text-[#8C7040]" aria-hidden="true" />
                        Open in Email App
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedDraft(null);
                        setValues({name: '', email: '', subject: '', message: ''});
                      }}
                      className="text-sm text-[#5A5568] hover:text-[#292633] px-3 py-2 cursor-pointer"
                    >
                      Write another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#292633] mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({...prev, name: e.target.value}));
                          if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-xl px-4 py-3 text-sm bg-[#FFF8ED]/55 border text-[#292633] placeholder:text-[#5A5568]/60 transition-colors focus:bg-white focus:border-[#8C7040] ${
                          errors.name ? 'border-[#9B2C2C]' : 'border-[#E6DDF5]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#292633] mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({...prev, email: e.target.value}));
                          if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-xl px-4 py-3 text-sm bg-[#FFF8ED]/55 border text-[#292633] placeholder:text-[#5A5568]/60 transition-colors focus:bg-white focus:border-[#8C7040] ${
                          errors.email ? 'border-[#9B2C2C]' : 'border-[#E6DDF5]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#292633] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => {
                        setValues((prev) => ({...prev, subject: e.target.value}));
                        if (errors.subject) setErrors((prev) => ({...prev, subject: undefined}));
                      }}
                      placeholder="Collaboration, project inquiry, or hello"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`w-full rounded-xl px-4 py-3 text-sm bg-[#FFF8ED]/55 border text-[#292633] placeholder:text-[#5A5568]/60 transition-colors focus:bg-white focus:border-[#8C7040] ${
                        errors.subject ? 'border-[#9B2C2C]' : 'border-[#E6DDF5]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#292633] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({...prev, message: e.target.value}));
                        if (errors.message) setErrors((prev) => ({...prev, message: undefined}));
                      }}
                      placeholder="Share a little about your idea or inquiry..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full rounded-xl px-4 py-3 text-sm bg-[#FFF8ED]/55 border text-[#292633] placeholder:text-[#5A5568]/60 transition-colors focus:bg-white focus:border-[#8C7040] resize-y ${
                        errors.message ? 'border-[#9B2C2C]' : 'border-[#E6DDF5]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="btn-luxe inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] cursor-pointer whitespace-nowrap"
                    >
                      Send Message
                      <Send className="w-4 h-4 text-[#D6C19A]" aria-hidden="true" />
                    </button>
                    <p className="text-xs text-[#5A5568]">
                      Client-side validation ready. Connect an email service for automated delivery.
                    </p>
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
