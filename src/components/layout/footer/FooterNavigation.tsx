import { FooterLinkGroup } from "./FooterLinkGroup";
import { FooterSocials } from "./FooterSocials";
import { footerCopy, footerGroups } from "./footer.data";

export function FooterNavigation() {
  return (
    <nav aria-label={footerCopy.navigationLabel} className="grid min-w-0 grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-4">
      {footerGroups.map(({ heading, links }) => <FooterLinkGroup key={heading} heading={heading} links={links} />)}
      <FooterSocials />
    </nav>
  );
}
