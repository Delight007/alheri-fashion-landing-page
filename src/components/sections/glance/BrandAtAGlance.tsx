"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { GlanceItem } from "./GlanceItem";
import { glanceHighlights } from "./glance.data";
import { useGlanceAnimation } from "./useGlanceAnimation";

export function BrandAtAGlance() {
  const section = useRef<HTMLElement>(null);
  useGlanceAnimation(section);

  return (
    <section ref={section} aria-label="Brand at a glance" className="bg-white py-[clamp(2rem,3.02vw,3.625rem)]">
      <Container>
        <ul className="grid gap-x-[clamp(1rem,1.67vw,2rem)] gap-y-5 min-[360px]:grid-cols-2 lg:grid-cols-4">
          {glanceHighlights.map((item) => (
            <GlanceItem key={item.heading} {...item} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
