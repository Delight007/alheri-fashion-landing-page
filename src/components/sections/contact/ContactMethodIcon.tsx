import type { ContactMethod } from "./contact.types";

export function ContactMethodIcon({ method, className = "size-5" }: { method: ContactMethod; className?: string }) {
  if (method === "whatsapp") {
    return <span aria-hidden="true" className={`inline-block shrink-0 bg-current [mask:url(/media/contact/whatsapp.svg)_center/contain_no-repeat] ${className}`} />;
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`shrink-0 ${className}`}>
      <rect x="2.5" y="4.5" width="19" height="15" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  );
}
