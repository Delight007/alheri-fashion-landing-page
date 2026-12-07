# Alheri animation guide

The Immersive Hero entrance is specified in Phase 01. Subsequent section motion remains pending approval. The two campaign UI compositions document layout states only.

## Viewport animation standard

Use the shared AnimatedText component for section text reveals. Default to ScrollTrigger start `top 85%` and play once. Use manual mode when the text belongs to a section timeline. Keep text visible by default with JavaScript unavailable or reduced motion enabled. The hero entrance starts on viewport entry independently of video readiness.

## GSAP integration

- Use GSAP, ScrollTrigger and the official `@gsap/react` integration. Register plugins in the client-side animation layer and scope `useGSAP` to the owning section ref. Keep the section's content and reading order available from its server-rendered markup.
- Use `gsap.matchMedia()` for responsive and reduced-motion conditions. Revert it during teardown. Use `revertOnUpdate` where dependencies require rebuilding, and `contextSafe` for callbacks that create GSAP work after setup.
- Remove external listeners, observers and ticker callbacks in cleanup. Verify remounts and navigation avoid duplicate timelines or ScrollTriggers. Refresh ScrollTrigger when genuine layout changes alter measured geometry.
- Leave content readable before hydration and when scripts fail. Prefer transforms and opacity when they achieve the approved effect. Profile more expensive masks or pinned media on mobile when an effect calls for them.
- Keep native scrolling initially. Evaluate Lenis only for an approved experience. If introduced, wire one RAF driver to Lenis and keep ScrollTrigger updated from scroll events. Respect reduced motion and preserve keyboard scrolling, anchor navigation and browser restoration.

## Proposed media behavior

| Concern | Approach |
| --- | --- |
| Sources | Map stable hero and campaign IDs to separate video sources, posters and slot-specific crop data. |
| Markup | Render real HTML5 video with `playsInline`, an appropriate poster, and muted looping only when the approved background treatment calls for it. Keep heading and CTA markup independent of the video. |
| Loading | Prioritize the hero poster. Coordinate above-the-fold video startup with measured performance. Defer campaign source attachment until near the viewport or play intent, depending on approved behavior. Start with a conservative preload policy and test actual network requests. |
| Crop and fallback | Reserve media dimensions, use cover cropping with configurable focal positions, and keep the poster available when loading fails or autoplay is rejected. |
| Accessibility | Default to the still under reduced motion, clean up playback when preferences change, and give users an accessible way to pause persistent automatic motion. If campaign audio or visuals convey information, confirm accessible controls and caption or descriptive alternatives as appropriate. |
| GSAP ownership | Animate the section wrapper only after the transition is approved. Keep playback lifecycle in the media component and use readiness events if the approved sequence depends on a decoded frame. |

Verify poster-only behavior, autoplay restrictions, viewport visibility, focus access, responsive resizing and cleanup when implementation is authorized.
