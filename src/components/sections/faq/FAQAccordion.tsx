import { useState } from "react";
import { FAQItem } from "./FAQItem";
import { faq } from "./faq.data";

export function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>(faq.entries[0].id);

  return (
    <ul className="relative min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
      {faq.entries.map((entry, index) => (
        <FAQItem
          key={entry.id}
          entry={entry}
          first={index === 0}
          open={openId === entry.id}
          refreshOnComplete={openId === null || openId === entry.id}
          onToggle={() => setOpenId((current) => current === entry.id ? null : entry.id)}
        />
      ))}
    </ul>
  );
}
