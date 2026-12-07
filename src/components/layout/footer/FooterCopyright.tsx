import { footerCopy } from "./footer.data";

export function FooterCopyright() {
  return <p data-footer-copyright className="text-center text-sm text-neutral-300">{footerCopy.copyright}</p>;
}
