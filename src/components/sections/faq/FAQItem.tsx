import { useId, useRef } from "react";
import { FAQAnswer } from "./FAQAnswer";
import { FAQQuestion } from "./FAQQuestion";
import type { FAQEntry } from "./faq.data";
import { useAccordionAnimation } from "./useAccordionAnimation";

interface FAQItemProps {
  entry: FAQEntry;
  first: boolean;
  open: boolean;
  refreshOnComplete: boolean;
  onToggle: () => void;
}

export function FAQItem({ entry, first, open, refreshOnComplete, onToggle }: FAQItemProps) {
  const item = useRef<HTMLLIElement>(null);
  const answerId = `${useId()}-answer`;
  useAccordionAnimation(item, open, refreshOnComplete);

  return (
    <li ref={item} data-faq-item className="relative">
      {first && <span data-faq-divider aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-black/20" />}
      <FAQQuestion answerId={answerId} question={entry.question} open={open} onToggle={onToggle} />
      <FAQAnswer id={answerId} answer={entry.answer} open={open} initial={first} newsletterLink={entry.newsletterLink} />
      <span data-faq-divider aria-hidden="true" className="block h-px origin-left bg-black/20" />
    </li>
  );
}
