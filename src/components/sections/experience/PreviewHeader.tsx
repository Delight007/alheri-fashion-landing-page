import Image from "next/image";
import { experience } from "./experience.data";

export function PreviewHeader() {
  return (
    <div data-preview-header className="flex items-center justify-between gap-4 bg-white px-[clamp(1rem,1.67vw,2rem)] py-[clamp(1rem,1.25vw,1.5rem)]">
      <Image src={experience.preview.wordmark} width={188} height={29} alt="Alheri"
        className="h-auto w-[clamp(6.25rem,9.8vw,11.75rem)]" unoptimized />
      <p className="text-right font-display text-sm font-bold tracking-[0.06em] text-burgundy">{experience.preview.label}</p>
    </div>
  );
}
