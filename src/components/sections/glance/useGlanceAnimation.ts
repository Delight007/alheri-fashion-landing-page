"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

function viewportTimeline(trigger: HTMLElement) {
  return gsap.timeline({
    scrollTrigger: { trigger, start: "clamp(top 85%)", once: true },
  });
}

function revealHighlight(timeline: gsap.core.Timeline, item: HTMLElement, start: number) {
  const [heading, description] = item.querySelectorAll<HTMLElement>("[data-text-reveal]");
  if (!heading || !description) return;

  addTextReveal(timeline, heading, start, { duration: 0.8, maskedOffset: 100, maskedFade: true });
  addTextReveal(timeline, description, start + 0.18, { duration: 0.7 });
}

export function useGlanceAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    if (!root) return;

    const items = gsap.utils.toArray<HTMLElement>("[data-glance-item]", root);
    const motion = gsap.matchMedia();

    motion.add({
      enabled: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1024px)",
    }, ({ conditions }) => {
      if (!conditions?.enabled) return;

      if (conditions.desktop) {
        const timeline = viewportTimeline(root);
        items.forEach((item, index) => revealHighlight(timeline, item, index * 0.15));
      } else {
        items.forEach((item) => revealHighlight(viewportTimeline(item), item, 0));
      }
    });

    return () => motion.revert();
  }, { scope: section });
}
