import { contactDestinations } from "@/config/contact";
import { internationalNumber } from "@/components/sections/contact/contact.utils";

export function WhatsAppShortcut() {
  const configuredNumber = contactDestinations.whatsapp;
  const number = configuredNumber
    ? internationalNumber(configuredNumber.startsWith("+") ? configuredNumber : `+${configuredNumber}`)
    : undefined;

  if (!number) return null;

  return (
    <a
      href={`https://wa.me/${number.slice(1)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Alheri Fashion on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
    >
      <span aria-hidden="true" className="size-7 bg-current [mask:url(/media/contact/whatsapp.svg)_center/contain_no-repeat]" />
    </a>
  );
}
