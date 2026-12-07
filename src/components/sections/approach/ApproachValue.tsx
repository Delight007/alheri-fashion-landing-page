import { AnimatedText } from "@/components/ui/AnimatedText";
import styles from "./approach.module.css";

interface ApproachValueProps {
  heading: string;
  description: string;
}

export function ApproachValue({ heading, description }: ApproachValueProps) {
  return (
    <li data-approach-value className="min-w-0">
      <div aria-hidden="true" data-approach-divider className={`h-px bg-white/40 ${styles.divider}`} />
      <AnimatedText as="h3" text={heading} reveal="lines" trigger="manual"
        className="mt-[clamp(1rem,1.67vw,2rem)] font-display text-[clamp(1.625rem,1.77vw,2.125rem)] leading-tight font-bold" />
      <AnimatedText as="p" text={description} trigger="manual"
        className="mt-[clamp(0.625rem,0.83vw,1rem)] max-w-[39ch] font-body text-[clamp(1rem,0.99vw,1.1875rem)] leading-[1.45]" />
    </li>
  );
}
