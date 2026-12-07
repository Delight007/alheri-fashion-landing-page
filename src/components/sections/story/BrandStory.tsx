"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { StoryContent } from "./StoryContent";
import { StoryImage } from "./StoryImage";
import { useStoryAnimation } from "./useStoryAnimation";

export function BrandStory() {
  const section = useRef<HTMLElement>(null);
  useStoryAnimation(section);

  return (
    <section
      ref={section}
      id="about-alheri"
      aria-label="Our story"
      className="scroll-mt-6 bg-white pt-[clamp(3rem,3.33vw,4rem)] pb-[clamp(4rem,6.67vw,8rem)] text-black"
    >
      <Container className="grid items-center gap-x-[clamp(2rem,5.42vw,6.5rem)] gap-y-10 lg:grid-cols-[760fr_848fr]">
        <StoryImage />
        <StoryContent />
      </Container>
    </section>
  );
}
