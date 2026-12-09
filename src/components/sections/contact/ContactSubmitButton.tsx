import { Button } from "@/components/ui/Button";
import { contactMethods } from "./contact.data";
import { ContactMethodIcon } from "./ContactMethodIcon";

export function ContactSubmitButton({ describedBy }: {
  describedBy: string;
}) {
  return (
    <div className="[&>button]:min-h-12 [&>button]:cursor-pointer">
      <Button type="submit" variant="burgundy" describedBy={describedBy}>
        <ContactMethodIcon method="email" />
        {contactMethods.email.submit}
      </Button>
    </div>
  );
}
