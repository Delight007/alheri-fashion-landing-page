import Image from "next/image";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { footerCopy, footerSocials } from "./footer.data";

export function FooterSocials() {
  return (
    <div data-footer-group>
      <AnimatedText as="h2" text={footerCopy.socialHeading} reveal="lines" trigger="manual"
        className="font-display text-base leading-tight font-bold" />
      <ul className="mt-3 space-y-1">
        {footerSocials.map(({ label, href, icon }) => {
          const mark = <Image src={icon} alt={label} width={24} height={24} unoptimized />;
          return (
            <li key={label} data-footer-item>
              {href ? (
                <a href={href} className="inline-grid size-11 place-items-center focus-visible:outline-2 focus-visible:outline-white">{mark}</a>
              ) : (
                <span className="inline-flex size-11 items-center" title={label}>{mark}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
