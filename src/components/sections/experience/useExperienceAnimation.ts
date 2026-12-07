"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { addTextReveal } from "@/components/ui/AnimatedText";

function viewportTimeline(trigger: HTMLElement) {
  return gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger, start: "clamp(top 85%)", once: true, refreshPriority: -1 },
  });
}

function revealPreview(preview: HTMLElement) {
  const header = preview.querySelector("[data-preview-header]");
  const image = preview.querySelector("[data-preview-image]");
  const panel = preview.querySelector<HTMLElement>("[data-preview-panel]");
  const headline = panel?.querySelector<HTMLElement>("[data-text-reveal]");
  const categories = panel?.querySelectorAll("[data-preview-category]");
  if (!header || !image || !panel || !headline || !categories?.length) return;

  const timeline = viewportTimeline(preview);
  timeline.from(header, { opacity: 0, y: 12, duration: 0.55 }, 0);
  timeline.from(image, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2 }, 0.14);
  timeline.from(panel, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.65 }, 0.61);
  addTextReveal(timeline, headline, 0.77, { duration: 0.85, stagger: 0.13 });
  timeline.from(categories, { opacity: 0, y: 8, duration: 0.45, stagger: 0.045 }, 1.03);
}

function revealStep(step: HTMLElement, delay: number) {
  const divider = step.querySelector("[data-step-divider]");
  const [number, heading, description] = step.querySelectorAll<HTMLElement>("[data-text-reveal]");
  if (!divider || !number || !heading || !description) return;

  const timeline = viewportTimeline(step);
  timeline.from(divider, { scaleX: 0, duration: 0.8 }, delay);
  addTextReveal(timeline, number, delay + 0.10, { duration: 0.55 });
  addTextReveal(timeline, heading, delay + 0.19, { duration: 0.7 });
  addTextReveal(timeline, description, delay + 0.34, { duration: 0.7 });
}

export function useExperienceAnimation(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    if (!root) return;

    const eyebrow = root.querySelector<HTMLElement>("[data-experience-eyebrow] [data-text-reveal]");
    const preview = root.querySelector<HTMLElement>("[data-experience-preview]");
    const guide = root.querySelector<HTMLElement>("[data-experience-heading]");
    const [heading, intro] = guide?.querySelectorAll<HTMLElement>("[data-text-reveal]") ?? [];
    if (!eyebrow || !preview || !guide || !heading || !intro) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      addTextReveal(viewportTimeline(eyebrow), eyebrow, 0, { duration: 0.55 });
      revealPreview(preview);
      const guideTimeline = viewportTimeline(guide);
      addTextReveal(guideTimeline, heading, 0, { duration: 0.9, stagger: 0.13 });
      addTextReveal(guideTimeline, intro, 0.28, { duration: 0.7 });
      gsap.utils.toArray<HTMLElement>("[data-experience-step]", root).forEach((step, index) => {
        revealStep(step, index * 0.15);
      });
    });

    return () => motion.revert();
  }, { scope: section });
}
