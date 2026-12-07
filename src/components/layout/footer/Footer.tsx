"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { FooterCopyright } from "./FooterCopyright";
import { FooterLegal } from "./FooterLegal";
import { FooterLogo } from "./FooterLogo";
import { FooterNavigation } from "./FooterNavigation";
import { useFooterAnimation } from "./useFooterAnimation";

export function Footer() {
  const footer = useRef<HTMLElement>(null);
  useFooterAnimation(footer);

  return (
    <footer ref={footer} className="bg-black pb-10 text-white md:pb-12">
      <Container>
        <div className="grid items-start gap-x-[clamp(2rem,5vw,6rem)] gap-y-10 lg:grid-cols-[minmax(0,25%)_minmax(0,1fr)]">
          <FooterLogo />
          <FooterNavigation />
        </div>
        <div className="mt-[clamp(3.5rem,8.5vw,10rem)] space-y-[clamp(1.5rem,2vw,2.5rem)]">
          <FooterLegal />
          <FooterCopyright />
        </div>
      </Container>
    </footer>
  );
}
