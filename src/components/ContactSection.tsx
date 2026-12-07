import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { ARTIST_CONFIG } from '../data/artist';
import { buildMailtoHref, validateContactForm, type ContactFormValues } from '../utils/youtube';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [draft, setDraft] = useState<{ values: ContactFormValues; mailtoHref: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const cleanedValues: ContactFormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    const mailtoHref = buildMailtoHref({
      to: ARTIST_CONFIG.contactEmail,
      ...cleanedValues,
    });

    setErrors({});
    setCopied(false);
    setDraft({ values: cleanedValues, mailtoHref });

    // Launch the visitor's default email client via a real mailto anchor without leaving the page
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    const formatted = [
      `To: ${ARTIST_CONFIG.contactEmail}`,
      `Subject: Malt Melody Inquiry from ${draft.values.name}`,
      `From: ${draft.values.name} <${draft.values.email}>`,
      '',
      draft.values.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleEditDraft = () => {
    if (draft) {
      setValues(draft.values);
    }
    setDraft(null);
    setCopied(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-[#D4AF37]/15 bg-gradient-to-b from-[#11060A] to-[#090607] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm text-[#D4AF37]">Connect &amp; Inquiries</p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F7F1E8] sm:text-5xl"
            >
              Share a note with Kamalakshi Devi (Liza)
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C7B9AE] sm:mt-5">
              Have a favorite song, a collaboration idea, or a message for Malt Melody? Prepare an
              email directly below or subscribe on YouTube to hear upcoming releases.
            </p>

            <div className="mt-7 space-y-4 border-t border-[#D4AF37]/15 pt-6">
              <div>
                <p className="text-xs text-[#9E8C80]">Direct Email</p>
                <a
                  href={`mailto:${ARTIST_CONFIG.contactEmail}?subject=${encodeURIComponent('Malt Melody Inquiry')}`}
                  className="mt-1 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ARTIST_CONFIG.contactEmail}</span>
                </a>
              </div>

              <div>
                <a
                  href={ARTIST_CONFIG.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#6B152A] px-4 py-2.5 text-sm font-semibold text-[#F7F1E8] transition-colors duration-200 hover:border-[#E8CA6E] hover:bg-[#841B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <span>Subscribe to YouTube</span>
                  <ExternalLink className="h-4 w-4 text-[#E8CA6E]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#15080D] p-5 sm:p-8">
              {draft ? (
                <div data-testid="contact-email-draft" className="space-y-4 py-2">
                  <div className="flex items-center gap-3 text-[#E8CA6E]">
                    <Mail className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-semibold text-[#F7F1E8]">
                      Email draft ready to send
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#C7B9AE]">
                    Because this site does not use a backend mail server, your message has{' '}
                    <span className="font-medium text-[#F7F1E8]">not been sent automatically</span>.
                    Click below to open your email app with everything pre-filled, or copy the
                    message to send from your preferred webmail.
                  </p>

                  <div className="space-y-1.5 border-y border-[#D4AF37]/15 py-4 text-sm text-[#C7B9AE]">
                    <p>
                      <span className="text-[#E8CA6E]">To:</span> {ARTIST_CONFIG.contactEmail}
                    </p>
                    <p>
                      <span className="text-[#E8CA6E]">From:</span> {draft.values.name} (
                      {draft.values.email})
                    </p>
                    <p className="pt-1 italic text-[#E5DBD2]">&ldquo;{draft.values.message}&rdquo;</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={draft.mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#090607] transition-colors duration-200 hover:bg-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#260D16] px-4 py-2.5 text-sm font-medium text-[#F7F1E8] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#E8CA6E]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#E8CA6E]" aria-hidden="true" />
                          <span>Copied Message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#E8CA6E]" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleEditDraft}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D4AF37]/20 px-4 py-2.5 text-sm font-medium text-[#C7B9AE] transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#F7F1E8]"
                    >
                      Edit Draft
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#E5DBD2]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Enter your name"
                        className="mt-2 block w-full rounded-lg border border-[#D4AF37]/25 bg-[#0B0608] px-4 py-3 text-sm text-[#F7F1E8] placeholder:text-[#8E7D73] transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#F29AA8]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#E5DBD2]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className="mt-2 block w-full rounded-lg border border-[#D4AF37]/25 bg-[#0B0608] px-4 py-3 text-sm text-[#F7F1E8] placeholder:text-[#8E7D73] transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[#F29AA8]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#E5DBD2]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Write a message or share your thoughts on the songs..."
                      className="mt-2 block w-full rounded-lg border border-[#D4AF37]/25 bg-[#0B0608] px-4 py-3 text-sm text-[#F7F1E8] placeholder:text-[#8E7D73] transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[#F29AA8]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#090607] transition-all duration-200 hover:bg-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:w-auto"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Compose Email via Mail App</span>
                    </button>

                    <p className="text-xs leading-relaxed text-[#9E8C80]">
                      No backend email server is connected. Submitting opens a pre-filled draft in
                      your email app to{' '}
                      <a
                        href={`mailto:${ARTIST_CONFIG.contactEmail}`}
                        className="text-[#E8CA6E] underline underline-offset-2 hover:text-[#FFF0BD]"
                      >
                        {ARTIST_CONFIG.contactEmail}
                      </a>
                      , with a copy option for webmail.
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
