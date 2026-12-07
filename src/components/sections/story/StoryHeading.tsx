import { AnimatedText } from "@/components/ui/AnimatedText";
import { story } from "./story.data";

export function StoryHeading() {
  return (
    <div className="space-y-[clamp(1.25rem,1.67vw,2rem)]">
      <AnimatedText
        as="p" text={story.eyebrow} reveal="lines" trigger="manual"
        className="font-display text-base leading-none font-bold tracking-[0.06em] text-burgundy"
      />
      <AnimatedText
        as="h2" text={story.headline} reveal="lines" trigger="manual"
        className="font-display text-[clamp(2rem,7.9vw,4.875rem)] leading-[1.08] font-bold lg:text-[clamp(2rem,4.06vw,4.875rem)]"
      />
    </div>
  );
}
