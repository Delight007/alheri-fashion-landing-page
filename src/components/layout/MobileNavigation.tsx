"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { newsletterDestination } from "@/config/newsletter";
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
      <summary aria-label="Toggle navigation menu" aria-controls="mobile-navigation"
        className="grid size-12 cursor-pointer list-none place-items-center bg-burgundy text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Menu</span>
        <span className="relative block h-5 w-5" aria-hidden="true">
          <span className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-[top,transform] duration-200 motion-reduce:transition-none group-open:top-[9px] group-open:rotate-45" />
          <span className="absolute left-0 top-[9px] h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none group-open:opacity-0" />
          <span className="absolute left-0 top-[18px] h-0.5 w-5 rounded-full bg-current transition-[top,transform] duration-200 motion-reduce:transition-none group-open:top-[9px] group-open:-rotate-45" />
        </span>
      </summary>
      <nav id="mobile-navigation" aria-label="Mobile navigation"
        className="absolute inset-x-0 top-full z-30 max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-neutral-alheri bg-white px-5 py-5 shadow-[0_16px_30px_rgba(0,0,0,0.12)] sm:px-8 sm:py-7">
        <NavigationLinks className="divide-y divide-neutral-alheri font-display text-xl font-bold uppercase tracking-wider [&_a]:py-4 [&_span]:py-4" />
        <div className="mt-4 border-t border-neutral-alheri pt-4 [&>a]:w-full [&>a]:justify-between">
          <Button href={newsletterDestination.href} variant="burgundy" showArrow>Stay Updated</Button>
        </div>
      </nav>
    </details>
  );
}
