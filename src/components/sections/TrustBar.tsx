import { ShieldCheck, HeartHandshake, Clock, Award } from 'lucide-react';

const items = [
  { icon: ShieldCheck, label: 'Licensed & Insured' },
  { icon: HeartHandshake, label: 'Compassionate Caregivers' },
  { icon: Clock, label: '24/7 Availability' },
  { icon: Award, label: 'Nurse-Led Care Plans' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-cream-200 bg-white/60 backdrop-blur">
      <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:justify-between">
          {items.map((it) => (
            <div
              key={it.label}
              className="flex items-center gap-2.5 text-sm font-medium text-ink-800/80"
            >
              <it.icon size={20} className="text-brand-600" strokeWidth={2.2} />
              {it.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
