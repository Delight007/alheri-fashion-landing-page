"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

const scrollEntrance = (trigger: Element) => ({
  trigger,
  start: "clamp(top 85%)",
  once: true,
  refreshPriority: -1,
});

export function useFAQAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    const header = root?.querySelector("[data-faq-header]");
    const contact = root?.querySelector("[data-faq-contact]");
    if (!root || !header || !contact) return;

    const [eyebrow, heading, description] = header.querySelectorAll<HTMLElement>("[data-text-reveal]");
    const prompt = contact.querySelector<HTMLElement>("[data-text-reveal]");
    const cta = contact.querySelector("[data-faq-cta]");
    if (!eyebrow || !heading || !description || !prompt || !cta) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const headerTimeline = gsap.timeline({ scrollTrigger: scrollEntrance(header) });
      addTextReveal(headerTimeline, eyebrow, 0, { duration: 0.5 });
      addTextReveal(headerTimeline, heading, 0.14, { duration: 0.9, stagger: 0.15 });
      addTextReveal(headerTimeline, description, 0.52, { duration: 0.65 });

      root.querySelectorAll("[data-faq-item]").forEach((item) => {
        const question = item.querySelector<HTMLElement>("[data-text-reveal]");
        const icon = item.querySelector("[data-faq-icon]");
        if (!question || !icon) return;

        const timeline = gsap.timeline({ scrollTrigger: scrollEntrance(item) });
        timeline.from(item.querySelectorAll("[data-faq-divider]"), {
          scaleX: 0, duration: 0.8, ease: "power3.out",
        }, 0);
        addTextReveal(timeline, question, 0.12, { duration: 0.7 });
        timeline.from(icon, { opacity: 0, y: 6, duration: 0.45, ease: "power3.out" }, 0.24);

        const answer = item.querySelector("[data-faq-initial-answer]");
        if (answer) {
          timeline.from(answer, { opacity: 0, y: 8, duration: 0.4, ease: "power3.out" }, 0.36);
        }
      });
    });

    motion.add({
      desktop: "(min-width: 64rem)",
      stacked: "(width < 64rem)",
      reduced: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      if (conditions?.reduced) return;
      const desktop = conditions?.desktop;
      const trigger = desktop ? header : contact;
      const start = desktop ? 0.68 : 0;
      const timeline = gsap.timeline({ scrollTrigger: scrollEntrance(trigger) });
      addTextReveal(timeline, prompt, start, { duration: 0.6 });
      timeline.from(cta, { opacity: 0, y: 12, duration: 0.6, ease: "power3.out" }, start + 0.14);
    });

    return () => motion.revert();
  }, { scope: section });
}
