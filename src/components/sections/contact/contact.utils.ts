import { contactDestinations } from "@/config/contact";
import { enquiryTypes } from "./contact.data";
import type { ContactErrors, ContactMethod, ContactValues } from "./contact.types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function internationalNumber(value: string) {
  const compact = value.trim().replace(/[\s().-]/g, "");
  return /^\+[1-9]\d{6,14}$/.test(compact) ? compact : undefined;
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!enquiryTypes.some((type) => type === values.enquiry)) errors.enquiry = "Choose an enquiry type.";
  if (!values.message.trim()) errors.message = "Enter your message.";
  return errors;
}

export function getContactUrl(method: ContactMethod) {
  const destination = contactDestinations[method];
  if (!destination) return undefined;

  if (method === "email") {
    if (!emailPattern.test(destination) || /[,;<>]/.test(destination)) return undefined;
    const address = encodeURIComponent(destination).replace("%40", "@");
    return `mailto:${address}`;
  }

  const number = internationalNumber(destination.startsWith("+") ? destination : `+${destination}`);
  if (!number) return undefined;
  return `https://wa.me/${number.slice(1)}`;
}
