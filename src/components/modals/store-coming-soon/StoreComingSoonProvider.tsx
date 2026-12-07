"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { focusNewsletter, getNewsletterDestination } from "@/config/newsletter";
import { StoreComingSoonModal } from "./StoreComingSoonModal";

type ModalPhase = "closed" | "open" | "closing";
type CloseDestination = "trigger" | "newsletter";
const StoreComingSoonContext = createContext<((trigger: HTMLElement) => void) | null>(null);

export function useOpenStore() {
  const openStore = useContext(StoreComingSoonContext);
  if (!openStore) throw new Error("Store triggers require StoreComingSoonProvider.");
  return openStore;
}

export function StoreComingSoonProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<ModalPhase>("closed");
  const [newsletterAvailable, setNewsletterAvailable] = useState(false);
  const opener = useRef<HTMLElement>(null);
  const destination = useRef<CloseDestination>("trigger");

  function openStore(trigger: HTMLElement) {
    if (phase !== "closed") return;
    opener.current = trigger;
    destination.current = "trigger";
    setNewsletterAvailable(Boolean(getNewsletterDestination()));
    setPhase("open");
  }

  function dismiss(target: CloseDestination = "trigger") {
    if (phase !== "open") return;
    destination.current = target;
    setPhase("closing");
  }

  const finishDismissal = useCallback(() => {
    setPhase("closed");
    if (destination.current !== "newsletter" || !focusNewsletter()) {
      opener.current?.focus({ preventScroll: true });
    }
    opener.current = null;
  }, []);

  return (
    <StoreComingSoonContext.Provider value={openStore}>
      {children}
      {phase !== "closed" && (
        <StoreComingSoonModal
          closing={phase === "closing"}
          onDismiss={() => dismiss()}
          onNotify={newsletterAvailable ? () => dismiss("newsletter") : undefined}
          onDismissed={finishDismissal}
        />
      )}
    </StoreComingSoonContext.Provider>
  );
}
