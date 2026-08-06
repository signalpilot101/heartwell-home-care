import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';

const CTA_IMG =
  'https://images.pexels.com/photos/339620/pexels-photo-339620.jpeg?auto=compress&cs=tinysrgb&w=1400';

const careTypes = [
  'Personal Care',
  'Skilled Nursing',
  'Companionship',
  'Post-Hospital Recovery',
  'Dementia / Alzheimer’s',
  '24/7 Live-In Care',
  'Not sure yet',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-cream-50 to-accent-50/40" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left — info + image */}
          <div className="reveal flex flex-col">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Get in touch
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Let’s build a plan<br />for your family
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-800/75">
              Tell us a little about your loved one and we’ll arrange a free,
              no-pressure home visit. Most families hear back within a few hours.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl shadow-lg shadow-brand-900/15 ring-1 ring-white/40">
              <img
                src={CTA_IMG}
                alt="A caregiver holding the hands of an elderly patient, symbolizing compassion."
                className="aspect-[16/9] w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <InfoItem icon={Phone} title="Call us" value="(800) 555-1234" href="tel:+18005551234" />
              <InfoItem icon={Mail} title="Email us" value="care@heartwell.com" href="mailto:care@heartwell.com" />
              <InfoItem icon={MapPin} title="Visit us" value="1200 Riverside Ave, Springfield" />
              <InfoItem icon={Clock} title="Open" value="24 hours, 7 days a week" />
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal lg:pl-4" data-reveal-delay="120">
            <div className="rounded-3xl bg-white p-7 shadow-xl shadow-brand-900/10 ring-1 ring-ink-900/5 sm:p-9">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-600/20">
                    <CheckCircle2 size={36} strokeWidth={2.2} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink-900">
                    Thank you — message received
                  </h3>
                  <p className="mt-3 max-w-sm text-base text-ink-800/70">
                    A member of our care team will reach out within a few hours to
                    schedule your free consultation.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-2xl font-semibold text-ink-900">
                    Request a free consultation
                  </h3>
                  <p className="mt-2 text-sm text-ink-800/60">
                    We’ll never share your information. This is simply the
                    fastest way to get started.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Your name" htmlFor="name">
                        <input id="name" name="name" type="text" required placeholder="Jane Doe"
                          className="input" />
                      </Field>
                      <Field label="Phone number" htmlFor="phone">
                        <input id="phone" name="phone" type="tel" required placeholder="(555) 123-4567"
                          className="input" />
                      </Field>
                    </div>
                    <Field label="Email address" htmlFor="email">
                      <input id="email" name="email" type="email" required placeholder="jane@example.com"
                        className="input" />
                    </Field>
                    <Field label="Who is the care for?" htmlFor="recipient">
                      <input id="recipient" name="recipient" type="text" placeholder="My mother, my father, myself…"
                        className="input" />
                    </Field>
                    <Field label="What kind of care are you considering?" htmlFor="careType">
                      <select id="careType" name="careType" className="input" defaultValue="">
                        <option value="" disabled>Select one…</option>
                        {careTypes.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Anything you’d like us to know?" htmlFor="message">
                      <textarea id="message" name="message" rows={3}
                        placeholder="Tell us about your loved one’s needs, schedule, or any questions you have."
                        className="input resize-none" />
                    </Field>
                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-700/30 transition-all duration-200 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-700/40"
                    >
                      Request My Free Consultation
                      <Send size={17} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <p className="text-center text-xs text-ink-800/50">
                      By submitting, you agree to be contacted about care services. No spam, ever.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({
  icon: Icon,
  title,
  value,
  href,
}: {
  icon: typeof Phone;
  title: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-600/10">
        <Icon size={19} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-800/50">{title}</p>
        <p className="mt-0.5 text-sm font-medium text-ink-900">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block rounded-xl p-1 transition-colors hover:bg-cream-100">
      {inner}
    </a>
  ) : (
    <div className="rounded-xl p-1">{inner}</div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-900">{label}</span>
      {children}
    </label>
  );
}
