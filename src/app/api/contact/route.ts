import { createTransport } from "nodemailer";
import type { ContactValues } from "@/components/sections/contact/contact.types";
import { validateContact } from "@/components/sections/contact/contact.utils";

const maxRequestLength = 24_000;
const fieldLimits: Record<keyof ContactValues, number> = {
  firstName: 80,
  lastName: 80,
  email: 254,
  enquiry: 40,
  message: 5_000,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isContactValues(value: unknown): value is ContactValues {
  if (!isRecord(value)) return false;
  return Object.keys(fieldLimits).every((key) => (
    typeof value[key] === "string" && value[key].length <= fieldLimits[key as keyof ContactValues]
  ));
}

function jsonResponse(body: { error: string } | { success: true }, status: number) {
  return Response.json(body, { status });
}

function missingConfiguration(names: string[]) {
  const missing = names.filter((name) => !process.env[name]?.trim());
  if (missing.length) {
    console.error(`Contact API is missing server configuration: ${missing.join(", ")}`);
    return true;
  }
  return false;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxRequestLength) {
    return jsonResponse({ error: "Your message is too long." }, 413);
  }

  const rawBody = await request.text();
  if (rawBody.length > maxRequestLength) {
    return jsonResponse({ error: "Your message is too long." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "The submitted form data is invalid." }, 400);
  }

  if (!isRecord(body) || !isContactValues(body.values)) {
    return jsonResponse({ error: "The submitted form data is invalid." }, 400);
  }

  const values = body.values;
  if (Object.keys(validateContact(values)).length) {
    return jsonResponse({ error: "Check the highlighted fields and try again." }, 400);
  }

  const required = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "ALHERI_CONTACT_EMAIL"];
  if (missingConfiguration(required)) {
    return jsonResponse({ error: "Email delivery is not configured yet." }, 503);
  }

  const host = process.env.SMTP_HOST!.trim();
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER!.trim();
  const password = process.env.SMTP_PASSWORD!;
  const recipient = process.env.ALHERI_CONTACT_EMAIL!.trim();
  const secureValue = process.env.SMTP_SECURE?.trim().toLowerCase();
  if (!Number.isInteger(port) || port < 1 || port > 65535
    || (secureValue && secureValue !== "true" && secureValue !== "false")
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
    console.error("Contact API email configuration is invalid.");
    return jsonResponse({ error: "Email delivery is not configured correctly." }, 503);
  }

  const sender = process.env.SMTP_FROM_EMAIL?.trim() || user;
  const transport = createTransport({
    host,
    port,
    secure: secureValue ? secureValue === "true" : port === 465,
    auth: { user, pass: password },
  });

  try {
    const result = await transport.sendMail({
      from: sender,
      to: recipient,
      replyTo: values.email.trim(),
      subject: `Alheri Fashion enquiry: ${values.enquiry}`,
      text: [
        `Name: ${values.firstName.trim()} ${values.lastName.trim()}`,
        `Email: ${values.email.trim()}`,
        `Enquiry: ${values.enquiry}`,
        "",
        "Message:",
        values.message.trim(),
      ].join("\n"),
    });
    if (!result.accepted.length) {
      console.error("Contact email was not accepted by the mail server.");
      return jsonResponse({ error: "We couldn’t deliver your message. Please try again later." }, 502);
    }
  } catch (error) {
    const details = isRecord(error) ? error : {};
    console.error("Contact email delivery failed.", {
      code: typeof details.code === "string" ? details.code : "UNKNOWN",
      command: typeof details.command === "string" ? details.command : undefined,
      responseCode: typeof details.responseCode === "number" ? details.responseCode : undefined,
    });
    return jsonResponse({ error: "We couldn’t deliver your message. Please try again later." }, 502);
  }

  return jsonResponse({ success: true }, 200);
}
