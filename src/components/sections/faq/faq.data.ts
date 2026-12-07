import { contactHref } from "@/config/contact";

export interface FAQEntry {
  id: string;
  question: string;
  answer: string;
  newsletterLink?: string;
}

export const faq: {
  eyebrow: string;
  heading: readonly string[];
  description: string;
  contactPrompt: string;
  contact: { label: string; href?: string };
  entries: readonly FAQEntry[];
} = {
  eyebrow: "GOOD TO KNOW",
  heading: ["YOUR QUESTIONS.", "OUR ANSWERS."],
  description: "Everything you need to know about Alheri Fashion and the online experience we're creating for you.",
  contactPrompt: "Still have a question?",
  contact: { label: "CONTACT US", href: contactHref },
  entries: [
    {
      id: "about",
      question: "What is Alheri Fashion?",
      answer: "Alheri Fashion is a contemporary fashion destination for men and women, bringing together everyday essentials, expressive pieces and styles for different occasions.",
    },
    {
      id: "launch",
      question: "When will the Alheri website launch?",
      newsletterLink: "Subscribe to our newsletter",
      answer: "Our online store is currently in development. Subscribe to our newsletter to receive updates and be among the first to know when we launch.",
    },
    {
      id: "collections",
      question: "What types of clothing will be available?",
      answer: "Our collections will feature menswear, womenswear, casual and everyday clothing, office wear and styles for special occasions.",
    },
    {
      id: "shopping",
      question: "Can I shop directly from this landing page?",
      answer: "This page introduces Alheri Fashion and previews our upcoming website. Online shopping will become available when the full ecommerce website launches.",
    },
    {
      id: "navigation",
      question: "How will I navigate the new website?",
      answer: "You'll be able to explore clothing categories, discover individual pieces, view product information and find styles that suit your preferences.",
    },
    {
      id: "updates",
      question: "How can I stay updated about the launch?",
      newsletterLink: "Subscribe to our newsletter",
      answer: "Subscribe to our newsletter to receive launch announcements, collection updates and news from Alheri Fashion.",
    },
    {
      id: "contact",
      question: "How can I contact Alheri Fashion?",
      answer: "You can reach out through our contact section for general enquiries and information about the upcoming website.",
    },
  ],
};
