export const newsletterDestination = {
  sectionId: "newsletter",
  emailId: "newsletter-email",
  href: "#newsletter",
};

export function getNewsletterDestination() {
  const section = document.getElementById(newsletterDestination.sectionId);
  const email = document.getElementById(newsletterDestination.emailId);

  if (section && email instanceof HTMLInputElement && !email.disabled && section.contains(email)) {
    return { section, email };
  }
}

export function focusNewsletter() {
  const destination = getNewsletterDestination();
  if (!destination) return false;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  destination.section.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
  destination.email.focus({ preventScroll: true });
  return true;
}
