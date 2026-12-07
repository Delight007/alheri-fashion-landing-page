import styles from "./modal.module.css";

export function ModalBackdrop({ onDismiss }: { onDismiss: () => void }) {
  return <div data-modal-backdrop aria-hidden="true" className={styles.backdrop} onClick={onDismiss} />;
}
