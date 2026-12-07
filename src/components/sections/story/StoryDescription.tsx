import { AnimatedText } from "@/components/ui/AnimatedText";
import { story } from "./story.data";

export function StoryDescription() {
  return (
    <div className="space-y-[clamp(1.25rem,1.67vw,2rem)] font-body">
      <AnimatedText
        as="p" text={story.statement} trigger="manual"
        className="text-[clamp(1.25rem,1.46vw,1.75rem)] leading-[1.45] text-burgundy"
      />
      {story.paragraphs.map((paragraph) => (
        <AnimatedText
          key={paragraph}
          as="p" text={paragraph} trigger="manual"
          className="text-[clamp(1rem,1.04vw,1.25rem)] leading-[1.5] text-[#737373]"
        />
      ))}
    </div>
  );
}
