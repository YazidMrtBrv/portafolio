import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar";
import Footer from "./footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Yazid Martinez | Desarrollador Web Freelance",
    template: "%s | Yazid Martinez",
  },
  description:
    "Soy Yazid Martinez, desarrollador web freelance especializado en Next.js, TypeScript y Tailwind CSS. Creo sitios modernos, cinematográficos y de alto rendimiento.",
  keywords: [
    "Yazid Martinez",
    "desarrollador web",
    "next.js",
    "freelancer",
    "colombia",
    "landing page",
    "sitio web corporativo",
    "frontend",
    "react",
    "typescript",
    "tailwind css",
    "barranquilla",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#f5f5f5]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
