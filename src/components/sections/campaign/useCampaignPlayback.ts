"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function useCampaignPlayback() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => true);
  const [sourceReady, setSourceReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element || reduced || sourceReady) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSourceReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "480px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced, sourceReady]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    const onPlaying = () => {
      setHasPlayed(true);
      setPlaying(true);
    };
    const onPause = () => setPlaying(false);
    const onError = () => {
      setPlaying(false);
      setFailed(true);
    };

    element.addEventListener("playing", onPlaying);
    element.addEventListener("pause", onPause);
    element.addEventListener("error", onError);
    return () => {
      element.removeEventListener("playing", onPlaying);
      element.removeEventListener("pause", onPause);
      element.removeEventListener("error", onError);
      element.pause();
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !sourceReady) return;

    if (reduced || userPaused.current) element.pause();
    else void element.play().catch(() => {});
  }, [reduced, sourceReady]);

  function togglePlayback() {
    const element = video.current;
    if (!element) return;

    userPaused.current = !element.paused;
    if (userPaused.current) element.pause();
    else void element.play().catch(() => {});
  }

  return { video, reduced, sourceReady, playing, hasPlayed, failed, togglePlayback };
}
