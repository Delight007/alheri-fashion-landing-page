import { Container } from "@/components/ui/Container";
import { HeroContent } from "./HeroContent";
import { HeroOverlay } from "./HeroOverlay";
import { HeroTabs } from "./HeroTabs";
import { HeroVideo } from "./HeroVideo";
import { heroMedia } from "./hero.data";


export function Hero() {



  return (
    <section
      data-hero-section
      aria-label="Alheri Fashion introduction"
      className="relative isolate flex min-h-[max(650px,100svh)] bg-[#443024] text-white sm:min-h-[clamp(620px,51.56vw,990px)]"
    >
      <div data-hero="background" className="absolute inset-0">
        <HeroVideo {...heroMedia} overlay={<HeroOverlay />} />
      </div>
      <Container className="relative flex flex-col justify-end gap-16 pt-[clamp(5rem,10vw,10.125rem)] pb-[clamp(1.5rem,3.33vw,4rem)] sm:justify-between">
        <HeroContent />
        <HeroTabs />
      </Container>
    </section>
  );
}
