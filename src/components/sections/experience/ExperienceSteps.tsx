import { ExperienceStep } from "./ExperienceStep";
import { experience } from "./experience.data";

export function ExperienceSteps() {
  return (
    <ol role="list" className="mt-[clamp(1.25rem,1.875vw,2.25rem)]">
      {experience.steps.map((step, index) => (
        <ExperienceStep key={step.heading} number={String(index + 1).padStart(2, "0")} {...step} />
      ))}
    </ol>
  );
}
