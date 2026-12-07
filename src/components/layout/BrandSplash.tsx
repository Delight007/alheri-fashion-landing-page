"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function BrandSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(() => setVisible(false), reducedMotion ? 350 : 1550);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Alheri Fashion"
      role="status"
      className="brand-splash fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      <Image
        src="/media/brand/alheri.png"
        alt="Alheri Fashion"
        width={752}
        height={116}
        priority
        unoptimized
        className="brand-splash__logo h-auto w-[min(68vw,24rem)]"
      />
    </div>
  );
}
