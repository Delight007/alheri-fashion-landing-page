import { ContactOption } from "./ContactOption";
import { methodOrder } from "./contact.data";

export function DirectContactOptions() {
  return (
    <div className="border-b border-neutral-300">
      {methodOrder.map((method) => <ContactOption key={method} method={method} />)}
    </div>
  );
}
