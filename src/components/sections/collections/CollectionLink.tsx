import { collectionsIntro } from "./collections.data";

export function CollectionLink({ heading, href }: { heading: string; href?: string }) {
  const classes = "inline-flex min-h-11 items-center font-display text-lg font-bold text-burgundy underline underline-offset-2";

  return href ? (
    <a href={href} aria-label={`${collectionsIntro.previewLabel}: ${heading}`}
      className={`${classes} transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2`}>
      {collectionsIntro.previewLabel}
    </a>
  ) : (
    <span className={classes}>{collectionsIntro.previewLabel}</span>
  );
}
