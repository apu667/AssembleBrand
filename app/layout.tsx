import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import TawkToChat from "@/components/TawkToChat";
import MotionSystem from "@/components/MotionSystem";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://assemblebrand.com"),
  title: {
    default: "Social Media Management & Landing Pages | AssembleBrand",
    template: "%s | AssembleBrand",
  },
  alternates: { canonical: "/" },
  description:
    "AssembleBrand helps businesses build a stronger online presence with professional content, strategic social media management, and beautifully designed landing pages. Clear monthly plans from $199.",
  keywords: [
    "Social Media Management", "Content Creation", "Content Strategy", "Social Media Agency",
    "Landing Page Development", "Digital Growth Agency",
  ],
  openGraph: {
    type: "website",
    siteName: "AssembleBrand",
    title: "Social Media Management & Landing Pages | AssembleBrand",
    description: "Professional content, strategic social media management, and beautifully designed landing pages. Clear monthly plans from $199.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Management & Landing Pages | AssembleBrand",
    description: "Professional content, strategic social media management, and beautifully designed landing pages. Clear monthly plans from $199.",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-body)]">
        <MotionSystem />
        {children}
        <TawkToChat />
      </body>
    </html>
  );
}
