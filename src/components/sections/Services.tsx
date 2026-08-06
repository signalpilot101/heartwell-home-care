import { services } from '@/data/site';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
            Care that meets your family<br className="hidden sm:block" /> where you are
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-800/70">
            From a few hours of companionship to round-the-clock skilled nursing,
            we tailor every plan to your loved one’s needs and rhythms.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="reveal group relative flex flex-col overflow-hidden rounded-2xl bg-white p-7 ring-1 ring-ink-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10 hover:ring-brand-600/20"
              data-reveal-delay={String((i % 3) * 90)}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-600/10 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                <s.icon size={26} strokeWidth={2.1} />
              </div>
              <h3 className="relative mt-5 font-display text-xl font-semibold text-ink-900">
                {s.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-ink-800/70">
                {s.description}
              </p>
              <ul className="relative mt-5 space-y-2.5">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-ink-800/80">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2.5 6.5L5 9l4.5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
              >
                Learn more
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
