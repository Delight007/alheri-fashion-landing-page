import { useId } from "react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { storeComingSoon } from "./modal.data";

export function ModalActions({ onDismiss, onNotify }: { onDismiss: () => void; onNotify?: () => void }) {
  const pendingId = useId();

  return (
    <div className="flex flex-wrap items-start gap-x-5 gap-y-1">
      <div data-modal-action className="space-y-1.5 [&>button]:min-h-12">
        <Button variant="burgundy" onClick={onNotify} describedBy={onNotify ? undefined : pendingId} showArrow>
          {storeComingSoon.notify}
        </Button>
        {!onNotify && <p id={pendingId} className="text-xs leading-relaxed text-neutral-700">{storeComingSoon.notifyPending}</p>}
      </div>
      <button
        data-modal-action
        type="button"
        onClick={onDismiss}
        className="group inline-flex min-h-12 cursor-pointer items-center gap-2 text-left text-sm text-burgundy underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
      >
        {storeComingSoon.continueExploring}
        <ArrowIcon className="w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
      </button>
    </div>
  );
}
