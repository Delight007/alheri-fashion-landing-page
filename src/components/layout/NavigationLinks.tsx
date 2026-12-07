import { navigation } from "./navigation.data";

export function NavigationLinks({ className }: { className: string }) {
  return (
    <ul className={className}>
      {navigation.map(({ label, href }) => (
        <li key={label}>
          {href ? (
            <a className="block py-2 hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy" href={href}>
              {label}
            </a>
          ) : (
            <span className="block py-2" aria-disabled="true">{label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
