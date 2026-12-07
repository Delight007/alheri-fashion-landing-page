import { AnimatedText } from "@/components/ui/AnimatedText";
import { experience } from "./experience.data";

export function ExperienceHeading() {
  return (
    <div data-experience-heading>
      <AnimatedText as="h2" text={experience.heading} reveal="lines" trigger="manual"
        className="font-display text-[clamp(2.5rem,3.75vw,4.5rem)] leading-[1.05] font-bold" />
      <AnimatedText as="p" text={experience.description} trigger="manual"
        className="mt-[clamp(1rem,1.875vw,2.25rem)] font-body text-[clamp(1rem,1.05vw,1.25rem)] leading-normal text-black/60" />
    </div>
  );
}
