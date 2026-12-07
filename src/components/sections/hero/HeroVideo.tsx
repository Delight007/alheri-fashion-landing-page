"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { HeroMediaConfig } from "./hero.data";
import styles from "./hero.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

function prefersReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

export function HeroVideo({ poster, video, position, overlay }: HeroMediaConfig & { overlay: ReactNode }) {
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => true);
  const mediaStyle = {
    "--media-wide": position.wide,
    "--media-narrow": position.narrow,
  } as CSSProperties;

  return (
    <div className="absolute inset-0" style={mediaStyle}>
      <Image alt="" className={`object-cover ${styles.media}`} fill preload sizes="100vw" src={poster} unoptimized />
      {video && !reducedMotion && <BackgroundPlayback key={video} src={video} poster={poster} />}
      {overlay}
    </div>
  );
}

function BackgroundPlayback({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    element.muted = true;
    void element.play().catch(() => {
      // The poster and manual play control remain usable when autoplay is denied.
    });
    return () => element.pause();
  }, []);

  function togglePlayback() {
    const element = video.current;
    if (!element) return;

    if (element.paused) {
      void element.play().catch(() => {
        // The media element reports unusable sources through its error event.
      });
    } else {
      element.pause();
    }
  }

  return (
    <>
      <video
        ref={video}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 size-full object-cover ${styles.media} ${hasPlayed && !unavailable ? "visible" : "invisible"}`}
        src={src}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        onPlaying={() => { setHasPlayed(true); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setUnavailable(true); }}
      />
      {!unavailable && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute top-4 right-4 z-10 grid size-11 cursor-pointer place-items-center bg-black/60 text-white hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
            {playing ? <path d="M3 2h3v12H3zm7 0h3v12h-3z" /> : <path d="m4 2 10 6-10 6z" />}
          </svg>
        </button>
      )}
    </>
  );
}
