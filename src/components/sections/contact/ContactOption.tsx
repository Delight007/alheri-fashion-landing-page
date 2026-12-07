import { AnimatedText } from "@/components/ui/AnimatedText";
import { Button } from "@/components/ui/Button";
import { contactMethods } from "./contact.data";
import { ContactMethodIcon } from "./ContactMethodIcon";
import type { ContactMethod } from "./contact.types";
import { getContactUrl } from "./contact.utils";

export function ContactOption({ method }: { method: ContactMethod }) {
  const copy = contactMethods[method];
  const href = getContactUrl(method);
  const statusId = `direct-${method}-status`;

  return (
    <article data-contact-option={method} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-t border-neutral-300 py-6 lg:gap-5">
      {method === "whatsapp" && href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Message Alheri Fashion on WhatsApp"
          className="mt-1 inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy">
          <ContactMethodIcon method={method} className="size-7 text-burgundy lg:size-8" />
        </a>
      ) : (
        <ContactMethodIcon method={method} className="mt-1 size-7 text-burgundy lg:size-8" />
      )}
      <div className="space-y-3">
        <AnimatedText as="h2" text={copy.heading} reveal="lines" trigger="manual"
          className="font-display text-[clamp(1.75rem,2.4vw,2.5rem)] leading-none font-bold" />
        <AnimatedText as="p" text={copy.description} trigger="manual"
          className="max-w-[34ch] leading-relaxed text-neutral-700" />
        <div data-contact-action className="space-y-2">
          <Button variant="burgundy" href={href} describedBy={!href ? statusId : undefined} showArrow>{copy.directAction}</Button>
          {!href && <p id={statusId} className="text-sm leading-relaxed text-neutral-700">{copy.unavailable}</p>}
        </div>
      </div>
    </article>
  );
}
