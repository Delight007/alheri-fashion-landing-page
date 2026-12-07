"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { NewsletterConsent } from "./NewsletterConsent";
import { NewsletterInput } from "./NewsletterInput";
import { newsletterCopy } from "./newsletter.data";

type SubmissionStatus = "pending" | "required" | "invalid" | "unavailable";

export function NewsletterForm() {
  const [status, setStatus] = useState<SubmissionStatus>("pending");
  const id = useId();
  const consentId = `${id}-consent`;
  const feedbackId = `${id}-feedback`;
  const invalid = status === "required" || status === "invalid";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = event.currentTarget.querySelector<HTMLInputElement>('input[type="email"]');
    if (!email) return;
    const nextStatus = email.validity.valueMissing ? "required" : email.validity.typeMismatch ? "invalid" : "unavailable";
    setStatus(nextStatus);
    if (nextStatus !== "unavailable") email.focus();
  }

  return (
    <form data-newsletter-form noValidate onSubmit={handleSubmit} className="min-w-0 max-w-[40.25rem]">
      <div className="flex flex-col gap-3 min-[420px]:flex-row">
        <NewsletterInput describedBy={`${consentId} ${feedbackId}`} invalid={invalid} onChange={() => setStatus("pending")} />
        <div data-newsletter-control className="[&>button]:h-12 [&>button]:w-full [&>button]:justify-center [&>button:focus-visible]:outline-white">
          <Button type="submit" variant="burgundy">{newsletterCopy.subscribe}</Button>
        </div>
      </div>
      <div className="mt-5 space-y-2 md:mt-6">
        <NewsletterConsent id={consentId} />
        <p id={feedbackId} role="status" className={`text-xs leading-relaxed ${invalid ? "text-red-300" : "text-neutral-300"}`}>
          {newsletterCopy.feedback[status]}
        </p>
      </div>
    </form>
  );
}
