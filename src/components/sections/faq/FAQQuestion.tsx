import { AnimatedText } from "@/components/ui/AnimatedText";
import { FAQIcon } from "./FAQIcon";

interface FAQQuestionProps {
  answerId: string;
  question: string;
  open: boolean;
  onToggle: () => void;
}

export function FAQQuestion({ answerId, question, open, onToggle }: FAQQuestionProps) {
  return (
    <h3>
      <button
        data-faq-question
        type="button"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={onToggle}
        className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-[clamp(1rem,1.35vw,1.625rem)] text-left font-display text-[clamp(1.375rem,1.56vw,1.875rem)] leading-tight font-semibold aria-expanded:text-burgundy focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-burgundy"
      >
        <AnimatedText text={question} reveal="lines" trigger="manual" />
        <FAQIcon />
      </button>
    </h3>
  );
}
