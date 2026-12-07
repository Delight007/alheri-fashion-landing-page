import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BrandSplash } from "@/components/layout/BrandSplash";
import { WhatsAppShortcut } from "@/components/layout/WhatsAppShortcut";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alheri Fashion",
  description: "Contemporary fashion. Everyday confidence.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <BrandSplash />
        <WhatsAppShortcut />
      </body>
    </html>
  );
}
