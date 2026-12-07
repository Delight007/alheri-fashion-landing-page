import { AnimatedText } from "@/components/ui/AnimatedText";
import { featuredIntro } from "./featured.data";

export function FeaturedHeader() {
  return (
    <header data-featured-header className="grid items-start gap-4 lg:grid-cols-[2fr_1fr] lg:items-center lg:gap-6">
      <AnimatedText
        as="h2"
        text={featuredIntro.heading}
        reveal="lines"
        trigger="manual"
        className="font-display text-[clamp(2.35rem,3.34vw,4rem)] leading-[1.02] font-bold"
      />
      <AnimatedText
        as="p"
        text={featuredIntro.description}
        trigger="manual"
        className="max-w-[55ch] font-body text-[clamp(1rem,1.05vw,1.25rem)] leading-relaxed text-black/60 lg:max-w-none"
      />
    </header>
  );
}
