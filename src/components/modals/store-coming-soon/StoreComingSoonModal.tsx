"use client";

import { useCallback, useId, useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { ModalBackdrop } from "./ModalBackdrop";
import { ModalContent } from "./ModalContent";
import { ModalImage } from "./ModalImage";
import { storeComingSoon } from "./modal.data";
import styles from "./modal.module.css";
import { useModalAnimation } from "./useModalAnimation";

interface StoreComingSoonModalProps {
  closing: boolean;
  onDismiss: () => void;
  onNotify?: () => void;
  onDismissed: () => void;
}

function trapTab(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const controls = event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
  const first = controls[0];
  const last = controls[controls.length - 1];
  const next = event.shiftKey && document.activeElement === first ? last
    : !event.shiftKey && document.activeElement === last ? first : undefined;
  if (next) {
    event.preventDefault();
    next.focus();
  }
}

export function StoreComingSoonModal({ closing, onDismiss, onNotify, onDismissed }: StoreComingSoonModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scrollPosition = useRef({ left: 0, top: 0 });
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    scrollPosition.current = { left: window.scrollX, top: window.scrollY };
    const root = document.documentElement;
    // Preserve the content width without changing the viewport units used by the landing page.
    root.style.setProperty("--store-scrollbar-width", `${window.innerWidth - root.clientWidth}px`);
    element.showModal();
    return () => {
      if (element.open) element.close();
      root.style.removeProperty("--store-scrollbar-width");
    };
  }, []);

  const finishDismissal = useCallback(() => {
    dialog.current?.close();
    const { left, top } = scrollPosition.current;
    if (window.scrollX !== left || window.scrollY !== top) {
      window.scrollTo({ left, top, behavior: "instant" });
    }
    onDismissed();
  }, [onDismissed]);

  useModalAnimation(dialog, closing, finishDismissal);

  return (
    <dialog
      ref={dialog}
      id={storeComingSoon.id}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      aria-modal="true"
      className={styles.dialog}
      onCancel={(event) => { event.preventDefault(); onDismiss(); }}
      onKeyDown={trapTab}
    >
      <ModalBackdrop onDismiss={onDismiss} />
      <div data-modal-panel className="relative w-[calc(100%-1.5rem)] max-w-[62.5rem] bg-white text-black md:w-[calc(100%-3rem)]">
        <button
          type="button"
          aria-label={storeComingSoon.close}
          onClick={onDismiss}
          className="absolute top-2 right-2 z-10 grid size-11 cursor-pointer place-items-center bg-white text-black hover:text-burgundy focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-burgundy md:top-3 md:right-3"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <div data-modal-scroll className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain md:max-h-[calc(100dvh-3rem)]">
          <div className="grid md:min-h-[31rem] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <ModalImage />
            <ModalContent titleId={titleId} descriptionId={descriptionId} onDismiss={onDismiss} onNotify={onNotify} />
          </div>
        </div>
      </div>
    </dialog>
  );
}
