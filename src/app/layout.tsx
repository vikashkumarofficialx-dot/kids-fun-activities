import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Fraunces, Noto_Sans_Devanagari } from "next/font/google";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LanguageProvider } from "@/context/LanguageContext";
import { ProgressProvider } from "@/context/ProgressContext";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["600", "700"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kidsfunactivities.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kids Fun Activities — India's Everyday Kids Activity Platform",
    template: "%s | Kids Fun Activities",
  },
  description:
    "Discover daily screen-free kids activities using everyday Indian household items — plus calm Hindi & English mini games, Indian festival crafts, and printable A4 worksheets for ages 4–8.",
  keywords: [
    "kids activities India",
    "screen free activities for kids",
    "Hindi English kids learning",
    "printable worksheets India",
    "daily kids activities 4-8 years",
    "Indian festival crafts for kids",
  ],
  openGraph: {
    title: "Kids Fun Activities — Play • Learn • Create • Explore",
    description:
      "हर दिन कुछ नया सीखो, खेलो और बनाओ! Daily offline activities, smart finder, calm mini games & printable A4 worksheets for Indian families.",
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    siteName: "Kids Fun Activities",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF6EE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} ${notoDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased">
        <LanguageProvider>
          <ProgressProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <MobileBottomNav />
          </ProgressProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
