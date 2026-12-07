import { Button } from "@/components/ui/Button";
import { contactMethods } from "./contact.data";
import { ContactMethodIcon } from "./ContactMethodIcon";

export function ContactSubmitButton({ describedBy, pending }: {
  describedBy: string;
  pending: boolean;
}) {
  return (
    <div className="[&>button]:min-h-12 [&>button]:cursor-pointer [&>button:disabled]:cursor-not-allowed">
      <Button type="submit" variant="burgundy" describedBy={describedBy} disabled={pending}>
        <ContactMethodIcon method="email" />
        {pending ? "SENDING..." : contactMethods.email.submit}
      </Button>
    </div>
  );
}
