interface HeroDestination {
  label: string;
  href?: string;
}

export interface HeroCategory extends HeroDestination {
  id: string;
}

export const heroContent: {
  eyebrow: string;
  headline: readonly string[];
  description: readonly string[];
  cta: HeroDestination;
  categories: readonly HeroCategory[];
} = {
  eyebrow: "WELCOME TO ALHERI FASHION",
  headline: ["YOUR STYLE.", "YOUR STATEMENT."],
  description: ["Contemporary fashion. Everyday confidence.", "Discover clothing that feels like you."],
  cta: { label: "MEET ALHERI", href: "#about-alheri" },
  categories: [
    { id: "women", label: "WOMEN" },
    { id: "men", label: "MEN" },
    { id: "casual", label: "CASUAL & EVERYDAY" },
  ],
};

export interface HeroMediaConfig {
  poster: string;
  video?: string;
  position: { wide: string; narrow: string };
}

export const heroMedia: HeroMediaConfig = {
  poster: "/media/hero/forward-reverse-poster.webp",
  video: process.env.NEXT_PUBLIC_ALHERI_HERO_VIDEO || "/media/hero/forward-reverse.mp4",
  position: { wide: "50% 50%", narrow: "50% 38%" },
};
