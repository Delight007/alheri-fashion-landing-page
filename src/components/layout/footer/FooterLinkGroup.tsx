import { AnimatedText } from "@/components/ui/AnimatedText";
import { footerCopy, type FooterLink } from "./footer.data";

export function FooterLinkGroup({ heading, links }: { heading: string; links: readonly FooterLink[] }) {
  return (
    <div data-footer-group>
      <AnimatedText as="h2" text={heading} reveal="lines" trigger="manual"
        className="font-display text-base leading-tight font-bold" />
      <ul className="mt-3 space-y-2.5 text-sm leading-snug text-neutral-200">
        {links.map(({ label, href, pending }) => (
          <li key={label} data-footer-item>
            {href && !pending ? (
              <a href={href} className="inline-block py-0.5 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
                {label}
              </a>
            ) : (
              <span className="inline-block py-0.5 text-neutral-400">
                {label}
                {pending && <span className="mt-0.5 block text-xs">{footerCopy.comingSoon}</span>}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
