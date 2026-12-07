import { AnimatedText } from "@/components/ui/AnimatedText";
import { approach } from "./approach.data";

export function ApproachStatement() {
  return (
    <AnimatedText as="p" text={approach.statement} trigger="manual"
      className="max-w-[58ch] self-center font-body text-[clamp(1.0625rem,1.2vw,1.4375rem)] leading-[1.44] lg:mt-[clamp(2.5rem,3.96vw,4.75rem)]" />
  );
}
