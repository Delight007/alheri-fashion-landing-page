import { AnimatedText } from "@/components/ui/AnimatedText";
import { closingCTA } from "./cta.data";

export function CTAHeading() {
  return (
    <div className="min-w-0 space-y-5 md:space-y-6">
      <AnimatedText
        as="p"
        text={closingCTA.eyebrow}
        reveal="lines"
        trigger="manual"
        className="font-display text-base leading-none font-bold tracking-[0.08em]"
      />
      <AnimatedText
        as="h2"
        text={closingCTA.heading}
        reveal="lines"
        trigger="manual"
        className="font-display text-[clamp(2.25rem,8.8vw,6rem)] leading-[1.02] font-bold md:text-[clamp(2.5rem,5vw,6rem)]"
      />
    </div>
  );
}
