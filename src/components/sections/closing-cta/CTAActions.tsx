import { Button } from "@/components/ui/Button";
import { useOpenStore } from "@/components/modals/store-coming-soon/StoreComingSoonProvider";
import { closingCTA } from "./cta.data";

export function CTAActions() {
  const openStore = useOpenStore();
  const { contact, store } = closingCTA;

  return (
    <div className="flex flex-wrap gap-4">
      <div data-cta-action className="space-y-2 [&>:first-child]:min-h-12">
        <Button
          href={contact.href}
          showArrow
        >
          {contact.label}
        </Button>
      </div>
      <div data-cta-action className="space-y-2 [&>:first-child]:min-h-12">
        <Button
          variant="outline-white"
          onClick={(event) => openStore(event.currentTarget)}
          opensDialog
          showArrow
        >
          {store.label}
        </Button>
      </div>
    </div>
  );
}
