"use client";

import { useId, useState, type FormEvent } from "react";
import { contactCopy } from "./contact.data";
import type { ContactErrors, ContactField, ContactValues } from "./contact.types";
import { validateContact } from "./contact.utils";

const emptyValues: ContactValues = { firstName: "", lastName: "", email: "", enquiry: "", message: "" };

export function useContactForm() {
  const id = useId();
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState("");
  const [view, setView] = useState<"form" | "pending" | "success">("form");

  function field(key: ContactField) {
    return {
      id: `${id}-${key}`,
      value: values[key],
      error: errors[key],
      onChange: (value: string) => {
        setValues((current) => ({ ...current, [key]: value }));
        if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
        setStatus("");
      },
    };
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (view === "pending") return;

    const found = validateContact(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      setStatus("Check the highlighted fields.");
      requestAnimationFrame(() => document.getElementById(`${id}-${firstError}`)?.focus());
      return;
    }

    setStatus("");
    setView("pending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ values }),
      });
      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message = typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
          ? result.error
          : contactCopy.failure;
        setStatus(message);
        setView("form");
        return;
      }

      if (typeof result !== "object" || result === null || !("success" in result) || result.success !== true) {
        setStatus(contactCopy.failure);
        setView("form");
        return;
      }

      setView("success");
    } catch {
      setStatus(contactCopy.failure);
      setView("form");
    }
  }

  function sendAnother() {
    setValues(emptyValues);
    setErrors({});
    setStatus("");
    setView("form");
  }

  return {
    id,
    field,
    submit,
    status,
    view,
    firstName: values.firstName,
    sendAnother,
  };
}
