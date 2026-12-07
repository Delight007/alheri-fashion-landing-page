import { contactHref } from "@/config/contact";

export const navigation: readonly { label: string; href?: string }[] = [
  { label: "About Alheri", href: "/#about-alheri" },
  { label: "Collections", href: "/#collections" },
  { label: "Our Approach", href: "/#brand-approach" },
  { label: "The Experience", href: "/#the-experience" },
  { label: "Contact", href: contactHref },
];
