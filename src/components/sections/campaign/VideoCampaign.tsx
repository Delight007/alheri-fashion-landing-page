"use client";

import { useRef } from "react";
import { CampaignStage } from "./CampaignStage";
import { useCampaignAnimation } from "./useCampaignAnimation";

export function VideoCampaign() {
  const stage = useRef<HTMLElement>(null);
  useCampaignAnimation(stage);

  return <CampaignStage stage={stage} />;
}
