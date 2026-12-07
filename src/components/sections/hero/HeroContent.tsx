import { AnimatedText } from "@/components/ui/AnimatedText";
import { Button } from "@/components/ui/Button";
import { heroContent } from "./hero.data";

export function HeroContent() {
  return (
    <div className="max-w-full">
      <div data-hero="eyebrow">
        <AnimatedText
          as="p"
          text={heroContent.eyebrow}
          trigger="manual"
          className="font-display text-sm font-bold tracking-[0.055em] sm:text-base"
        />
      </div>
      <div data-hero="headline">
        <AnimatedText
          as="h1"
          text={heroContent.headline}
          reveal="lines"
          trigger="manual"
          className="mt-[clamp(1.25rem,1.65vw,2rem)] font-display text-[clamp(2.75rem,5.83vw,7rem)] leading-[1.02] font-bold tracking-[0.005em] max-sm:text-[clamp(2.25rem,11.25vw,3.5rem)]"
        />
      </div>
      <div data-hero="description">
        <AnimatedText
          as="p"
          text={heroContent.description}
          trigger="manual"
          className="mt-[clamp(1rem,1.45vw,1.75rem)] max-w-[38ch] text-[clamp(0.875rem,1.25vw,1.5rem)] leading-[1.5] sm:max-w-none"
        />
      </div>
      <div data-hero="cta" className="mt-[clamp(1.15rem,1.46vw,1.75rem)] w-fit">
        <Button href={heroContent.cta.href} showArrow>{heroContent.cta.label}</Button>
      </div>
    </div>
  );
}
