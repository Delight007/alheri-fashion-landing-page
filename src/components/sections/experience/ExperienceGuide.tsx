import { ExperienceHeading } from "./ExperienceHeading";
import { ExperienceSteps } from "./ExperienceSteps";

export function ExperienceGuide() {
  return (
    <div className="min-w-0 lg:pt-[clamp(2.25rem,3.33vw,4rem)]">
      <ExperienceHeading />
      <ExperienceSteps />
    </div>
  );
}
