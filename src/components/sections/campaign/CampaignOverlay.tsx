import styles from "./campaign.module.css";

export function CampaignOverlay() {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${styles.overlay}`} />;
}
