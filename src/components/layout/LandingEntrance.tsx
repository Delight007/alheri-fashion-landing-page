"use client";

import { useRef, type ReactNode } from "react";
import { useHeroAnimation } from "@/components/sections/hero/useHeroAnimation";

export function LandingEntrance({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useHeroAnimation(root);

  return <div ref={root} id="top">{children}</div>;
}
