import type { HeroCategory } from "./hero.data";

interface HeroTabProps {
  category: HeroCategory;
  selected: boolean;
  onSelect: () => void;
}

export function HeroTab({ category, selected, onSelect }: HeroTabProps) {
  const className = "flex min-h-11 w-full items-center bg-white/10 px-2.5 py-2 text-start font-display text-[clamp(0.75rem,1.05vw,1.25rem)] leading-tight font-bold tracking-wide text-white hover:bg-white/20 active:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:bg-white/25 motion-safe:transition-colors lg:min-h-[57px]";

  return category.href ? (
    <a href={category.href} className={className}>{category.label}</a>
  ) : (
    <button aria-pressed={selected} className={className} type="button" onClick={onSelect}>
      {category.label}
    </button>
  );
}
