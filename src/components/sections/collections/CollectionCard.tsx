import { CollectionDetails } from "./CollectionDetails";
import { CollectionImage } from "./CollectionImage";
import { CollectionLink } from "./CollectionLink";
import type { Collection } from "./collections.data";

export function CollectionCard({ heading, description, image, href }: Collection) {
  return (
    <article data-collection-card className="flex min-w-0 flex-col">
      <CollectionImage {...image} />
      <div className="flex flex-1 flex-col px-[clamp(0.25rem,0.83vw,1rem)] pt-[clamp(0.75rem,1.04vw,1.25rem)]">
        <CollectionDetails heading={heading} description={description} />
        <div data-collection-link className="mt-auto pt-2">
          <CollectionLink heading={heading} href={href} />
        </div>
      </div>
    </article>
  );
}
