"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { CTAContent } from "./CTAContent";
import { CTAHeading } from "./CTAHeading";
import { closingCTA } from "./cta.data";
import { useCTAAnimation } from "./useCTAAnimation";

export function ClosingCTA() {
  const section = useRef<HTMLElement>(null);
  useCTAAnimation(section);

  return (
    <section
      ref={section}
      id="closing-cta"
      aria-label={closingCTA.heading.join(" ")}
      className="bg-burgundy py-[clamp(4rem,6.77vw,8.125rem)] text-white"
    >
      <Container className="grid items-center gap-x-[clamp(2rem,4.17vw,5rem)] gap-y-8 md:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]">
        <CTAHeading />
        <CTAContent />
      </Container>
    </section>
  );
}
