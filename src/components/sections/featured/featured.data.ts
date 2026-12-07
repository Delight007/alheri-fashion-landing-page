export const featuredIntro = {
  heading: "MORE THAN WHAT YOU WEAR.",
  description: "A first look at who we are, what we bring to your wardrobe and the Alheri experience taking shape.",
};

export interface FeaturedImage {
  src: string;
  alt: string;
  position: string;
}

interface FeaturedStory {
  label: string;
  heading: string;
  description: string;
  variant: "neutral" | "burgundy";
  image: FeaturedImage;
}

export const featuredCards: readonly FeaturedStory[] = [
  {
    label: "WHO WE ARE",
    heading: "CLOTHING THAT SPEAKS YOUR STYLE.",
    description: "A fashion destination for men and women who value comfort, confidence and self-expression.",
    variant: "neutral",
    image: {
      src: "/media/featured/who-we-are.jpg",
      alt: "Model wearing a black jacket with cream geometric patterns",
      position: "50% 50%",
    },
  },
  {
    label: "WHAT WE DO",
    heading: "MADE FOR EVERY MOMENT.",
    description: "We bring contemporary fashion and versatile everyday essentials together in one place.",
    variant: "burgundy",
    image: {
      src: "/media/featured/what-we-do.jpg",
      alt: "Yellow and sage patterned coat and trousers styled with a black top",
      position: "50% 50%",
    },
  },
  {
    label: "WHAT'S COMING",
    heading: "YOUR NEXT STYLE DESTINATION.",
    description: "Explore collections, discover new looks and get to know Alheri through our upcoming website.",
    variant: "neutral",
    image: {
      src: "/media/featured/whats-coming.jpg",
      alt: "Two models in teal and white shirts standing in front of a roller shutter",
      position: "50% 50%",
    },
  },
];
