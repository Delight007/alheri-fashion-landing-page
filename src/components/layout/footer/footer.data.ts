import { newsletterDestination } from "@/config/newsletter";
import { contactHref } from "@/config/contact";

export interface FooterLink {
  label: string;
  href?: string;
  pending?: boolean;
}

interface FooterGroup {
  heading: string;
  links: readonly FooterLink[];
}

const collections = "/#fashion-collections";

export const footerGroups: readonly FooterGroup[] = [
  { heading: "EXPLORE", links: [
    { label: "Women", href: collections },
    { label: "Men", href: collections },
    { label: "Casual & Everyday", href: collections },
    { label: "Featured Pieces", href: "/#featured-introduction" },
  ] },
  { heading: "ABOUT ALHERI", links: [
    { label: "Our Story", href: "/#about-alheri" },
    { label: "Our Approach", href: "/#brand-approach" },
    { label: "The Experience", href: "/#the-experience" },
    { label: "Contact Us", href: contactHref },
  ] },
  { heading: "SUPPORT", links: [
    { label: "FAQs", href: "/#faq" },
    { label: "Help & Information", pending: true },
    { label: "Stay Updated", href: newsletterDestination.href },
  ] },
];

interface FooterSocial extends FooterLink {
  icon: string;
}

export const footerSocials: readonly FooterSocial[] = [
  { label: "Facebook", icon: "/media/social/facebook.png" },
  { label: "Instagram", icon: "/media/social/instagram.png" },
  { label: "X", icon: "/media/social/x.png" },
  { label: "TikTok", icon: "/media/social/tiktok.png" },
  { label: "YouTube", icon: "/media/social/youtube.png" },
];

export const footerLegal: readonly FooterLink[] = [
  { label: "Your Privacy Choices" },
  { label: "Privacy Policy" },
  { label: "Terms and Conditions" },
];

export const footerCopy = {
  wordmark: { src: "/media/brand/alheri.png", alt: "Alheri", width: 2680, height: 407 },
  navigationLabel: "Footer navigation",
  socialHeading: "FOLLOW US",
  comingSoon: "Coming soon",
  copyright: "© 2026 Alheri Fashion. All rights reserved.",
};
