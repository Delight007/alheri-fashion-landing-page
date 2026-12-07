import type { HTMLAttributes } from "react";

export function Container({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mx-auto w-full max-w-[1920px] px-[clamp(16px,5.42vw,104px)] ${className}`} {...props} />;
}
