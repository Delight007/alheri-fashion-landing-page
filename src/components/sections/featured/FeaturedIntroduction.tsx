"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { FeaturedGrid } from "./FeaturedGrid";
import { FeaturedHeader } from "./FeaturedHeader";
import { useFeaturedAnimation } from "./useFeaturedAnimation";

export function FeaturedIntroduction() {
  const section = useRef<HTMLElement>(null);
  useFeaturedAnimation(section);

  return (
    <section ref={section} id="featured-introduction" aria-label="Featured introduction" className="bg-white py-[clamp(4rem,6.67vw,8rem)] text-black">
      <Container>
        <FeaturedHeader />
        <FeaturedGrid />
      </Container>
    </section>
  );
}
