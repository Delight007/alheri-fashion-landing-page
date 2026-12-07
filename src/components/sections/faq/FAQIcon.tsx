import styles from "./faq.module.css";

export function FAQIcon() {
  return (
    <span data-faq-icon aria-hidden="true" className="relative size-5 shrink-0 lg:size-6">
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
      <span
        data-faq-icon-stroke
        className={`${styles.stroke} absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current`}
      />
    </span>
  );
}
