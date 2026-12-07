"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

export function useNewsletterAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    const intro = root?.querySelector("[data-newsletter-heading]");
    const form = root?.querySelector("[data-newsletter-form]");
    if (!intro || !form) return;
    const [heading, description] = intro.querySelectorAll<HTMLElement>("[data-text-reveal]");
    const consent = form.querySelector("[data-newsletter-consent]");
    if (!heading || !description || !consent) return;

    const conditions = gsap.matchMedia();
    conditions.add({
      desktop: "(min-width: 48rem)",
      stacked: "(width < 48rem)",
      reduce: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      if (conditions?.reduce) return;
      const entrance = { start: "clamp(top 85%)", once: true, refreshPriority: -1 };
      const text = gsap.timeline({ scrollTrigger: { ...entrance, trigger: intro } });
      addTextReveal(text, heading, 0, { duration: 0.9 });
      addTextReveal(text, description, 0.4, { duration: 0.7 });

      if (form.contains(document.activeElement)) return;
      const controls = gsap.timeline({ scrollTrigger: { ...entrance, trigger: form }, defaults: { ease: "power3.out" } });
      const delay = conditions?.desktop ? 0.55 : 0;
      controls
        .from(form.querySelectorAll("[data-newsletter-control]"), {
          y: 9, opacity: 0.65, duration: 0.75, stagger: 0.12, immediateRender: false,
        }, delay)
        .from(consent, { y: 7, opacity: 0, duration: 0.7, immediateRender: false }, delay + 0.26);

      const settleOnFocus = () => {
        controls.progress(1);
        controls.scrollTrigger?.kill(false);
      };
      form.addEventListener("focusin", settleOnFocus, { once: true });
      return () => form.removeEventListener("focusin", settleOnFocus);
    });

    return () => conditions.revert();
  }, { scope: section });
}
