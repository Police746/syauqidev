'use client';

import { useEffect } from 'react';

/**
 * Lightweight GPU-only IntersectionObserver controller that gives every section
 * smooth automatic entrance & exit animations as the user scrolls on HP, Tablet, and Desktop.
 */
export default function SmoothScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('main section:not(#hero), footer')
    );

    if (targets.length === 0) return;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => {
        el.classList.remove('reveal-4d', 'is-exited-top');
        el.classList.add('is-visible');
      });
      return;
    }

    // Prepare sections below the fold without touching Hero (keeps LCP 100%)
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      el.classList.add('reveal-4d');
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            el.classList.remove('is-exited-top');
          } else {
            // Smooth exit depending on scroll direction (above vs below viewport)
            if (entry.boundingClientRect.top < 0) {
              el.classList.remove('is-visible');
              el.classList.add('is-exited-top');
            } else {
              el.classList.remove('is-visible', 'is-exited-top');
            }
          }
        });
      },
      {
        threshold: [0.04, 0.12],
        rootMargin: '0px 0px -4% 0px'
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
