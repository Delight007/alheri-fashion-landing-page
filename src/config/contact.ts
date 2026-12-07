export const contactHref = "/contact";

export const contactDestinations = {
  email: process.env.NEXT_PUBLIC_ALHERI_CONTACT_EMAIL?.trim(),
  whatsapp: process.env.NEXT_PUBLIC_ALHERI_WHATSAPP_NUMBER?.trim() || "2347065996051",
};
