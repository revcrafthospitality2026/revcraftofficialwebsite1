import ScrollDiamond from "@/app/components/ScrollDiamond";
import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "../globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ChatAgent from "../components/ChatAgent";
import ContactDock from "../components/ContactButtons";

import { SITE_URL } from "@/lib/site.mjs";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RevCraft Hospitality",
    template: "%s | RevCraft Hospitality",
  },
  alternates: { canonical: "/solutions" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f241c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="font-body antialiased pb-16 lg:pb-0">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollDiamond />
        <ChatAgent />
        <ContactDock />
      </body>
    </html>
  );
}
