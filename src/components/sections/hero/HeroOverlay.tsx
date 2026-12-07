import styles from "./hero.module.css";

export function HeroOverlay() {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${styles.overlay}`} />;
}
