import { CollectionCard } from "./CollectionCard";
import { collections } from "./collections.data";

export function CollectionsGrid() {
  return (
    <div data-collections-grid className="mt-[clamp(1.75rem,3vw,3.75rem)] grid gap-x-[clamp(0.75rem,0.73vw,0.875rem)] gap-y-9 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {collections.map((collection) => (
        <CollectionCard key={collection.heading} {...collection} />
      ))}
    </div>
  );
}
