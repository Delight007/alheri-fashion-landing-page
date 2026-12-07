import type { ReactNode } from "react";
import type { MouseEventHandler } from "react";
import { ArrowIcon } from "./ArrowIcon";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  showArrow?: boolean;
  variant?: keyof typeof variants;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  describedBy?: string;
  disabled?: boolean;
  opensDialog?: boolean;
  type?: "button" | "submit";
}

const variants = {
  burgundy: "bg-burgundy text-white focus-visible:outline-burgundy",
  white: "bg-white text-burgundy focus-visible:outline-white",
  "outline-white": "border border-white bg-transparent text-white focus-visible:outline-white",
};

export function Button({ children, href, showArrow = false, variant = "white", onClick, describedBy, disabled, opensDialog, type = "button" }: ButtonProps) {
  const className = `group inline-flex min-h-11 w-fit items-center gap-3 px-4 py-2.5 font-display text-lg leading-none font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-4 ${variants[variant]}`;
  const content = (
    <>
      {children}
      {showArrow && <ArrowIcon className="w-6 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />}
    </>
  );

  return href ? (
    <a aria-describedby={describedBy} className={className} href={href}>{content}</a>
  ) : (
    <button
      aria-describedby={describedBy}
      disabled={disabled}
      aria-disabled={type === "button" && !onClick || undefined}
      aria-haspopup={opensDialog ? "dialog" : undefined}
      className={className}
      type={type}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
