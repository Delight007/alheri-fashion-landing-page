import Image from "next/image";
import { storeComingSoon } from "./modal.data";

export function ModalImage() {
  const { image } = storeComingSoon;

  return (
    <div className="relative h-[clamp(10rem,48vw,15rem)] overflow-hidden bg-neutral-alheri md:h-auto">
      <div data-modal-image className="absolute inset-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1088px) 500px, (min-width: 768px) 46vw, 94vw"
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
      </div>
    </div>
  );
}
