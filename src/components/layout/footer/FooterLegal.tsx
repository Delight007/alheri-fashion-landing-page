import { footerLegal } from "./footer.data";

export function FooterLegal() {
  return (
    <ul data-footer-legal className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-neutral-300">
      {footerLegal.map(({ label, href }, index) => (
        <li key={label} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true">|</span>}
          {href ? (
            <a href={href} className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">{label}</a>
          ) : <span>{label}</span>}
        </li>
      ))}
    </ul>
  );
}
