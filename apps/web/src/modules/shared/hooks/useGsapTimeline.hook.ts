'use client';

import { useLayoutEffect, type RefObject, type DependencyList } from 'react';
import { gsap } from 'gsap';

export function useGsapTimeline(
  scope: RefObject<HTMLElement | null>,
  builder: (tl: gsap.core.Timeline, ctx: gsap.Context) => void,
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context((self) => {
      const tl = gsap.timeline();
      builder(tl, self);
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, ...deps]);
}
