"use client";

import { useState } from "react";
import { HeroTab } from "./HeroTab";
import { heroContent } from "./hero.data";

export function HeroTabs() {
  const [selected, setSelected] = useState<string>();

  return (
    <nav id="collections" aria-label="Fashion categories" data-hero="tabs" className="border-t border-white/45 pt-4 sm:pt-6">
      <ul className="grid grid-cols-3 gap-2.5 sm:gap-[clamp(1rem,1.67vw,2rem)]">
        {heroContent.categories.map((category) => (
          <li key={category.id} className="flex min-w-0">
            <HeroTab
              category={category}
              selected={selected === category.id}
              onSelect={() => setSelected(category.id)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
