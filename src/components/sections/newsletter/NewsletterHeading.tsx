import { AnimatedText } from "@/components/ui/AnimatedText";
import { newsletterCopy } from "./newsletter.data";

export function NewsletterHeading() {
  return (
    <div data-newsletter-heading className="min-w-0 space-y-3 xl:pl-[clamp(2rem,3.33vw,4rem)]">
      <AnimatedText
        as="h2" text={newsletterCopy.heading} reveal="lines" trigger="manual"
        className="font-display text-[clamp(2.25rem,8.9vw,4rem)] leading-[1.1] font-bold tracking-[0.035em] md:text-[clamp(2.125rem,3.35vw,4rem)]"
      />
      <AnimatedText as="p" text={newsletterCopy.description} trigger="manual"
        className="max-w-[54ch] text-sm leading-relaxed text-neutral-200" />
    </div>
  );
}
