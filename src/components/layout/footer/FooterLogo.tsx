import Image from "next/image";
import { footerCopy } from "./footer.data";

export function FooterLogo() {
  const { src, alt, width, height } = footerCopy.wordmark;

  return (
    <div data-footer-logo className="w-full max-w-[24rem] overflow-hidden">
      <Image
        src={src} alt={alt} width={width} height={height} unoptimized data-footer-wordmark
        className="h-auto w-full [filter:invert(1)_brightness(.64)]"
      />
    </div>
  );
}
