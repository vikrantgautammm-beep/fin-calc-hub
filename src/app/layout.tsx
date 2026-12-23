import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { NewsTicker } from "@/components/NewsTicker";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Footer } from "@/components/Footer";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#065F46",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://rupeemetric.in"),
  title: {
    default: "RupeeMetric — Free Finance Calculators, SIP, EMI & Tax Comparisons",
    template: "%s",
  },
  description:
    "Precision interactive finance calculators (SIP, Home Loan EMI, Compound Interest, Freelance Rate, GST, YouTube Revenue), 56+ pre-calculated scenarios, and unbiased financial comparisons.",
  keywords: [
    "SIP calculator",
    "home loan EMI calculator",
    "compound interest calculator",
    "GST calculator",
    "freelance hourly rate calculator",
    "SIP vs FD",
    "RupeeMetric",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rupeemetric.in",
    siteName: "RupeeMetric",
    title: "RupeeMetric — Free Finance Calculators, SIP, EMI & Tax Comparisons",
    description:
      "Plan your investments, loans, and taxes in seconds with interactive calculators, 56+ pre-calculated scenarios, and side-by-side comparisons.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RupeeMetric — Free Finance Calculators & Comparisons",
    description:
      "Interactive SIP, EMI, Compound Interest, GST & Freelance calculators with year-by-year breakdowns.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "mSGBVl29JFseVMbVRtWBStlqYAs9AR5YWHCbLJXE_s8",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  other: {
    "google-adsense-account": "ca-pub-9563813871908908",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9563813871908908"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] text-slate-900 antialiased flex flex-col">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
        <Navbar />
        <NewsTicker />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBottomNav />
      </body>
    </html>
  );
}
