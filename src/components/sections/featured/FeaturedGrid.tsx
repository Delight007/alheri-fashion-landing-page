import { FeaturedCard } from "./FeaturedCard";
import { featuredCards } from "./featured.data";

export function FeaturedGrid() {
  return (
    <div data-featured-grid className="mt-[clamp(1.75rem,2.85vw,3.5rem)] grid gap-6 md:grid-cols-4 md:auto-rows-fr lg:grid-cols-3">
      {featuredCards.map((card) => (
        <FeaturedCard key={card.label} {...card} />
      ))}
    </div>
  );
}
