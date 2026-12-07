"use client";

import { useRef, type RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

const reducedMotion = "(prefers-reduced-motion: reduce)";

export function useModalAnimation(
  dialog: RefObject<HTMLDialogElement | null>,
  closing: boolean,
  finishDismissal: () => void,
) {
  const activeTimeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    const root = dialog.current;
    if (!root) return;

    const preference = window.matchMedia(reducedMotion);
    const finishOnReducedMotion = () => {
      if (preference.matches) activeTimeline.current?.progress(1);
    };
    preference.addEventListener("change", finishOnReducedMotion);

    if (!preference.matches) {
      const [eyebrow, headline, ...descriptions] = root.querySelectorAll<HTMLElement>("[data-text-reveal]");
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      activeTimeline.current = timeline;
      timeline
        .from("[data-modal-backdrop]", { opacity: 0, backdropFilter: "blur(0px)", duration: 0.42 }, 0)
        .from("[data-modal-panel]", { opacity: 0, y: 36, duration: 0.48 }, 0.05)
        .fromTo("[data-modal-image]", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.62 }, 0.13)
        .from("[data-modal-wordmark]", { opacity: 0, y: 9, duration: 0.38 }, 0.22);

      if (eyebrow && headline) {
        addTextReveal(timeline, eyebrow, 0.3, { duration: 0.37 });
        addTextReveal(timeline, headline, 0.37, { duration: 0.54, stagger: 0.09 });
      }
      descriptions.forEach((description, index) => {
        addTextReveal(timeline, description, 0.51 + index * 0.06, { duration: 0.45 });
      });
      timeline.from("[data-modal-action]", { opacity: 0, y: 9, duration: 0.42, stagger: 0.09 }, 0.65);
    }

    return () => preference.removeEventListener("change", finishOnReducedMotion);
  }, { scope: dialog });

  useGSAP(() => {
    if (!closing) return;
    activeTimeline.current?.kill();
    if (window.matchMedia(reducedMotion).matches) {
      finishDismissal();
      return;
    }

    activeTimeline.current = gsap.timeline({ onComplete: finishDismissal })
      .to("[data-modal-content]", { opacity: 0, duration: 0.2, ease: "power3.out" }, 0)
      .to("[data-modal-panel]", { opacity: 0, y: "+=20", duration: 0.35, ease: "power3.inOut" }, 0)
      .to("[data-modal-backdrop]", { opacity: 0, backdropFilter: "blur(0px)", duration: 0.4, ease: "power3.inOut" }, 0);
  }, { scope: dialog, dependencies: [closing, finishDismissal] });
}
