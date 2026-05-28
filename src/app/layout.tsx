import type { Metadata } from "next";
import { DM_Sans, Urbanist } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import SmoothScroll from "@/components/SmoothScroll";
import MagneticCursor from "@/components/MagneticCursor";
import Navbar from "./navbar";
import Footer from "./footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Yazid Martinez | Desarrollador Web Freelance",
    template: "%s | Yazid Martinez",
  },
  description:
    "Soy Yazid Martinez, desarrollador web freelance especializado en Next.js, TypeScript y Tailwind CSS. Creo sitios modernos, cinematográficos y de alto rendimiento.",
  keywords: [
    "Yazid Martinez", "desarrollador web", "next.js", "freelancer",
    "colombia", "landing page", "frontend", "react", "typescript",
    "tailwind css", "barranquilla",
  ],
  metadataBase: new URL("https://portafolio.vercel.app"),
  openGraph: {
    title: "Yazid Martinez | Desarrollador Web Freelance",
    description:
      "Desarrollador web freelance especializado en Next.js, TypeScript y Tailwind CSS. Creo experiencias digitales cinematográficas.",
    url: "https://portafolio.vercel.app",
    siteName: "Yazid Martinez",
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yazid Martinez | Desarrollador Web Freelance",
    description:
      "Desarrollador web freelance especializado en Next.js, TypeScript y Tailwind CSS.",
  },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${urbanist.variable} antialiased`}>
      <body>
        <I18nProvider>
          <MagneticCursor />
          <Navbar />
          <SmoothScroll>
            {children}
          </SmoothScroll>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
