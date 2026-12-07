export type ContactMethod = "email" | "whatsapp";

export interface ContactValues {
  firstName: string;
  lastName: string;
  email: string;
  enquiry: string;
  message: string;
}

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export interface ContactFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}
