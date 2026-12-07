import Image from "next/image";
import type { FeaturedImage } from "./featured.data";
import styles from "./featured.module.css";

export function FeaturedCardImage({ src, alt, position }: FeaturedImage) {
  return (
    <div data-featured-image className={`relative mt-[clamp(1rem,1.25vw,1.5rem)] aspect-[491/360] overflow-hidden ${styles.imageMask}`}>
      <Image
        fill
        src={src}
        alt={alt}
        sizes="(min-width: 1920px) 492px, (min-width: 1024px) 26vw, (min-width: 768px) 40vw, 83vw"
        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-105"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
