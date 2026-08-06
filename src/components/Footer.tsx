import { Phone, Mail, MapPin, Clock, Heart } from 'lucide-react';
import Logo from './Logo';
import { navLinks } from '@/data/site';

const serviceLinks = [
  'Personal Care',
  'Skilled Nursing',
  'Companionship',
  'Post-Hospital Recovery',
  'Dementia Care',
  '24/7 Live-In Care',
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-cream-100">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 border-t border-white/10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Logo variant="light" size="md" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-100/70">
              Compassionate, professional home health care that helps your loved
              ones live well — in the place they love most.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-cream-100/80 ring-1 ring-white/10">
                <Heart size={13} className="fill-accent-400 text-accent-400" />
                Licensed & Insured
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-cream-100/80 ring-1 ring-white/10">
                Bonded Caregivers
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-cream-100/50">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-cream-100/80 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-cream-100/50">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-cream-100/80 transition-colors hover:text-white"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-cream-100/50">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-cream-100/80">
              <li className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-brand-300" />
                <a href="tel:+18005551234" className="transition-colors hover:text-white">
                  (800) 555-1234
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-brand-300" />
                <a href="mailto:care@heartwell.com" className="transition-colors hover:text-white">
                  care@heartwell.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-brand-300" />
                <span>1200 Riverside Ave, Suite 200<br />Springfield, ST 00000</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-brand-300" />
                <span>Open 24 hours, 7 days a week</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-cream-100/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Heartwell Home Care. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-white">Privacy</a>
            <a href="#top" className="transition-colors hover:text-white">Terms</a>
            <a href="#top" className="transition-colors hover:text-white">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
