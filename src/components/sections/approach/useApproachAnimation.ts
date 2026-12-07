"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

function viewportTimeline(element: HTMLElement) {
  return gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: element, start: "clamp(top 85%)", once: true },
  });
}

function revealValue(timeline: gsap.core.Timeline, value: HTMLElement, start: number) {
  const divider = value.querySelector("[data-approach-divider]");
  const [heading, description] = value.querySelectorAll<HTMLElement>("[data-text-reveal]");
  if (!divider || !heading || !description) return;

  timeline.from(divider, { scaleX: 0, duration: 0.9 }, start);
  addTextReveal(timeline, heading, start + 0.1, { duration: 0.8 });
  addTextReveal(timeline, description, start + 0.24, { duration: 0.8 });
}

export function useApproachAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    const header = root?.querySelector<HTMLElement>("[data-approach-header]");
    const grid = root?.querySelector<HTMLElement>("[data-approach-values]");
    if (!header || !grid) return;

    const [eyebrow, heading, statement] = header.querySelectorAll<HTMLElement>("[data-text-reveal]");
    if (!eyebrow || !heading || !statement) return;

    const values = gsap.utils.toArray<HTMLElement>("[data-approach-value]", grid);
    const motion = gsap.matchMedia();

    motion.add({
      enabled: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1024px)",
    }, ({ conditions }) => {
      if (!conditions?.enabled) return;

      const headerTimeline = viewportTimeline(header);
      addTextReveal(headerTimeline, eyebrow, 0, { duration: 0.5 });
      addTextReveal(headerTimeline, heading, 0.12, { duration: 0.85, stagger: 0.13 });
      addTextReveal(headerTimeline, statement, 0.32, { duration: 0.8 });

      if (conditions.desktop) {
        const valuesTimeline = viewportTimeline(grid);
        values.forEach((value, index) => revealValue(valuesTimeline, value, index * 0.14));
      } else {
        values.forEach((value) => revealValue(viewportTimeline(value), value, 0));
      }
    });

    return () => motion.revert();
  }, { scope: section });
}
