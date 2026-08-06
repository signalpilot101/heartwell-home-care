import { useEffect, useRef } from 'react';

/**
 * Adds `is-visible` to elements with the `reveal` class as they scroll
 * into view. Supports a `data-reveal-delay` attribute (ms) for stagger.
 */
export function useScrollReveal() {
  const observed = useRef<Set<Element>>(new Set());

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = Number(el.dataset.revealDelay ?? 0);
            window.setTimeout(() => el.classList.add('is-visible'), delay);
            io.unobserve(el);
            observed.current.delete(el);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    const scan = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        if (!observed.current.has(el)) {
          observed.current.add(el);
          io.observe(el);
        }
      });
    };

    scan();
    // Re-scan shortly after mount in case late content paints in.
    const t = window.setTimeout(scan, 400);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
      observed.current.clear();
    };
  }, []);
}
