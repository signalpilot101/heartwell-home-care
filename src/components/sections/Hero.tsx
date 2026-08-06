import { Phone, ShieldCheck, Star, ChevronRight } from 'lucide-react';

const HERO_IMG =
  'https://images.pexels.com/photos/16364308/pexels-photo-16364308.jpeg?auto=compress&cs=tinysrgb&w=1400';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* soft background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/80 via-cream-50 to-cream-50" />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-accent-200/30 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        {/* Copy */}
        <div className="reveal max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-600/20 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-2 w-2 text-brand-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Care available 24/7 — same-day starts
          </span>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Compassionate care,<br />
            <span className="text-brand-700">right at home.</span>
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-ink-800/80">
            We help your loved ones live safely, comfortably, and with dignity in
            the place they love most. Personalized home health care from
            caregivers who feel like family.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-700/30 transition-all duration-200 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-700/40"
            >
              Book a Free Consultation
              <ChevronRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="tel:+18005551234"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-ink-900 ring-1 ring-ink-900/10 transition-all duration-200 hover:bg-cream-100 hover:ring-ink-900/20"
            >
              <Phone size={18} className="text-brand-700" />
              (800) 555-1234
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-800/70">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={18} className="text-brand-600" />
              Licensed, bonded & insured
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="flex" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className="fill-accent-400 text-accent-400" />
                ))}
              </span>
              Rated 4.9 by 300+ families
            </span>
          </div>
        </div>

        {/* Image */}
        <div className="reveal relative" data-reveal-delay="120">
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-900/20 ring-1 ring-white/40">
            <img
              src={HERO_IMG}
              alt="A caregiver gently holding the hands of an elderly woman, showing compassion and support."
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/5] lg:aspect-[4/5]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent" />
          </div>

          {/* floating stat card */}
          <div className="animate-float-slow absolute -left-4 bottom-10 hidden rounded-2xl bg-white/95 p-4 shadow-xl shadow-ink-900/10 ring-1 ring-ink-900/5 backdrop-blur sm:block">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-600/10">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-ink-900">18+ yrs</p>
                <p className="text-xs text-ink-800/60">of trusted care</p>
              </div>
            </div>
          </div>

          {/* floating rating card */}
          <div
            className="animate-float-slow absolute -right-3 top-10 hidden rounded-2xl bg-white/95 p-4 shadow-xl shadow-ink-900/10 ring-1 ring-ink-900/5 backdrop-blur sm:block"
            style={{ animationDelay: '1.5s' }}
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-accent-400 text-accent-400" />
              ))}
            </div>
            <p className="mt-1.5 max-w-[150px] text-xs leading-snug text-ink-800/70">
              “They gave us peace of mind when we needed it most.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
