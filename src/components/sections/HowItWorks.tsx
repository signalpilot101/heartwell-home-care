import { steps } from '@/data/site';
import { Check } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-brand-900 py-20 text-cream-50 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-30">
        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-brand-700/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-300">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Getting started is simple
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream-100/70">
            Four gentle steps stand between you and the peace of mind your family
            deserves. We handle the details — you stay focused on your loved one.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.number}
              className="reveal relative"
              data-reveal-delay={String(i * 110)}
            >
              {/* connector line */}
              {i < steps.length - 1 && (
                <div className="absolute left-[3.25rem] top-9 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-brand-400/60 to-transparent lg:block" />
              )}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/15 font-display text-2xl font-semibold text-brand-200 ring-1 ring-brand-400/30 backdrop-blur">
                {s.number}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cream-100/70">
                {s.description}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal mt-14 flex flex-col items-center gap-4 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 sm:flex-row sm:justify-between">
          <p className="flex items-center gap-3 text-base text-cream-100/90">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500/20 text-brand-200">
              <Check size={18} strokeWidth={2.6} />
            </span>
            No obligation. No cost. Just answers.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-accent-400 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-accent-300"
          >
            Schedule Your Free Visit
          </a>
        </div>
      </div>
    </section>
  );
}
