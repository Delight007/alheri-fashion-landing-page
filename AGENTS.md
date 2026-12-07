# Alheri Fashion project instructions

Alheri Fashion is building a premium, editorial introduction ahead of its ecommerce launch. Phase 01 authorizes the announcement bar, navigation, and Immersive Hero. Wait for explicit instructions before beginning additional sections or applying new motion.

- Follow the completed Alheri UI exports in `design_references/` for layout, visual identity, and section composition. Use `refrence_1/` only for supplementary structural and component guidance. Keep undecided sections and behaviors pending.
- Preserve the supplied source files and asset directories and their names. When implementation is authorized, create web-serving derivatives or copies separately and point components at centrally configured logical media entries.
- Use Next.js App Router, TypeScript, Tailwind CSS, GSAP, ScrollTrigger and `@gsap/react`. Evaluate Lenis only where approved motion benefits from it. Use Lucide React and React Icons where needed. Three.js requires an approved 3D or WebGL use case.
- Follow the visual rules in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Check actual asset content and intended use in [ASSET_INVENTORY.md](ASSET_INVENTORY.md).
- Keep each landing-page section composed of small, independently maintainable files. Separate section composition, content and media configuration, reusable UI, playback, and animation hooks. Use Tailwind for ordinary styling and scoped CSS modules for complex masks and overlays.
- Compose the complete landing page at the root App Router route in `src/app/page.tsx`. Import and append each approved new section immediately after its predecessor. Preserve all previously implemented sections and connect every completed landing section to the root page. Verify the integrated root in the browser at http://localhost:3000/.
- Build semantic frontend sections and keep client components scoped to interactive behavior. Keep ecommerce, integrations, database, contact submission and subscription handling for later phases.
- Implement motion only after approval for the specific section. Follow [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md) for cleanup, reduced motion and media behavior.
- Preserve playback honesty. Use real HTML5 video for active playback. Keep posters as stills and avoid simulated play controls. Confirm final media and intended playback before release.
- Follow the section order, dependencies and verification criteria in [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md). Validate desktop reference fidelity, responsive crops, keyboard interaction and reduced-motion behavior when implementing.
