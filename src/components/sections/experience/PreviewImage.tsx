import Image from "next/image";
import { experience } from "./experience.data";
import styles from "./experience.module.css";

export function PreviewImage() {
  const { src, alt, position } = experience.preview.photo;

  return (
    <div data-preview-image className={`relative aspect-[38/27] overflow-hidden ${styles.mask}`}>
      <Image fill src={src} alt={alt} sizes="(min-width: 1920px) 760px, (min-width: 1024px) 42vw, 89vw"
        className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
