import { AnimatedText } from "@/components/ui/AnimatedText";

interface GlanceItemProps {
  heading: string;
  description: string;
}

export function GlanceItem({ heading, description }: GlanceItemProps) {
  return (
    <li data-glance-item className="min-w-0">
      <AnimatedText
        as="h2"
        text={heading}
        reveal="lines"
        trigger="manual"
        className="font-display text-[clamp(1.25rem,1.67vw,2rem)] leading-none font-bold tracking-[0.025em] text-burgundy"
      />
      <AnimatedText
        as="p"
        text={description}
        trigger="manual"
        className="mt-2 font-body text-[clamp(0.875rem,0.84vw,1rem)] leading-[1.375] text-black/60"
      />
    </li>
  );
}
