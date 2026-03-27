'use client';

import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface RevealOptions {
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale' | 'rotate';
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  end?: string;
  markers?: boolean;
  once?: boolean;
  ease?: string;
  scrub?: boolean | number;
  scale?: number;
  rotation?: number;
}

export function useGsapReveal(
  ref: RefObject<HTMLElement | null>,
  options: RevealOptions = {},
) {
  const {
    direction = 'up',
    distance = 80,
    duration = 1,
    delay = 0,
    stagger = 0,
    start = 'top 80%',
    end = 'bottom 20%',
    markers = false,
    once = false, // DEFAULT: reverse on scroll up
    ease = 'power4.out',
    scrub = false,
    scale: scaleVal = 0.85,
    rotation = 5,
  } = options;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1 });
      return;
    }

    const targets = stagger ? el.children : el;

    const fromVars: gsap.TweenVars = { opacity: 0 };

    switch (direction) {
      case 'up':
        fromVars.y = distance;
        break;
      case 'down':
        fromVars.y = -distance;
        break;
      case 'left':
        fromVars.x = distance;
        break;
      case 'right':
        fromVars.x = -distance;
        break;
      case 'scale':
        fromVars.scale = scaleVal;
        break;
      case 'rotate':
        fromVars.rotation = rotation;
        fromVars.y = distance * 0.5;
        break;
      case 'fade':
        break;
    }

    const ctx = gsap.context(() => {
      gsap.set(targets, fromVars);

      gsap.to(targets, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        duration,
        delay,
        stagger: stagger || undefined,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          end,
          toggleActions: once
            ? 'play none none none'
            : 'play reverse play reverse',
          scrub: scrub || undefined,
          markers,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [ref, direction, distance, duration, delay, stagger, start, end, markers, once, ease, scrub, scaleVal, rotation]);
}
