"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { ApproachHeader } from "./ApproachHeader";
import { ApproachStatement } from "./ApproachStatement";
import { ApproachValues } from "./ApproachValues";
import { useApproachAnimation } from "./useApproachAnimation";

export function BrandApproach() {
  const section = useRef<HTMLElement>(null);
  useApproachAnimation(section);

  return (
    <section ref={section} aria-label="Brand approach" id="brand-approach"
      className="bg-burgundy py-[clamp(4rem,6.67vw,8rem)] text-white">
      <Container>
        <header data-approach-header className="grid gap-x-8 gap-y-6 lg:grid-cols-[1.625fr_1fr]">
          <ApproachHeader />
          <ApproachStatement />
        </header>
        <ApproachValues />
      </Container>
    </section>
  );
}
