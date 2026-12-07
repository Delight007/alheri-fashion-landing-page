import { AnimatedText } from "@/components/ui/AnimatedText";
import { FeaturedCardImage } from "./FeaturedCardImage";
import { featuredCards } from "./featured.data";

type FeaturedCardProps = (typeof featuredCards)[number];

export function FeaturedCard({ variant, label, heading, image, description }: FeaturedCardProps) {
  const colors = variant === "burgundy" ? "bg-burgundy text-white" : "bg-neutral-alheri text-black";

  return (
    <article data-featured-card className={`group min-w-0 p-[clamp(1.125rem,1.67vw,2rem)] md:max-lg:col-span-2 md:max-lg:last:col-start-2 ${colors}`}>
      <AnimatedText
        as="p"
        text={label}
        trigger="manual"
        className="font-display text-base leading-none font-bold tracking-[0.06em]"
      />
      <AnimatedText
        as="h3"
        text={heading}
        reveal="lines"
        trigger="manual"
        className="mt-[clamp(1rem,1.45vw,1.75rem)] font-display text-[clamp(1.75rem,2.08vw,2.5rem)] leading-[1.04] font-bold"
      />
      <FeaturedCardImage {...image} />
      <AnimatedText
        as="p"
        text={description}
        trigger="manual"
        className="mt-[clamp(1rem,1.3vw,1.5rem)] font-body text-base leading-normal"
      />
    </article>
  );
}
