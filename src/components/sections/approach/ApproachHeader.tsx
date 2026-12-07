import { AnimatedText } from "@/components/ui/AnimatedText";
import { approach } from "./approach.data";

export function ApproachHeader() {
  return (
    <div>
      <AnimatedText as="p" text={approach.eyebrow} reveal="lines" trigger="manual"
        className="font-display text-base leading-none font-semibold tracking-[0.06em]" />
      <AnimatedText as="h2" text={approach.heading} reveal="lines" trigger="manual"
        className="mt-[clamp(1.5rem,3.125vw,3.75rem)] font-display text-[clamp(2.5rem,4.58vw,5.5rem)] leading-[1.04] font-bold" />
    </div>
  );
}
