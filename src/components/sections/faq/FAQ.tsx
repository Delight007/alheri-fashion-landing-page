"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { FAQAccordion } from "./FAQAccordion";
import { FAQContact, FAQHeader } from "./FAQHeader";
import { useFAQAnimation } from "./useFAQAnimation";

export function FAQ() {
  const section = useRef<HTMLElement>(null);
  useFAQAnimation(section);

  return (
    <section
      ref={section}
      id="faq"
      aria-label="Frequently asked questions"
      className="scroll-mt-6 bg-[#f5f5f5] py-[clamp(4rem,6.25vw,7.5rem)] text-black"
    >
      <Container className="grid content-start items-start gap-x-[clamp(2rem,5.42vw,6.5rem)] gap-y-8 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr]">
        <FAQHeader />
        <FAQAccordion />
        <FAQContact />
      </Container>
    </section>
  );
}
