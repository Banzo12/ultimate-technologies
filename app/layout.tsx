import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: `${site.name} | Websites, Apps, AI and Software`,
  description: "Ultimate Technologies builds websites, mobile apps, AI solutions, custom software, business automation and social media management that help businesses grow.",
  openGraph: { title: site.name, description: site.slogan, type: "website" },
};
export const viewport: Viewport = { themeColor: "#04060c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body><Navbar />{children}<Footer /></body>
    </html>
  );
}
