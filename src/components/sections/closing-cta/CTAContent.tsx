import { AnimatedText } from "@/components/ui/AnimatedText";
import { CTAActions } from "./CTAActions";
import { closingCTA } from "./cta.data";

export function CTAContent() {
  return (
    <div className="min-w-0 space-y-[clamp(1.5rem,2vw,2.5rem)]">
      <AnimatedText
        as="p"
        text={closingCTA.description}
        trigger="manual"
        className="max-w-[40ch] text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.65]"
      />
      <CTAActions />
    </div>
  );
}
