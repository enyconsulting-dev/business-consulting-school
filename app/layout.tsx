import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Business Consulting School",
    default: "Business Consulting School - Executive Mentorship",
  },
  description:
    "Transition from executive leadership to a six or seven-figure independent consultant. Join the elite network of executives building high-profit practices.",
  keywords: [
    "consulting",
    "mentorship",
    "executive coaching",
    "business school",
    "career transition",
  ],
  openGraph: {
    title: "Business Consulting School",
    description:
      "Transition from executive leadership to a six or seven-figure independent consultant.",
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
    <html lang="en" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${manrope.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
