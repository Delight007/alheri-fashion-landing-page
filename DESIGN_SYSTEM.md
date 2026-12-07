# Alheri design system

## Reference baseline

The supplied landing designs are 1920 px wide desktop exports. Their editorial compositions combine bold condensed headings, high-contrast colour panels, generous outer margins, aligned rows and fashion imagery. Use the exports to judge composition and visual hierarchy. Exact production tokens, responsive behavior and font weight settings remain to be validated during implementation.

| Token | Value | Observed application |
| --- | --- | --- |
| Burgundy | `#880020` | Full-width Brand Approach, middle introduction panel, editorial CTAs and accent text |
| Black | `#000000` | Footer and newsletter, top announcement strip, display text on white |
| White | `#FFFFFF` | Main canvas, navigation, reversed headings and alternate CTAs |
| Neutral grey | `#EAEBEF` | Outer introduction card backgrounds |

The four values were verified by sampling flat regions of the primary exports. Use colour roles through shared CSS custom properties. Evaluate supporting text and overlays for contrast with their actual background.

## Type and wordmark

- Use Barlow Condensed for headings, navigation, statistics and editorial CTA labels. The references show bold uppercase display text, compact labels and intentional line breaks. Keep heading levels semantic.
- Use Manrope for supporting descriptions, body copy, form elements and functional controls. Maintain legibility as supporting text reflows.
- Use the supplied geometric Alheri wordmark with its native proportions. The header uses a black wordmark and the footer shows a light wordmark. The supplied logo files include transparent black and burgundy variants. Confirm a light source or approve a derivative for the footer.

## Controls, spacing and composition

- Keep buttons sharp and rectangular. Editorial calls to action pair uppercase labels with a thin horizontal arrow. The older component sheets show white, burgundy and black variants. Use links for navigation and buttons for actions. Keep visible focus states and give icon-only controls accessible names.
- Retain the lead-in layouts and align content to shared gutters across sections. At desktop, preserve the three-column introduction, four-column collections and value rows, and two-column guide and story. Use hairline dividers where the exports show them.
- Preserve photographic scale and hierarchy. The hero spans the width below the header, the campaign sits inside white page gutters, and editorial photography uses consistent image slots with individually tuned crops.
- Carry the existing announcement strip, white header, black newsletter and footer, grouped footer links, and compact social icons into their respective sections when approved.

## Responsive standards for implementation

No mobile or tablet references were supplied. Start with fluid gutters, spacing and type, then select content-driven breakpoints after checking the desktop composition. Let card grids reflow progressively, stack paired image-and-copy sections in logical reading order, and match equal-height rows only where content permits. Preserve face and garment visibility with per-slot focal positions. Confirm small-screen navigation, hero composition, category links, newsletter and footer arrangement before finalizing those layouts.
