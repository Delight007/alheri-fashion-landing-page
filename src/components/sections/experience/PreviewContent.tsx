import { Fragment } from "react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { experience } from "./experience.data";
import styles from "./experience.module.css";

export function PreviewContent() {
  return (
    <div data-preview-panel className={`bg-black p-[clamp(1.25rem,2.08vw,2.5rem)] text-white ${styles.mask}`}>
      <AnimatedText as="h3" text={experience.preview.heading} reveal="lines" trigger="manual"
        className="font-display text-[clamp(2rem,2.92vw,3.5rem)] leading-[1.05] font-bold" />
      <p className="mt-[clamp(0.75rem,1.04vw,1.25rem)] flex flex-wrap items-center gap-x-[clamp(0.65rem,1.15vw,1.375rem)] font-display text-sm font-bold tracking-[0.06em] sm:text-base">
        {experience.preview.categories.map((category, index) => (
          <Fragment key={category}>
            {index > 0 && <span aria-hidden="true" data-preview-category>/</span>}
            <span data-preview-category>{category}</span>
          </Fragment>
        ))}
      </p>
    </div>
  );
}
