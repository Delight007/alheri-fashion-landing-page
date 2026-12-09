import type { ContactMethod } from "./contact.types";

export const methodOrder: readonly ContactMethod[] = ["email", "whatsapp"];

export const contactMethods = {
  email: {
    label: "Email",
    heading: "EMAIL US",
    description: "Write to us about Alheri Fashion, the upcoming store or a general enquiry.",
    directAction: "SEND AN EMAIL",
    submit: "SEND VIA EMAIL",
    unavailable: "Email communication is not yet connected.",
  },
  whatsapp: {
    label: "WhatsApp",
    heading: "WHATSAPP US",
    description: "Start a conversation with Alheri Fashion on WhatsApp.",
    directAction: "START A CHAT",
    unavailable: "WhatsApp communication is not yet connected.",
  },
};

export const enquiryTypes = ["General enquiry", "Collections", "Online store", "Other"] as const;

export const contactCopy = {
  heading: "CONTACT US",
  intro: "Have a question about Alheri Fashion? Choose how you’d like to get in touch.",
  formHeading: "TELL US HOW WE CAN HELP",
  privacy: "We’ll use your details to respond to this enquiry. Please don’t include sensitive information.",
  pending: "Your enquiry is on its way to the Alheri team.",
  pendingHeading: "SENDING YOUR MESSAGE",
  successHeading: "MESSAGE SENT",
  success: "Your message has been sent to Alheri Fashion.",
  sendAnother: "SEND ANOTHER MESSAGE",
  failure: "We couldn’t send your message. Please try again later.",
};
