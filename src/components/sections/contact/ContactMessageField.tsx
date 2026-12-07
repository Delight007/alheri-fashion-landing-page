import { ContactField, contactControlClass } from "./ContactField";
import type { ContactFieldProps } from "./contact.types";

export function ContactMessageField({ id, value, onChange, error }: ContactFieldProps) {
  return (
    <ContactField id={id} label="Message" error={error}>
      <textarea id={id} rows={5} required maxLength={5000} value={value} onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error) || undefined} aria-describedby={error ? `${id}-error` : undefined}
        className={`${contactControlClass} block resize-y`} />
    </ContactField>
  );
}
