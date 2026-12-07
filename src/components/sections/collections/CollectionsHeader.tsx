import { AnimatedText } from "@/components/ui/AnimatedText";
import { collectionsIntro } from "./collections.data";

export function CollectionsHeader() {
  return (
    <header data-collections-header>
      <AnimatedText as="p" text={collectionsIntro.eyebrow} trigger="manual"
        className="font-display text-base leading-none font-bold tracking-[0.06em] text-burgundy" />
      <div className="mt-[clamp(1.5rem,3.33vw,4rem)] grid items-start gap-4 lg:grid-cols-[2fr_1fr] lg:items-center lg:gap-6">
        <AnimatedText as="h2" text={collectionsIntro.heading} reveal="lines" trigger="manual"
          className="font-display text-[clamp(2.65rem,4.17vw,5rem)] leading-[1.04] font-bold" />
        <AnimatedText as="p" text={collectionsIntro.description} trigger="manual"
          className="max-w-[57ch] font-body text-[clamp(1rem,1.05vw,1.25rem)] leading-relaxed text-black/60" />
      </div>
    </header>
  );
}
