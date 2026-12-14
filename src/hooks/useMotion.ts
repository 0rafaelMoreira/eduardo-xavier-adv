import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Tracks window scrollY smoothly via requestAnimationFrame for GPU-only parallax transforms.
 * Returns 0 when prefers-reduced-motion is active.
 */
export function useScrollY(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId = 0;
    let ticking = false;

    const update = () => {
      setScrollY(window.scrollY || 0);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return scrollY;
}

/**
 * Returns normalized 0..1 scroll progress for the full document.
 */
export function useScrollProgress(): number {
  const scrollY = useScrollY();
  const [maxScroll, setMaxScroll] = useState(1);

  useEffect(() => {
    const measure = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setMaxScroll(total > 0 ? total : 1);
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  return Math.min(1, Math.max(0, scrollY / maxScroll));
}

/**
 * Observes when an element enters the viewport to trigger a one-shot entrance animation.
 * Defaults to visible if reduced motion is enabled or IntersectionObserver is unsupported.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold]);

  return { ref, isVisible };
}

/**
 * Computes a bounded vertical offset (-range..+range px) based on element position in viewport.
 */
export function useElementParallax<T extends HTMLElement = HTMLDivElement>(maxOffset = 28) {
  const ref = useRef<T | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId = 0;
    let ticking = false;

    const calculate = () => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // -1 when above viewport, 0 when centered, +1 when below
        const centerProgress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, centerProgress));
        setOffset(clamped * maxOffset);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(calculate);
        ticking = true;
      }
    };

    calculate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [maxOffset]);

  return { ref, offset };
}

/**
 * Animates a number smoothly from 0 to `target` once the element enters the viewport.
 * Respects prefers-reduced-motion by returning `target` immediately.
 */
export function useCountUp<T extends HTMLElement = HTMLDivElement>(
  target: number,
  durationMs = 1400,
) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const rafFallback = window.requestAnimationFrame(() => setValue(target));
      return () => window.cancelAnimationFrame(rafFallback);
    }

    let rafId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          observer.disconnect();
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / durationMs);
            // easeOutCubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
              rafId = window.requestAnimationFrame(step);
            }
          };

          rafId = window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return { ref, value };
}
