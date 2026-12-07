"use client";

import { useRef, type RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, useGSAP } from "@/animation/gsap";

export function useAccordionAnimation(
  item: RefObject<HTMLLIElement | null>,
  open: boolean,
  refreshOnComplete: boolean,
) {
  const previous = useRef(open);
  const transition = useRef<gsap.core.Timeline | null>(null);
  const refresh = useRef(refreshOnComplete);

  useGSAP(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finishForReducedMotion = () => {
      if (motion.matches) transition.current?.progress(1);
    };

    motion.addEventListener("change", finishForReducedMotion);
    return () => motion.removeEventListener("change", finishForReducedMotion);
  }, { scope: item });

  useGSAP(() => {
    refresh.current = refreshOnComplete;
    const wasOpen = previous.current;
    previous.current = open;
    const root = item.current;
    if (!root || wasOpen === open) return;

    const panel = root.querySelector<HTMLElement>("[data-faq-panel]")!;
    const content = root.querySelector<HTMLElement>("[data-faq-answer-content]")!;
    const question = root.querySelector<HTMLElement>("[data-faq-question]")!;
    const stroke = root.querySelector<HTMLElement>("[data-faq-icon-stroke]")!;
    transition.current?.kill();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(panel, { clearProps: "height" });
      gsap.set(content, { clearProps: "opacity,transform" });
      gsap.set(question, { clearProps: "color" });
      gsap.set(stroke, { clearProps: "transform" });
      if (refresh.current) ScrollTrigger.refresh(true);
      return;
    }

    const colors = getComputedStyle(root);
    const activeColor = colors.getPropertyValue("--color-burgundy").trim();
    const inactiveColor = colors.getPropertyValue("--color-black").trim();
    const height = panel.style.height ? panel.getBoundingClientRect().height : wasOpen ? content.offsetHeight : 0;
    const opacity = content.style.opacity || (wasOpen ? 1 : 0);
    const offset = content.style.transform ? gsap.getProperty(content, "y") : wasOpen ? 0 : 7;
    const scale = stroke.style.transform ? gsap.getProperty(stroke, "scaleY") : wasOpen ? 0 : 1;
    const duration = open ? 0.45 : 0.35;

    transition.current = gsap.timeline({
      onComplete: () => {
        transition.current = null;
        if (refresh.current) ScrollTrigger.refresh(true);
      },
    })
      .fromTo(panel, { height }, {
        height: open ? content.offsetHeight : 0,
        duration,
        ease: "power2.inOut",
        clearProps: "height",
      }, 0)
      .fromTo(content, { opacity, y: offset }, {
        opacity: open ? 1 : 0,
        y: open ? 0 : 7,
        duration: open ? 0.4 : duration,
        ease: "power3.out",
        clearProps: "opacity,transform",
      }, open ? 0.05 : 0)
      .fromTo(question, { color: question.style.color || (wasOpen ? activeColor : inactiveColor) }, {
        color: open ? activeColor : inactiveColor,
        duration: 0.25,
        clearProps: "color",
      }, 0)
      .fromTo(stroke, { scaleY: scale }, {
        scaleY: open ? 0 : 1,
        duration: 0.25,
        clearProps: "transform",
      }, 0);
  }, { scope: item, dependencies: [open, refreshOnComplete] });
}
