"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

export function useCampaignAnimation(stage: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = stage.current;
    const frame = root?.querySelector("[data-campaign-frame]");
    const media = root?.querySelector("[data-campaign-media]");
    const [eyebrow, heading, description] = root?.querySelectorAll<HTMLElement>("[data-text-reveal]") ?? [];
    if (!root || !frame || !media || !eyebrow || !heading || !description) return;

    const motion = gsap.matchMedia();
    motion.add({
      enabled: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1024px)",
      tablet: "(min-width: 640px)",
    }, ({ conditions }) => {
      if (!conditions?.enabled) return;

      root.setAttribute("data-campaign-motion", "");
      const distance = conditions.desktop ? 1.3 : conditions.tablet ? 1 : 0.72;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => "+=" + Math.round(root.clientHeight * distance),
          pin: true,
          pinSpacing: true,
          scrub: conditions.desktop ? 1.1 : 0.65,
          invalidateOnRefresh: true,
        },
      });

      timeline.fromTo(frame,
        { "--campaign-progress": 0 },
        { "--campaign-progress": 1, duration: 0.7, ease: "none" }, 0);
      timeline.fromTo(media, { scale: 1.8 }, { scale: 1, duration: 0.7, ease: "none" }, 0);
      addTextReveal(timeline, eyebrow, 0.65, { duration: 0.15 });
      addTextReveal(timeline, heading, 0.72, { duration: 0.12, stagger: 0.06, maskedOffset: 100, maskedFade: true });
      addTextReveal(timeline, description, 0.82, { duration: 0.18 });

      return () => root.removeAttribute("data-campaign-motion");
    });

    return () => motion.revert();
  }, { scope: stage });
}
