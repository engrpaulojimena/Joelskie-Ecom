import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.joelski.example"),
  title: {
    default: "Joelski Computer Trading | Build Without Limits",
    template: "%s | Joelski Computer Trading",
  },
  description:
    "Genuine PC parts and pre-built gaming rigs - processors, graphics cards, motherboards, storage, and more. Fast nationwide shipping, real warranty support.",
  keywords: [
    "PC parts Philippines",
    "graphics card",
    "gaming PC builder",
    "Joelski Computer Trading",
    "motherboard",
    "SSD",
    "power supply",
  ],
  openGraph: {
    title: "Joelski Computer Trading | Build Without Limits",
    description:
      "Genuine PC parts and pre-built gaming rigs with real warranty support and fast nationwide shipping.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Header />
        <NavBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
