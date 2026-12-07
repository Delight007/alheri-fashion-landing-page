import type { ReactNode } from "react";

export const contactControlClass = "min-h-12 w-full border border-neutral-400 bg-white px-3 py-2.5 text-base text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy aria-invalid:border-burgundy";

export function ContactField({ id, label, hint, error, children }: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="text-xs leading-relaxed text-neutral-600">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-sm leading-snug text-burgundy">{error}</p>}
    </div>
  );
}
