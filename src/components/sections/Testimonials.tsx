import { testimonials } from '@/data/site';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative scroll-mt-24 overflow-hidden bg-cream-100 py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-accent-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Family Stories
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
            Loved by the families<br />we serve
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 text-sm text-ink-800/70">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={17} className="fill-accent-400 text-accent-400" />
              ))}
            </span>
            <span className="font-semibold text-ink-900">4.9</span>
            <span>average from 300+ reviews</span>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="reveal relative flex flex-col rounded-2xl bg-white p-7 ring-1 ring-ink-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10"
              data-reveal-delay={String(i * 110)}
            >
              <Quote size={28} className="text-brand-200" />
              <blockquote className="mt-3 flex-1 text-base leading-relaxed text-ink-800/85">
                {t.quote}
              </blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-cream-200 pt-5">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 font-display text-base font-semibold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <figcaption className="text-sm font-semibold text-ink-900">{t.name}</figcaption>
                  <p className="text-xs text-ink-800/60">{t.relation}</p>
                </div>
                <div className="ml-auto flex">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-accent-400 text-accent-400" />
                  ))}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
