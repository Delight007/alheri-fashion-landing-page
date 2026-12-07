export const collectionsIntro = {
  eyebrow: "THE COLLECTIONS",
  heading: ["DIFFERENT LOOKS.", "ONE ALHERI."],
  description: "From relaxed everyday outfits to expressive statement pieces, discover the styles that will shape your Alheri wardrobe.",
  previewLabel: "COLLECTION PREVIEW",
};

export interface CollectionPhoto {
  src: string;
  alt: string;
  position: string;
}

export interface Collection {
  heading: string;
  description: string;
  image: CollectionPhoto;
  href?: string;
}

export const collections: readonly Collection[] = [
  {
    heading: "OFFICE WEAR, REDEFINED",
    description: "Discover elegant blouses, tailored trousers, corporate shirts, and sophisticated outfits designed for your working wardrobe.",
    image: {
      src: "/media/featured/who-we-are.jpg",
      alt: "Woman in a black blazer with beige geometric patterns",
      position: "50% 55%",
    },
  },
  {
    heading: "STYLE HAS NO LIMITS",
    description: "Find versatile shirts, relaxed fits, and timeless pieces that bring effortless style to any wardrobe.",
    image: {
      src: "/media/collections/style-has-no-limits.jpg",
      alt: "Model in sunglasses and a gold and black tailored outfit against an olive backdrop",
      position: "50% 50%",
    },
  },
  {
    heading: "EVERYDAY ESSENTIALS",
    description: "Explore relaxed baggy trousers, casual shirts, versatile separates, and easy everyday styles.",
    image: {
      src: "/media/collections/everyday-essentials.jpg",
      alt: "Two models in relaxed neutral shirts under palms",
      position: "50% 50%",
    },
  },
  {
    heading: "EVERY OCCASION, YOUR STYLE",
    description: "Discover statement outfits for dates, celebrations, ceremonies, and special moments worth dressing for.",
    image: {
      src: "/media/collections/every-occasion.jpg",
      alt: "Woman in a brown dress, orange headwrap and patterned outer garment",
      position: "50% 21.5%",
    },
  },
];
