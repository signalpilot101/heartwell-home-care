import { useState } from 'react';
import { faqs } from '@/data/site';
import { Plus, Minus } from 'lucide-react';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="reveal text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
            Questions, answered
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-800/70">
            A few of the things families ask us most. Don’t see yours? We’re
            always a phone call away.
          </p>
        </div>

        <div className="reveal mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.question}
                className={`overflow-hidden rounded-2xl bg-white ring-1 transition-all duration-300 ${
                  isOpen ? 'ring-brand-600/30 shadow-md shadow-brand-900/5' : 'ring-ink-900/5'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-semibold text-ink-900">
                    {f.question}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                      isOpen ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'
                    }`}
                  >
                    {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-base leading-relaxed text-ink-800/75">
                      {f.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
