import Image from "next/image";
import type { CollectionPhoto } from "./collections.data";
import styles from "./collections.module.css";

export function CollectionImage({ src, alt, position }: CollectionPhoto) {
  return (
    <div data-collection-image className={`group relative aspect-[3/4] overflow-hidden ${styles.imageMask}`}>
      <Image
        fill
        src={src}
        alt={alt}
        sizes="(min-width: 1920px) 418px, (min-width: 1024px) 22vw, (min-width: 480px) 44vw, 89vw"
        style={{ objectPosition: position }}
        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-105"
      />
    </div>
  );
}
