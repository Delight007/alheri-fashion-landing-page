"use client";

import { AnimatedText } from "@/components/ui/AnimatedText";
import { contactCopy } from "./contact.data";
import { ContactEnquirySelect } from "./ContactEnquirySelect";
import { EmailContactField } from "./EmailContactField";
import { ContactField, contactControlClass } from "./ContactField";
import { ContactMessageField } from "./ContactMessageField";
import { ContactSubmitButton } from "./ContactSubmitButton";
import { useContactForm } from "./useContactForm";

export function ContactForm() {
  const { id, field, submit, status, pending } = useContactForm();
  const privacyId = `${id}-privacy`;
  const statusId = `${id}-status`;
  const headingId = `${id}-heading`;

  return (
    <form data-contact-form aria-labelledby={headingId} onSubmit={submit} noValidate
      className="min-w-0 space-y-5 bg-[#f5f5f5] p-[clamp(1.25rem,3.2vw,4rem)] sm:space-y-6">
      <div id={headingId}>
        <AnimatedText as="h2" text={contactCopy.formHeading} reveal="lines" trigger="manual"
          className="font-display text-[clamp(2rem,3.2vw,3.5rem)] leading-none font-bold" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {([
          ["firstName", "First name", "given-name"],
          ["lastName", "Last name", "family-name"],
        ] as const).map(([key, label, autoComplete]) => {
          const { id, value, onChange, error } = field(key);
          return (
            <ContactField key={key} id={id} label={label} error={error}>
              <input id={id} type="text" required autoComplete={autoComplete} value={value}
                onChange={(event) => onChange(event.target.value)} className={contactControlClass}
                aria-invalid={Boolean(error) || undefined} aria-describedby={error ? `${id}-error` : undefined} />
            </ContactField>
          );
        })}
      </div>
      <EmailContactField {...field("email")} />
      <ContactEnquirySelect {...field("enquiry")} />
      <ContactMessageField {...field("message")} />
      <p id={privacyId} className="text-sm leading-relaxed text-neutral-700">{contactCopy.privacy}</p>
      <div className="space-y-2.5">
        <ContactSubmitButton describedBy={`${privacyId} ${statusId}`} pending={pending} />
        <p id={statusId} role="status" className="text-sm leading-relaxed text-neutral-700">{status}</p>
      </div>
    </form>
  );
}
