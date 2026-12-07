import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Send } from 'lucide-react';
import { SONGS } from '../data/songs';
import { validateContactForm, type ContactFormValues } from '../utils/youtube';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-[#D4AF37]/15 bg-gradient-to-b from-[#11060A] to-[#090607] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm text-[#D4AF37]">Connect &amp; Inquiries</p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F7F1E8] sm:text-5xl"
            >
              Share a note with Kamalakshi Devi (Liza)
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#C7B9AE]">
              Have a favorite song, a collaboration idea, or a message for Malt Melody? Reach out
              directly or follow upcoming releases on YouTube.
            </p>

            <div className="mt-8 border-t border-[#D4AF37]/15 pt-6">
              <p className="text-sm text-[#C7B9AE]">Watch the full video catalog</p>
              <a
                href={SONGS[0].youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <span>Open Featured Session on YouTube</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#15080D] p-6 sm:p-8">
              {submitted ? (
                <div data-testid="contact-confirmation" className="space-y-4 py-4">
                  <div className="flex items-center gap-3 text-[#E8CA6E]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-semibold text-[#F7F1E8]">
                      Thank you, {submitted.name}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#C7B9AE]">
                    Your note has been recorded for Malt Melody. We appreciate you taking a moment
                    to connect with Kamalakshi Devi (Liza)&apos;s musical journey.
                  </p>
                  <div className="border-t border-[#D4AF37]/15 pt-4 text-sm text-[#C7B9AE]">
                    <p>
                      <span className="text-[#E8CA6E]">Reply Email:</span> {submitted.email}
                    </p>
                    <p className="mt-2 italic text-[#E5DBD2]">&ldquo;{submitted.message}&rdquo;</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-2 inline-flex min-h-[42px] items-center rounded-lg border border-[#D4AF37]/35 bg-[#260D16] px-4 py-2 text-sm font-medium text-[#F7F1E8] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#E8CA6E]"
                  >
                    Send Another Message
                  </button>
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

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#090607] transition-all duration-200 hover:bg-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
