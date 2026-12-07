import { newsletterDestination } from "@/config/newsletter";
import { newsletterCopy } from "./newsletter.data";

export function NewsletterInput({ describedBy, invalid, onChange }: {
  describedBy: string;
  invalid: boolean;
  onChange: () => void;
}) {
  return (
    <div data-newsletter-control className="min-w-0 flex-1">
      <label className="sr-only" htmlFor={newsletterDestination.emailId}>{newsletterCopy.emailLabel}</label>
      <input
        id={newsletterDestination.emailId}
        type="email"
        required
        autoComplete="email"
        placeholder={newsletterCopy.placeholder}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        onChange={onChange}
        className="h-12 w-full bg-white px-[clamp(1rem,2vw,2.375rem)] text-base text-black placeholder:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:text-sm"
      />
    </div>
  );
}
