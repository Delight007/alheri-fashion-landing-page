"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

function viewportTimeline(element: HTMLElement) {
  return gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: element, start: "top 85%", once: true },
  });
}

function revealCard(timeline: gsap.core.Timeline, card: HTMLElement, start: number) {
  const [label, heading, description] = card.querySelectorAll<HTMLElement>("[data-text-reveal]");
  const image = card.querySelector("[data-featured-image]");
  if (!label || !heading || !description || !image) return;

  timeline.from(card, { opacity: 0, y: 36, duration: 0.7 }, start);
  addTextReveal(timeline, label, start + 0.13, { duration: 0.45 });
  addTextReveal(timeline, heading, start + 0.24, { duration: 0.8 });
  timeline.from(image, { clipPath: "inset(100% 0% 0% 0%)", duration: 1 }, start + 0.39);
  addTextReveal(timeline, description, start + 0.69, { duration: 0.55 });
}

export function useFeaturedAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    const header = root?.querySelector<HTMLElement>("[data-featured-header]");
    const grid = root?.querySelector<HTMLElement>("[data-featured-grid]");
    if (!header || !grid) return;

    const [heading, description] = header.querySelectorAll<HTMLElement>("[data-text-reveal]");
    if (!heading || !description) return;

    const cards = gsap.utils.toArray<HTMLElement>("[data-featured-card]", grid);
    const motion = gsap.matchMedia();
    motion.add({
      enabled: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1024px)",
    }, ({ conditions }) => {
      if (!conditions?.enabled) return;

      const headerTimeline = viewportTimeline(header);
      addTextReveal(headerTimeline, heading, 0, { duration: 0.8 });
      addTextReveal(headerTimeline, description, 0.17, { duration: 0.65 });

      if (conditions.desktop) {
        const gridTimeline = viewportTimeline(grid);
        cards.forEach((card, index) => revealCard(gridTimeline, card, index * 0.15));
      } else {
        cards.forEach((card) => revealCard(viewportTimeline(card), card, 0));
      }
    });

    return () => motion.revert();
  }, { scope: section });
}
