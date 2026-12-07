import type { RefObject } from "react";
import { CampaignContent } from "./CampaignContent";
import { CampaignOverlay } from "./CampaignOverlay";
import { CampaignVideo } from "./CampaignVideo";
import styles from "./campaign.module.css";

export function CampaignStage({ stage }: { stage: RefObject<HTMLElement | null> }) {
  return (
    <section ref={stage} aria-label="Video campaign" className={`relative isolate overflow-hidden bg-white ${styles.stage}`}>
      <div data-campaign-frame className={`absolute inset-0 m-auto isolate overflow-hidden bg-black text-white ${styles.frame}`}>
        <CampaignVideo />
        <CampaignOverlay />
        <CampaignContent />
      </div>
    </section>
  );
}
