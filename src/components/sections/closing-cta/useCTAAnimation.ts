"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

export function useCTAAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    if (!root) return;

    const [eyebrow, heading, description] = root.querySelectorAll<HTMLElement>("[data-text-reveal]");
    const actions = root.querySelectorAll("[data-cta-action]");
    if (!eyebrow || !heading || !description || !actions.length) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root, start: "clamp(top 85%)", once: true, refreshPriority: -1 },
      });

      addTextReveal(timeline, eyebrow, 0, { duration: 0.5 });
      addTextReveal(timeline, heading, 0.16, { duration: 0.9, stagger: 0.15 });
      addTextReveal(timeline, description, 0.55, { duration: 0.8 });
      timeline.from(actions, {
        opacity: 0,
        y: 14,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      }, 0.74);
    });

    return () => motion.revert();
  }, { scope: section });
}
