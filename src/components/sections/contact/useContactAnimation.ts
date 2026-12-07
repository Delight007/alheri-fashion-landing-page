"use client";

import type { RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

export function useContactAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    if (!root) return;
    const preferences = gsap.matchMedia();

    preferences.add("(prefers-reduced-motion: no-preference)", () => {
      const cleanups: (() => void)[] = [];
      const elements = root.querySelectorAll("[data-contact-intro], [data-contact-option], [data-contact-form]");
      elements.forEach((element) => {
        if (element.contains(document.activeElement)) return;
        const timeline = gsap.timeline({ paused: true });
        const delay = element.matches("[data-contact-option='whatsapp']") ? 0.12 : 0;
        element.querySelectorAll<HTMLElement>("[data-text-reveal]").forEach((text, index) => {
          addTextReveal(timeline, text, delay + index * 0.12, { duration: 0.7 });
        });
        const action = element.querySelector("[data-contact-action]");
        if (action) timeline.from(action, { y: 8, opacity: 0, duration: 0.55, ease: "power3.out" }, delay + 0.24);

        const entrance = element.getBoundingClientRect();
        let trigger: ScrollTrigger | undefined;
        if (entrance.bottom <= 0) timeline.progress(1);
        else if (entrance.top <= window.innerHeight * 0.85) timeline.play();
        else trigger = ScrollTrigger.create({
          trigger: element,
          start: "top 85%",
          once: true,
          onEnter: () => { timeline.play(); },
        });

        const settle = () => {
          timeline.progress(1).pause();
          trigger?.kill();
        };
        element.addEventListener("focusin", settle, { once: true });
        cleanups.push(() => element.removeEventListener("focusin", settle));
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    });
    return () => preferences.revert();
  }, { scope: section });
}
