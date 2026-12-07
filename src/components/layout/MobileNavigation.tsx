"use client";

import { useRef } from "react";
import { NavigationLinks } from "./NavigationLinks";

export function MobileNavigation() {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <details
      ref={menu}
      className="group md:hidden"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          menu.current?.removeAttribute("open");
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="grid min-h-11 cursor-pointer list-none place-items-center px-2 font-display font-bold uppercase tracking-widest focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
        Menu
      </summary>
      <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-t border-neutral-alheri bg-white px-5 py-3 shadow-md">
        <NavigationLinks className="divide-y divide-neutral-alheri font-display text-lg font-bold uppercase tracking-wider" />
      </nav>
    </details>
  );
}
