"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

function viewportTimeline(trigger: HTMLElement) {
  return gsap.timeline({
    scrollTrigger: { trigger, start: "clamp(top 85%)", once: true, refreshPriority: -1 },
  });
}

export function useStoryAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    if (!root) return;

    const imageFrame = root.querySelector<HTMLElement>("[data-story-image]");
    const mask = imageFrame?.querySelector("[data-story-mask]");
    const image = mask?.querySelector("img");
    const content = root.querySelector<HTMLElement>("[data-story-content]");
    const [eyebrow, heading, statement, first, second] =
      content?.querySelectorAll<HTMLElement>("[data-text-reveal]") ?? [];
    const cta = content?.querySelector("[data-story-cta]");
    if (!imageFrame || !mask || !image || !content || !eyebrow || !heading || !statement || !first || !second || !cta) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const imageTimeline = viewportTimeline(imageFrame);
      imageTimeline.fromTo(mask,
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.35, ease: "power4.out" }, 0);
      imageTimeline.from(image, { scale: 1.12, duration: 1.7, ease: "power4.out" }, 0);

      const textTimeline = viewportTimeline(content);
      addTextReveal(textTimeline, eyebrow, 0, { duration: 0.5 });
      addTextReveal(textTimeline, heading, 0.14, { duration: 0.9, stagger: 0.15 });
      addTextReveal(textTimeline, statement, 0.45, { duration: 0.8 });
      addTextReveal(textTimeline, first, 0.6, { duration: 0.8 });
      addTextReveal(textTimeline, second, 0.75, { duration: 0.8 });
      textTimeline.from(cta, { opacity: 0, y: 12, duration: 0.7, ease: "power3.out" }, 0.9);
    });

    return () => motion.revert();
  }, { scope: section });
}
