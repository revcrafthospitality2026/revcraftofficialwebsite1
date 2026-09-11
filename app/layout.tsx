import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatAgent from "./components/ChatAgent";
import ContactDock from "./components/ContactButtons";

const SITE_URL = "https://www.revcrafthospitality.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RevCraft Hospitality | Hospitality Technology, OTA & AI Automation",
    template: "%s | RevCraft Hospitality",
  },
  description:
    "RevCraft Hospitality helps hotels and resorts improve OTA management, channel distribution, guest communication, AI review management, automation and digital hospitality operations.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "RevCraft Hospitality",
    title: "RevCraft Hospitality | Hospitality Technology, OTA & AI Automation",
    description:
      "RevCraft Hospitality helps hotels and resorts improve OTA management, channel distribution, guest communication, AI review management, automation and digital hospitality operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RevCraft Hospitality | Hospitality Technology, OTA & AI Automation",
    description:
      "RevCraft Hospitality helps hotels and resorts improve OTA management, channel distribution, guest communication, AI review management, automation and digital hospitality operations.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0f241c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased pb-16 lg:pb-0">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatAgent />
        <ContactDock />
      </body>
    </html>
  );
}
