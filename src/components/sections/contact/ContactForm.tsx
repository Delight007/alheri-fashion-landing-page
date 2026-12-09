"use client";

import { AnimatedText } from "@/components/ui/AnimatedText";
import { Button } from "@/components/ui/Button";
import { contactCopy } from "./contact.data";
import { ContactEnquirySelect } from "./ContactEnquirySelect";
import { ContactField, contactControlClass } from "./ContactField";
import styles from "./ContactForm.module.css";
import { ContactMessageField } from "./ContactMessageField";
import { ContactSubmitButton } from "./ContactSubmitButton";
import { EmailContactField } from "./EmailContactField";
import { useContactForm } from "./useContactForm";

export function ContactForm() {
  const { id, field, submit, status, view, firstName, sendAnother } =
    useContactForm();
  const privacyId = `${id}-privacy`;
  const statusId = `${id}-status`;
  const headingId = `${id}-heading`;

  return (
    <form
      data-contact-form
      aria-labelledby={headingId}
      onSubmit={submit}
      noValidate
      className="min-w-0 space-y-5 bg-[#f5f5f5] p-[clamp(1.25rem,3.2vw,4rem)] sm:space-y-6"
    >
      {view === "pending" ? (
        <div
          className={`${styles.state} ${styles.pending} flex min-h-[30rem] flex-col items-center justify-center gap-6 px-5 py-12 text-center text-white sm:min-h-[36rem]`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className={styles.pendingMark} aria-hidden="true">
            <svg className={styles.spinner} viewBox="0 0 72 72" fill="none">
              <circle className={styles.spinnerTrack} cx="36" cy="36" r="31" />
              <circle className={styles.spinnerArc} cx="36" cy="36" r="31" />
            </svg>
            <svg className={styles.envelope} viewBox="0 0 32 32" fill="none">
              <path d="M5 9.5h22v14H5zM5.5 10l10.5 8 10.5-8" />
            </svg>
          </div>
          <div className="max-w-sm space-y-3">
            <h2
              id={headingId}
              className="font-display text-4xl leading-none font-bold sm:text-5xl"
            >
              {contactCopy.pendingHeading}
            </h2>
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              {contactCopy.pending}
            </p>
          </div>
          <span className={styles.progressLine} aria-hidden="true" />
        </div>
      ) : view === "success" ? (
        <div
          className={`${styles.state} ${styles.success} flex min-h-[30rem] flex-col items-center justify-center gap-7 px-5 py-12 text-center sm:min-h-[36rem]`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className={styles.successMark} aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="29" />
              <path className={styles.check} d="m19 33 9 9 18-20" />
            </svg>
          </div>
          <div className="max-w-sm space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] text-white/70">
              THANK YOU{firstName ? `, ${firstName.toUpperCase()}` : ""}
            </p>
            <h2
              id={headingId}
              className="font-display text-4xl leading-none font-bold sm:text-5xl text-white"
            >
              {contactCopy.successHeading}
            </h2>
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              {contactCopy.success}
            </p>
          </div>
          <Button type="button" variant="white" onClick={sendAnother}>
            {contactCopy.sendAnother}
          </Button>
        </div>
      ) : (
        <>
          <div id={headingId}>
            <AnimatedText
              as="h2"
              text={contactCopy.formHeading}
              reveal="lines"
              trigger="manual"
              className="font-display text-[clamp(2rem,3.2vw,3.5rem)] leading-none font-bold"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["firstName", "First name", "given-name"],
                ["lastName", "Last name", "family-name"],
              ] as const
            ).map(([key, label, autoComplete]) => {
              const { id, value, onChange, error } = field(key);
              return (
                <ContactField key={key} id={id} label={label} error={error}>
                  <input
                    id={id}
                    type="text"
                    required
                    autoComplete={autoComplete}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className={contactControlClass}
                    aria-invalid={Boolean(error) || undefined}
                    aria-describedby={error ? `${id}-error` : undefined}
                  />
                </ContactField>
              );
            })}
          </div>
          <EmailContactField {...field("email")} />
          <ContactEnquirySelect {...field("enquiry")} />
          <ContactMessageField {...field("message")} />
          <p
            id={privacyId}
            className="text-sm leading-relaxed text-neutral-700"
          >
            {contactCopy.privacy}
          </p>
          <div className="space-y-2.5">
            <ContactSubmitButton describedBy={`${privacyId} ${statusId}`} />
            <p
              id={statusId}
              role="status"
              className="text-sm leading-relaxed text-neutral-700"
            >
              {status}
            </p>
          </div>
        </>
      )}
    </form>
  );
}
