"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { CollectionsGrid } from "./CollectionsGrid";
import { CollectionsHeader } from "./CollectionsHeader";
import { useCollectionsAnimation } from "./useCollectionsAnimation";

export function FashionCollections() {
  const section = useRef<HTMLElement>(null);
  useCollectionsAnimation(section);

  return (
    <section ref={section} id="fashion-collections" aria-label="Fashion collections" className="bg-white pt-2 pb-[clamp(4rem,6.67vw,8rem)] text-black">
      <Container>
        <CollectionsHeader />
        <CollectionsGrid />
      </Container>
    </section>
  );
}
