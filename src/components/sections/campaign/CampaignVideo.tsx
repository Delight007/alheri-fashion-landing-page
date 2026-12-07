import Image from "next/image";
import { campaign } from "./campaign.data";
import styles from "./campaign.module.css";
import { useCampaignPlayback } from "./useCampaignPlayback";

export function CampaignVideo() {
  const { video, reduced, sourceReady, playing, failed, hasPlayed, togglePlayback } = useCampaignPlayback();
  const { media } = campaign;

  return (
    <>
      <div data-campaign-media className={`pointer-events-none absolute inset-0 ${styles.media}`}>
        <Image fill src={media.poster} alt="" sizes="(min-width: 1920px) 1712px, 90vw"
          className="object-cover" style={{ objectPosition: media.objectPosition }} />
        <video
          ref={video}
          aria-hidden="true"
          src={sourceReady ? media.video : undefined}
          poster={media.poster}
          className={`absolute inset-0 size-full object-cover ${reduced || failed || !hasPlayed ? "invisible" : ""}`}
          style={{ objectPosition: media.objectPosition }}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload={sourceReady ? "auto" : "none"}
        />
      </div>
      {sourceReady && !reduced && !failed && (
        <button type="button" onClick={togglePlayback}
          aria-label={playing ? "Pause campaign video" : "Play campaign video"}
          className="absolute top-2 right-2 z-10 grid size-11 place-items-center bg-black/55 text-white hover:bg-black/80 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
            {playing ? <path d="M3 2h3v12H3zm7 0h3v12h-3z" /> : <path d="m4 2 10 6-10 6z" />}
          </svg>
        </button>
      )}
    </>
  );
}
