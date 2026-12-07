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

function revealCard(timeline: gsap.core.Timeline, card: HTMLElement, start: number) {
  const image = card.querySelector("[data-collection-image]");
  const link = card.querySelector("[data-collection-link]");
  const [heading, description] = card.querySelectorAll<HTMLElement>("[data-text-reveal]");
  if (!image || !link || !heading || !description) return;

  timeline.from(image, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2 }, start);
  addTextReveal(timeline, heading, start + 0.28, { duration: 0.6 });
  addTextReveal(timeline, description, start + 0.44, { duration: 0.6 });
  timeline.from(link, { opacity: 0, y: 10, duration: 0.55 }, start + 0.57);
}

export function useCollectionsAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    const header = root?.querySelector<HTMLElement>("[data-collections-header]");
    const grid = root?.querySelector<HTMLElement>("[data-collections-grid]");
    if (!header || !grid) return;

    const [eyebrow, heading, description] = header.querySelectorAll<HTMLElement>("[data-text-reveal]");
    if (!eyebrow || !heading || !description) return;

    const cards = gsap.utils.toArray<HTMLElement>("[data-collection-card]", grid);
    const motion = gsap.matchMedia();
    motion.add({
      enabled: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1024px)",
    }, ({ conditions }) => {
      if (!conditions?.enabled) return;

      const headerTimeline = viewportTimeline(header);
      addTextReveal(headerTimeline, eyebrow, 0, { duration: 0.5 });
      addTextReveal(headerTimeline, heading, 0.12, { duration: 0.8 });
      addTextReveal(headerTimeline, description, 0.28, { duration: 0.65 });

      if (conditions.desktop) {
        const gridTimeline = viewportTimeline(grid);
        cards.forEach((card, index) => revealCard(gridTimeline, card, index * 0.14));
      } else {
        cards.forEach((card) => revealCard(viewportTimeline(card), card, 0));
      }
    });

    return () => motion.revert();
  }, { scope: section });
}
