import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { newsletterDestination } from "@/config/newsletter";
import { MobileNavigation } from "./MobileNavigation";
import { NavigationLinks } from "./NavigationLinks";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white text-black">
      <div className="px-[clamp(1rem,2.08vw,2.5rem)]">
        <div className="mx-auto flex min-h-[4.75rem] max-w-[1920px] items-center justify-between gap-3 md:grid md:min-h-[clamp(4.75rem,7vw,6.5rem)] md:grid-cols-[1fr_auto_1fr]">
          <Link href="/#top" aria-label="Alheri Fashion home" data-header-reveal className="w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy">
            <Image src="/media/brand/alheri.png" alt="" width={188} height={29} className="h-auto w-[clamp(6.5rem,9.8vw,11.75rem)]" unoptimized />
          </Link>
          <nav data-header-reveal aria-label="Main navigation" className="hidden md:block">
            <NavigationLinks className="flex items-center gap-[clamp(0.75rem,2vw,2.5rem)] font-display text-[clamp(0.75rem,1vw,1rem)] font-bold whitespace-nowrap uppercase tracking-[0.12em]" />
          </nav>
          <div className="flex items-center gap-2 md:justify-self-end">
            <div data-header-reveal className="hidden md:block">
              <Button href={newsletterDestination.href} variant="burgundy" showArrow>Stay Updated</Button>
            </div>
            <MobileNavigation />
          </div>
        </div>
      </div>
    </header>
  );
}
