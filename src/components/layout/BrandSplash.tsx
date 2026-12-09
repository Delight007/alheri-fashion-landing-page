"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SPLASH_SESSION_KEY = "alheri-brand-splash-shown";

export function BrandSplash() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(SPLASH_SESSION_KEY)) return;

    window.sessionStorage.setItem(SPLASH_SESSION_KEY, "true");
    window.setTimeout(() => setVisible(true), 0);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(() => setVisible(false), reducedMotion ? 350 : 1550);
    return () => window.clearTimeout(timeout);
  }, [visible]);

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
