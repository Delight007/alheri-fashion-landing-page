import { AnimatedText } from "@/components/ui/AnimatedText";
import type { Collection } from "./collections.data";

export function CollectionDetails({ heading, description }: Pick<Collection, "heading" | "description">) {
  return (
    <>
      <AnimatedText as="h3" text={heading} trigger="manual"
        className="font-display text-[clamp(1.125rem,1.05vw,1.25rem)] leading-tight font-bold" />
      <AnimatedText as="p" text={description} trigger="manual"
        className="mt-3 font-body text-base leading-[1.45] text-black/80" />
    </>
  );
}
