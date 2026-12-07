"use client";

import { useRef } from "react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Container } from "@/components/ui/Container";
import { ExperienceGuide } from "./ExperienceGuide";
import { ExperiencePreview } from "./ExperiencePreview";
import { experience } from "./experience.data";
import { useExperienceAnimation } from "./useExperienceAnimation";

export function WebsiteExperience() {
  const section = useRef<HTMLElement>(null);
  useExperienceAnimation(section);

  return (
    <section ref={section} id="the-experience" aria-label="Website experience guide"
      className="bg-white py-[clamp(4rem,6.67vw,8rem)] text-black">
      <Container>
        <div data-experience-eyebrow>
          <AnimatedText as="p" text={experience.eyebrow} reveal="lines" trigger="manual"
            className="font-display text-base leading-none font-bold tracking-[0.06em] text-burgundy" />
        </div>
        <div className="mt-[clamp(1.5rem,2.92vw,3.5rem)] grid gap-x-[clamp(2rem,5.42vw,6.5rem)] gap-y-10 lg:grid-cols-[0.95fr_1.06fr]">
          <ExperiencePreview />
          <ExperienceGuide />
        </div>
      </Container>
    </section>
  );
}
