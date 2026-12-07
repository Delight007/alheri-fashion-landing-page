import { Button } from "@/components/ui/Button";
import { StoryDescription } from "./StoryDescription";
import { StoryHeading } from "./StoryHeading";
import { story } from "./story.data";

export function StoryContent() {
  return (
    <div data-story-content className="min-w-0 space-y-[clamp(1.5rem,1.67vw,2rem)]">
      <StoryHeading />
      <StoryDescription />
      <div data-story-cta className="w-fit [&>*]:min-h-12">
        <Button href={story.cta.href} variant="burgundy" showArrow>
          {story.cta.label}
        </Button>
      </div>
    </div>
  );
}
