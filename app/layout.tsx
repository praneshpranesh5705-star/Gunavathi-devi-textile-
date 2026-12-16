import type { Metadata } from "next";
import "./globals.css";
import GunavathiChatbot from "@/components/GunavathiChatbot";
import WelcomeGate from "@/components/WelcomeGate";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gunavathi-devi-textiles.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gunavathi Devi Textiles | Beautiful Textiles, Thoughtfully Chosen",
    template: "%s | Gunavathi Devi Textiles",
  },
  description:
    "Discover name tapes, name ropes, design tapes and carefully selected textile products from Gunavathi Devi Textiles in Tamil Nadu. Enquire about products, pricing and availability.",
  keywords: [
    "Gunavathi Devi Textiles",
    "name tape",
    "name rope",
    "design tape",
    "textile products",
    "custom textile labels",
    "Tamil Nadu textiles",
  ],
  openGraph: {
    type: "website",
    siteName: "Gunavathi Devi Textiles",
    title: "Gunavathi Devi Textiles",
    description:
      "Beautiful textiles, thoughtfully chosen. Explore our collection and enquire about availability.",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><WelcomeGate>{children}<GunavathiChatbot /></WelcomeGate></body>
    </html>
  );
}
