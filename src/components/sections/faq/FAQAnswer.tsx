import styles from "./faq.module.css";

import { newsletterDestination } from "@/config/newsletter";

interface FAQAnswerProps {
  id: string;
  answer: string;
  open: boolean;
  initial: boolean;
  newsletterLink?: string;
}

export function FAQAnswer({ id, answer, open, initial, newsletterLink }: FAQAnswerProps) {
  const linkIndex = newsletterLink ? answer.indexOf(newsletterLink) : -1;

  return (
    <div id={id} className={styles.answer} data-faq-panel data-open={open} inert={!open} aria-hidden={!open}>
      <div data-faq-answer-content>
        <p
          data-faq-initial-answer={initial || undefined}
          className="max-w-[68ch] pb-6 pr-8 text-[clamp(1rem,.94vw,1.125rem)] leading-[1.7] text-neutral-700"
        >
          {newsletterLink && linkIndex >= 0 ? (
            <>
              {answer.slice(0, linkIndex)}
              <a href={newsletterDestination.href} className="text-burgundy underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy">
                {newsletterLink}
              </a>
              {answer.slice(linkIndex + newsletterLink.length)}
            </>
          ) : answer}
        </p>
      </div>
    </div>
  );
}
