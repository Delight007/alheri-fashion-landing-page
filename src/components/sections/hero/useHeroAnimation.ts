"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

export function useHeroAnimation(root: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    if (!root.current) return;

    const conditions = gsap.matchMedia();
    conditions.add("(prefers-reduced-motion: no-preference)", () => {
      const landing = root.current;
      const section = landing?.querySelector("[data-hero-section]");
      if (!landing || !section) return;

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      });

      timeline.from("[data-header-reveal]", { opacity: 0, y: -6, duration: 0.4 }, 0);
      timeline.from("[data-hero='background']", { opacity: 0, duration: 0.85 }, 0);
      timeline.from("[data-hero='eyebrow']", { opacity: 0, y: 10, duration: 0.55 }, 0.1);

      const heading = section.querySelector<HTMLElement>("[data-hero='headline'] [data-text-reveal]");
      if (heading) addTextReveal(timeline, heading, 0.25);

      timeline.from("[data-hero='description']", { opacity: 0, y: 14, duration: 0.65 }, 0.65);
      timeline.from("[data-hero='cta']", { opacity: 0, y: 12, duration: 0.55 }, 0.95);
      timeline.from("[data-hero='tabs']", { opacity: 0, y: 10, duration: 0.55 }, 1.15);

      const revealOnFocus = () => { timeline.progress(1); };
      landing.addEventListener("focusin", revealOnFocus, { once: true });
      return () => landing.removeEventListener("focusin", revealOnFocus);
    });

    return () => conditions.revert();
  }, { scope: root });
}
