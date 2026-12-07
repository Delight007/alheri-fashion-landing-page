import { newsletterCopy } from "./newsletter.data";

export function NewsletterConsent({ id }: { id: string }) {
  return (
    <p id={id} data-newsletter-consent className="max-w-[69ch] text-xs leading-relaxed text-neutral-200">
      {newsletterCopy.consent}
    </p>
  );
}
