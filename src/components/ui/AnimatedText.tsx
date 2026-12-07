"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animation/gsap";

type Reveal = "lines" | "words" | "fade";

interface AnimatedTextProps {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  text: string | readonly string[];
  reveal?: Reveal;
  trigger?: "viewport" | "manual";
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  className?: string;
}

export function AnimatedText({
  as: Tag = "span",
  text,
  reveal = "fade",
  trigger = "viewport",
  duration = 0.9,
  delay = 0,
  stagger = 0.15,
  ease = "power3.out",
  className,
}: AnimatedTextProps) {
  const root = useRef<HTMLElement>(null);
  const lines = typeof text === "string" ? [text] : text;

  useGSAP(() => {
    const element = root.current;
    if (!element || trigger !== "viewport") return;

    const conditions = gsap.matchMedia();
    conditions.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: element, start: "top 85%", once: true },
      });
      addTextReveal(timeline, element, delay, { duration, stagger, ease });
    });

    return () => conditions.revert();
  }, { scope: root, dependencies: [trigger, reveal, text, duration, delay, stagger, ease], revertOnUpdate: true });

  return (
    <Tag
      ref={(element) => { root.current = element; }}
      className={className}
      data-text-reveal={reveal}
    >
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span className={reveal === "lines" ? "block overflow-hidden" : "block"} key={lineIndex}>
            {reveal === "words" ? line.split(/(\s+)/).map((word, index) => (
              /^\s+$/.test(word) ? word : (
                <span className="inline-block overflow-hidden align-bottom" key={index}>
                  <span className="inline-block" data-reveal-unit>{word}</span>
                </span>
              )
            )) : (
              <span className="block" data-reveal-unit>{line}</span>
            )}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export function addTextReveal(
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  position: number,
  { duration = 0.9, stagger = 0.15, ease = "power3.out", maskedOffset = 110, maskedFade = false } = {},
) {
  const fade = element.dataset.textReveal === "fade";
  const units = fade ? element : element.querySelectorAll("[data-reveal-unit]");

  timeline.from(units, {
    ...(fade ? { y: 14 } : { yPercent: maskedOffset }),
    ...(fade || maskedFade ? { opacity: 0 } : {}),
    duration,
    stagger,
    ease,
  }, position);
}
