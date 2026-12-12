import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SoundToggle from "@/components/SoundToggle";
import { LocaleProvider } from "@/components/Locale";
import GrainFilter from "@/components/GrainFilter";

const archivo = Archivo({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-archivo" });

const indexierung = process.env.NEXT_PUBLIC_INDEXIERUNG === "1";

// Adresse der Live-Seite (für Link-Vorschauen). Kann per NEXT_PUBLIC_SITE_URL überschrieben werden.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://venyou-event.com";
const description = "Driven by sound. Connected by people. House-Events von VENYOU in Wien und Deutschland.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "VENYOU",
  description,
  // Vorschaubild für geteilte Links: src/app/opengraph-image.jpg
  openGraph: { title: "VENYOU", description, siteName: "VENYOU", type: "website", locale: "de_DE" },
  twitter: { card: "summary_large_image", title: "VENYOU", description },
  robots: indexierung ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={archivo.variable}>
      <body className="font-sans">
        <GrainFilter />
        <LocaleProvider>
          <SmoothScroll>
            <Header />
            {children}
            <Footer />
            <SoundToggle />
          </SmoothScroll>
        </LocaleProvider>
      </body>
    </html>
  );
}
