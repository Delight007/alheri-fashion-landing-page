"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { newsletterDestination } from "@/config/newsletter";
import { NewsletterForm } from "./NewsletterForm";
import { NewsletterHeading } from "./NewsletterHeading";
import { useNewsletterAnimation } from "./useNewsletterAnimation";

export function Newsletter() {
  const section = useRef<HTMLElement>(null);
  useNewsletterAnimation(section);

  return (
    <section ref={section} id={newsletterDestination.sectionId} aria-label="Newsletter"
      className="scroll-mt-[var(--site-header-offset,1.5rem)] bg-black pt-[clamp(4.5rem,11.1vw,13.25rem)] pb-[clamp(4rem,6.8vw,8rem)] text-white">
      <Container className="grid items-start gap-x-[clamp(2.5rem,3.7vw,4.5rem)] gap-y-8 md:grid-cols-[35%_minmax(0,1fr)]">
        <NewsletterHeading />
        <NewsletterForm />
      </Container>
    </section>
  );
}
