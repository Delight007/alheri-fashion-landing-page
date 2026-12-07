import { AnimatedText } from "@/components/ui/AnimatedText";
import styles from "./experience.module.css";

export function ExperienceStep({ number, heading, description }: { number: string; heading: string; description: string }) {
  return (
    <li data-experience-step>
      <div aria-hidden="true" data-step-divider className={`h-px bg-neutral-alheri ${styles.divider}`} />
      <div className="grid grid-cols-[clamp(1.75rem,3.55vw,4.25rem)_minmax(0,1fr)] py-[clamp(1rem,1.67vw,2rem)]">
        <div aria-hidden="true">
          <AnimatedText as="span" text={number} trigger="manual"
            className="block font-display text-[clamp(1.25rem,1.46vw,1.75rem)] leading-none font-bold text-burgundy" />
        </div>
        <div>
          <AnimatedText as="h3" text={heading} reveal="lines" trigger="manual"
            className="font-display text-[clamp(1.375rem,1.46vw,1.75rem)] leading-none font-bold tracking-[0.025em]" />
          <AnimatedText as="p" text={description} trigger="manual" className="mt-2 font-body text-base leading-normal text-black/60" />
        </div>
      </div>
    </li>
  );
}
