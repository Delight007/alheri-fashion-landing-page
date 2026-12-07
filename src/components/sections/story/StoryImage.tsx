import Image from "next/image";
import { story } from "./story.data";
import styles from "./story.module.css";

export function StoryImage() {
  const { image } = story;

  return (
    <div data-story-image className="relative aspect-[76/89]">
      <div data-story-mask className={styles.imageMask}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={image.sizes}
          loading="lazy"
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
      </div>
    </div>
  );
}
