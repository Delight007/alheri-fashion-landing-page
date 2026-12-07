import { ContactField, contactControlClass } from "./ContactField";
import type { ContactFieldProps } from "./contact.types";

export function EmailContactField({ id, value, onChange, error }: ContactFieldProps) {
  return (
    <ContactField id={id} label="Email address" error={error}>
      <input id={id} type="email" autoComplete="email" required
        value={value} onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error) || undefined} aria-describedby={error ? `${id}-error` : undefined}
        className={contactControlClass} />
    </ContactField>
  );
}
