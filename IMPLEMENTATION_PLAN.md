# Alheri implementation plan

## Current state and readiness

The Next.js root route contains the unified prelaunch homepage from Navigation through Newsletter and Footer. The ecommerce Coming Soon dialog is shared by the homepage. The dedicated `/contact` route reuses the site shell, Newsletter, and Footer. Live contact destinations and the newsletter service remain pending.

## Proposed architecture

| Location | Responsibility |
| --- | --- |
| `src/app/` | App Router root layout, landing composition, global styles, font setup and metadata. |
| `src/components/layout/` | Announcement strip, site header and footer shell. |
| `src/components/sections/` | One component per approved section, with local client boundaries where necessary. |
| `src/components/ui/` | Shared containers, editorial links and controls, section headers and wordmark. |
| `src/components/media/` | Editorial image and HTML5 video primitives with accessible fallbacks. |
| `src/animation/` | Client-side GSAP registration and reusable conventions where more than one section needs them. |
| `src/hooks/` | Shared client lifecycle behavior, such as reduced-motion preference or media visibility, when reuse warrants it. |
| `src/config/` | Typed section content, navigation targets and media mappings. |
| `public/media/` | Web-serving copies or derivatives with stable logical paths, such as `/media/hero/poster.jpg` and `/media/campaign/background.mp4`. Preserve original files in place. |

Centralize colour, typography, spacing and gutter tokens in CSS custom properties and surface them through Tailwind. Keep editorial text editable as data or markup. Keep focal points, dimensions and alt text alongside logical media records. Use the HTML media primitive for video and Next.js image handling for editorial stills where appropriate.

## Dependencies when authorized

Use `next`, `react`, `react-dom`, TypeScript and the Tailwind CSS toolchain appropriate for the chosen Next.js setup. Use `gsap` for GSAP and ScrollTrigger, and `@gsap/react` for React integration. Use `lucide-react` for general icons and `react-icons` for approved brand marks when that need arises. Evaluate `lenis` against an approved scrolling requirement. Defer Three.js and backend dependencies.

## Section sequence

Paths in this table are relative to `design_references/`.

| Order | Section | Reference and implementation scope |
| --- | --- | --- |
| 01 | Navigation | `hero section.png`. Build the announcement, wordmark, primary links and Stay Updated CTA once authorized. Resolve mobile navigation and Contact routing. |
| 02 | Immersive Hero | `hero section.png` for the UI and `Immersive hero.png` for poster framing. Use the existing matching hero clip subject to confirmation. Validate mobile framing and category destinations. |
| 03 | Featured Introduction | `Featured introduction.png`. Build the three editorial panels, alternating surfaces and three aligned image slots. |
| 04 | Fashion Collections | `Fashion collections.png`. Map four portrait cards and preview links. Confirm their destinations for the prelaunch site. |
| 05 | Brand Approach | `Brand approach.png`. Use a burgundy full-width section with four values and thin rules. |
| 06 | Brand at a Glance | `Brand at a glance.png`. Use the compact strip of four qualitative labels and supporting copy. |
| 07 | Video Campaign | `Video campaign.png`, `Video campaign in.png` and `Campaign film poster.png`. Confirm approved initial state, final clip and playback before wiring transitions. |
| 08 | Website Experience Guide | `Website experience guide.png`. Recreate the designed preview composition and four steps using live markup and the matching photograph. |
| 09 | Brand Story | `Brand story.png`. Recreate the two-column editorial layout after confirming the matching portrait and CTA destination. |
| 10 | Frequently Asked Questions | Phase 09 replaces the proposed Latest Insights / Beyond the Wardrobe section with the FAQ immediately after Brand Story. Render the seven-question accordion at #faq on the root page. |
| 11 | Closing CTA | Phase 10 adds the burgundy editorial CTA after the FAQ. Explore Our Store opens the shared ecommerce Coming Soon dialog. Contact Us links to `/contact`. |
| 12 | Newsletter | `Newsletter and footer.png`. The frontend form validates email and displays service availability. Stay Updated, the relevant FAQ answers, and the store dialog's Notify Me action connect to this section. |
| 13 | Footer | `Newsletter and footer.png`. The black layout uses the official muted-grey wordmark, prelaunch links, vertical social marks, and centred legal information. |

## FAQ destinations

- The FAQ Contact CTA points to `/contact`.
- Newsletter references in the launch and updates answers link to `#newsletter`.
- The footer FAQ link points to `#faq`.

## Store preview destination

- Share one Coming Soon dialog through `StoreComingSoonProvider` and use `useOpenStore` for approved store entry points.
- Notify Me closes the modal, restores scrolling, and takes focus to the newsletter email field using `src/config/newsletter.ts`.

## Pending destinations and services

- Set `NEXT_PUBLIC_ALHERI_CONTACT_EMAIL` and `NEXT_PUBLIC_ALHERI_WHATSAPP_NUMBER` to the confirmed public business destinations, then rebuild. The WhatsApp number must include its country code. With configuration present, the form prepares a draft for the visitor to review and send.
- Confirm a Help & Information destination and the official social account URLs.
- Supply the Privacy Policy, Terms and Conditions, and the destination or control for Your Privacy Choices.
- Connect the newsletter to an approved subscription service and define its delivery, consent and unsubscribe handling before enabling sign-ups.

## Review items and implementation checks

- Confirm existing MP4s versus final cuts, respective playback intent, crop targets and source approval. Approve animations section by section.
- Confirm the Brand Story portrait and publication rights for editorial assets.
- Confirm mobile compositions, breakpoints, navigation behavior, link destinations, footer/legal copy, and whether Contact is in scope.
- At the first implementation review, compare navigation and hero against the desktop export and check keyboard operation, responsive cropping, poster fallback and reduced motion. At later reviews, check section order, reading flow, image crops, layout stability and media loading.
