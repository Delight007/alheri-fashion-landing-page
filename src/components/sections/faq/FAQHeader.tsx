import { AnimatedText } from "@/components/ui/AnimatedText";
import { Button } from "@/components/ui/Button";
import { faq } from "./faq.data";

export function FAQHeader() {
  return (
    <div data-faq-header className="min-w-0 space-y-[clamp(1.25rem,1.67vw,2rem)]">
      <AnimatedText as="p" text={faq.eyebrow} reveal="lines" trigger="manual"
        className="font-display text-base leading-none font-bold tracking-[0.06em] text-burgundy" />
      <AnimatedText as="h2" text={faq.heading} reveal="lines" trigger="manual"
        className="font-display text-[clamp(2.15rem,8.2vw,4.875rem)] leading-[1.02] font-bold lg:text-[clamp(2.15rem,4.06vw,4.875rem)]" />
      <AnimatedText as="p" text={faq.description} trigger="manual"
        className="max-w-[36ch] text-[clamp(1rem,1.04vw,1.25rem)] leading-relaxed text-neutral-700" />
    </div>
  );
}

export function FAQContact() {
  return (
    <div data-faq-contact className="space-y-3 lg:col-start-1 lg:row-start-2">
      <AnimatedText as="p" text={faq.contactPrompt} trigger="manual" className="text-base" />
      <div data-faq-cta className="[&>*]:min-h-12">
        <Button href={faq.contact.href} variant="burgundy" showArrow>{faq.contact.label}</Button>
      </div>
    </div>
  );
}
