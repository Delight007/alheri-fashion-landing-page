"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

const entrance = { start: "clamp(top 85%)", once: true, refreshPriority: -1 };

export function useFooterAnimation(footer: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = footer.current;
    if (!root) return;

    const motion = gsap.matchMedia();
    motion.add({
      wide: "(min-width: 40rem)",
      stacked: "(width < 40rem)",
      reduce: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      if (conditions?.reduce) return;

      const logo = root.querySelector("[data-footer-logo]");
      const wordmark = logo?.querySelector("[data-footer-wordmark]");
      if (logo && wordmark) {
        gsap.from(wordmark, {
          yPercent: 90, opacity: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { ...entrance, trigger: logo },
        });
      }

      const focusCleanups: (() => void)[] = [];
      root.querySelectorAll("[data-footer-group]").forEach((group, index) => {
        const heading = group.querySelector<HTMLElement>("[data-text-reveal]");
        if (!heading || group.contains(document.activeElement)) return;
        const delay = (conditions?.wide ? index : index % 2) * 0.12;
        const timeline = gsap.timeline({ scrollTrigger: { ...entrance, trigger: group } });
        addTextReveal(timeline, heading, delay, { duration: 0.7 });
        timeline.from(group.querySelectorAll("[data-footer-item]"), {
          opacity: 0, y: 9, duration: 0.6, stagger: 0.08, ease: "power3.out", immediateRender: false,
        }, delay + 0.19);

        const settleOnFocus = () => {
          timeline.progress(1);
          timeline.scrollTrigger?.kill(false);
        };
        group.addEventListener("focusin", settleOnFocus, { once: true });
        focusCleanups.push(() => group.removeEventListener("focusin", settleOnFocus));
      });

      root.querySelectorAll("[data-footer-legal], [data-footer-copyright]").forEach((element) => {
        gsap.from(element, {
          opacity: 0, y: 6, duration: 0.65, ease: "power3.out", immediateRender: false,
          scrollTrigger: { ...entrance, trigger: element },
        });
      });

      return () => focusCleanups.forEach((cleanup) => cleanup());
    });

    return () => motion.revert();
  }, { scope: footer });
}
