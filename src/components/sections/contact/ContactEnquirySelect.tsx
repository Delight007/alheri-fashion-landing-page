import { enquiryTypes } from "./contact.data";
import { ContactField, contactControlClass } from "./ContactField";
import type { ContactFieldProps } from "./contact.types";

export function ContactEnquirySelect({ id, value, onChange, error }: ContactFieldProps) {
  return (
    <ContactField id={id} label="Enquiry type" error={error}>
      <select id={id} required value={value} onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error) || undefined} aria-describedby={error ? `${id}-error` : undefined}
        className={contactControlClass}>
        <option value="" disabled>Choose an enquiry type</option>
        {enquiryTypes.map((type) => <option key={type}>{type}</option>)}
      </select>
    </ContactField>
  );
}
