import type { Metadata } from "next";
import { Playfair_Display, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExitPopup } from "@/components/ExitPopup";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "700"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Business Consulting School",
    default:
      "Business Consulting School | Turn Expertise Into Consulting Revenue",
  },
  description:
    "Build a six-figure consulting practice. Frameworks, templates, coaching. From employee to consultant.",
  keywords: [
    "business consulting",
    "consulting school",
    "consulting training",
    "six-figure consulting",
    "Eno Eka",
    "ENY Consulting",
    "consulting practice",
    "consulting business",
  ],
  openGraph: {
    title: "Business Consulting School | Turn Expertise Into Consulting Revenue",
    description:
      "Build a six-figure consulting practice. Frameworks, templates, coaching. From employee to consultant.",
    type: "website",
    locale: "en_US",
    siteName: "Business Consulting School",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sora.variable}`}>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
        <ExitPopup />
      </body>
    </html>
  );
}
