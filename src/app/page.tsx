import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { BrandSplash } from "@/components/layout/BrandSplash";
import { LandingEntrance } from "@/components/layout/LandingEntrance";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/footer/Footer";
import { StoreComingSoonProvider } from "@/components/modals/store-coming-soon/StoreComingSoonProvider";
import { BrandApproach } from "@/components/sections/approach/BrandApproach";
import { VideoCampaign } from "@/components/sections/campaign/VideoCampaign";
import { ClosingCTA } from "@/components/sections/closing-cta/ClosingCTA";
import { FashionCollections } from "@/components/sections/collections/FashionCollections";
import { WebsiteExperience } from "@/components/sections/experience/WebsiteExperience";
import { FAQ } from "@/components/sections/faq/FAQ";
import { FeaturedIntroduction } from "@/components/sections/featured/FeaturedIntroduction";
import { BrandAtAGlance } from "@/components/sections/glance/BrandAtAGlance";
import { Hero } from "@/components/sections/hero/Hero";
import { Newsletter } from "@/components/sections/newsletter/Newsletter";
import { BrandStory } from "@/components/sections/story/BrandStory";

export default function Home() {
  return (
    <>
      <BrandSplash />
      <StoreComingSoonProvider>
        <LandingEntrance>
          <>
            <AnnouncementBar />
            <Navbar />
          </>
          <main>
            <Hero />
            <FeaturedIntroduction />
            <FashionCollections />
            <BrandApproach />
            <BrandAtAGlance />
            <VideoCampaign />
            <WebsiteExperience />
            <BrandStory />
            <FAQ />
            <ClosingCTA />
            <Newsletter />
          </main>
          <Footer />
        </LandingEntrance>
      </StoreComingSoonProvider>
    </>
  );
}
