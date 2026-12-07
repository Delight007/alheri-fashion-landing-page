import { AnimatedText } from "@/components/ui/AnimatedText";
import { campaign } from "./campaign.data";

export function CampaignContent() {
  return (
    <div data-campaign-content className="pointer-events-none absolute inset-0 flex flex-col justify-between px-[clamp(1rem,3.33vw,4rem)] pt-[clamp(1.25rem,2.6vw,3.125rem)] pb-[clamp(1.25rem,3vw,3.625rem)]">
      <AnimatedText as="p" text={campaign.eyebrow} trigger="manual"
        className="max-w-[85%] font-display text-[clamp(0.75rem,1vw,1.125rem)] font-bold tracking-[0.08em]" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <AnimatedText as="h2" text={campaign.heading} reveal="lines" trigger="manual"
          className="font-display text-[clamp(2.25rem,5vw,6rem)] leading-none font-bold" />
        <AnimatedText as="p" text={campaign.description} trigger="manual"
          className="font-body text-[clamp(0.875rem,1.05vw,1.25rem)] leading-normal lg:w-[28%]" />
      </div>
    </div>
  );
}
