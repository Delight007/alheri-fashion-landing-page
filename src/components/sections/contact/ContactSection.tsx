"use client";

import { useRef } from "react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Container } from "@/components/ui/Container";
import { contactCopy } from "./contact.data";
import { ContactForm } from "./ContactForm";
import { DirectContactOptions } from "./DirectContactOptions";
import { useContactAnimation } from "./useContactAnimation";

export function ContactSection() {
  const section = useRef<HTMLElement>(null);
  useContactAnimation(section);

  return (
    <section ref={section} className="bg-white py-[clamp(3.5rem,7vw,8rem)] text-black">
      <Container className="grid items-start gap-x-[clamp(2rem,6vw,7rem)] gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="min-w-0 space-y-[clamp(1.75rem,4vw,3.5rem)]">
          <div data-contact-intro className="space-y-4">
            <AnimatedText as="h1" text={contactCopy.heading} reveal="lines" trigger="manual"
              className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[.96] font-bold lg:text-[clamp(4rem,6.5vw,8rem)]" />
            <AnimatedText as="p" text={contactCopy.intro} trigger="manual"
              className="max-w-[38ch] text-[clamp(1rem,1.3vw,1.25rem)] leading-relaxed text-neutral-700" />
          </div>
          <DirectContactOptions />
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
