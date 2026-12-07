import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/footer/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { Newsletter } from "@/components/sections/newsletter/Newsletter";

export const metadata: Metadata = {
  title: "Contact Us | Alheri Fashion",
  description: "Get in touch with Alheri Fashion by Email or WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <header>
        <AnnouncementBar />
        <Navbar />
      </header>
      <main>
        <ContactSection />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
