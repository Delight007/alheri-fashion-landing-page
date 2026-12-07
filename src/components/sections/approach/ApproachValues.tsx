import { ApproachValue } from "./ApproachValue";
import { approach } from "./approach.data";

export function ApproachValues() {
  return (
    <ul data-approach-values className="mt-[clamp(2.5rem,2.8vw,3.375rem)] grid gap-x-8 gap-y-8 min-[520px]:grid-cols-2 lg:grid-cols-4">
      {approach.values.map((value) => (
        <ApproachValue key={value.heading} {...value} />
      ))}
    </ul>
  );
}
