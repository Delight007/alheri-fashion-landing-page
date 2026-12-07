import Image from "next/image";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ModalActions } from "./ModalActions";
import { storeComingSoon } from "./modal.data";

interface ModalContentProps {
  titleId: string;
  descriptionId: string;
  onDismiss: () => void;
  onNotify?: () => void;
}

export function ModalContent({ titleId, descriptionId, onDismiss, onNotify }: ModalContentProps) {
  const { wordmark, eyebrow, headline, description, statement } = storeComingSoon;

  return (
    <div data-modal-content className="flex min-w-0 flex-col justify-center gap-5 px-[clamp(1.25rem,4.2vw,3.25rem)] py-7 md:py-12">
      <div data-modal-wordmark>
        <Image src={wordmark.src} alt={wordmark.alt} width={wordmark.width} height={wordmark.height}
          unoptimized className="h-auto w-28 md:w-36" />
      </div>
      <div className="space-y-2.5">
        <AnimatedText as="p" text={eyebrow} reveal="lines" trigger="manual"
          className="font-display text-base leading-none font-bold tracking-[0.08em] text-burgundy" />
        <div id={titleId}>
          <AnimatedText as="h2" text={headline} reveal="lines" trigger="manual"
            className="font-display text-[clamp(1.75rem,7vw,2.75rem)] leading-none font-bold tracking-[-0.015em] md:text-[clamp(2rem,4.25vw,3rem)]" />
        </div>
      </div>
      <div id={descriptionId} className="space-y-2 text-sm leading-relaxed text-neutral-700 md:text-base">
        <AnimatedText as="p" text={description} trigger="manual" />
        <AnimatedText as="p" text={statement} trigger="manual" />
      </div>
      <ModalActions onDismiss={onDismiss} onNotify={onNotify} />
    </div>
  );
}
