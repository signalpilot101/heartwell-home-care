import { stats } from '@/data/site';
import { Quote } from 'lucide-react';

const ABOUT_IMG =
  'https://images.pexels.com/photos/7345459/pexels-photo-7345459.jpeg?auto=compress&cs=tinysrgb&w=1100';
const SECONDARY_IMG =
  'https://images.pexels.com/photos/16364307/pexels-photo-16364307.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Images */}
          <div className="reveal relative">
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-brand-900/15 ring-1 ring-white/40">
              <img
                src={ABOUT_IMG}
                alt="A healthcare professional checking the blood pressure of an elderly woman in a cozy home setting."
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-44 overflow-hidden rounded-2xl shadow-xl shadow-ink-900/15 ring-4 ring-cream-50 sm:block lg:-right-8 lg:w-52">
              <img
                src={SECONDARY_IMG}
                alt="A caregiver helping an elderly woman drink tea, showing empathy and support."
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </div>
            {/* badge */}
            <div className="absolute -left-3 top-6 rounded-2xl bg-brand-600 px-5 py-4 text-white shadow-lg shadow-brand-700/30">
              <p className="font-display text-3xl font-semibold leading-none">18+</p>
              <p className="mt-1 text-xs text-brand-50/90">years of service</p>
            </div>
          </div>

          {/* Copy */}
          <div className="reveal" data-reveal-delay="120">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              About Heartwell
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Care built on trust,<br />delivered with heart
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-800/75">
              <p>
                For nearly two decades, Heartwell has helped families keep their
                loved ones safe, comfortable, and independent at home. We began as
                a small team of nurses who believed care should feel personal —
                and we’ve never lost that conviction.
              </p>
              <p>
                Today, our nurse-led approach pairs each family with carefully
                matched, rigorously trained caregivers. We learn your routines,
                respect your preferences, and treat your loved one the way we’d
                treat our own.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-semibold text-brand-700">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-ink-800/60">{s.label}</p>
                </div>
              ))}
            </div>

            <figure className="mt-9 rounded-2xl bg-white p-5 ring-1 ring-ink-900/5">
              <Quote size={22} className="text-brand-300" />
              <blockquote className="mt-2 text-base italic leading-relaxed text-ink-800/85">
                “We don’t just send a caregiver. We send the right caregiver —
                and we stay close enough to notice when something changes.”
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-ink-900">
                Maria Delgado, RN — Director of Nursing
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
