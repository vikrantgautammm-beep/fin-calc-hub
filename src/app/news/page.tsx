import type { Metadata } from "next";
import Link from "next/link";
import { LiveNewsFeed } from "@/components/LiveNewsFeed";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Live India Finance News — RBI, FD Rates, Markets & Tax Updates | RupeeMetric",
  description:
    "Stay updated with live Indian personal finance headlines covering RBI repo rates, FD interest rates, home loans, mutual fund SIPs, Sensex, Nifty, and income tax news.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: "Live India Finance News | RupeeMetric",
    description:
      "Real-time headlines on RBI policy, FD interest rates, SIPs, stock markets, and tax updates.",
    url: "https://rupeemetric.in/news",
    type: "website",
  },
};

export default function NewsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rupeemetric.in" },
      { "@type": "ListItem", position: 2, name: "Live Finance News", item: "https://rupeemetric.in/news" },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Live India Finance News — RupeeMetric",
    url: "https://rupeemetric.in/news",
    inLanguage: "en-IN",
    description:
      "Real-time headlines covering Indian stock markets, mutual fund SIPs, RBI repo rates, bank FD rates, home loans, and income tax updates.",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <nav className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">Live Finance News</span>
      </nav>

      <header className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Auto-Updated Every 60 Seconds · Latest First
        </span>
        <h1 className="font-display text-3xl sm:text-4xl text-slate-950">
          Live India Finance News
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Real-time headlines on RBI policy, FD &amp; home loan rates, mutual fund SIPs,
          markets, and income tax — curated directly from trusted publishers.
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <LiveNewsFeed />

      <section className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Turn News into Numbers
          </p>
          <p className="text-sm font-semibold text-slate-900 mt-0.5">
            Rate change announced? Calculate your updated EMI, FD maturity, or tax instantly.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/calculators/fd-calculator"
            className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            FD Calculator
          </Link>
          <Link
            href="/calculators/emi-calculator"
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400"
          >
            EMI Calculator
          </Link>
          <Link
            href="/calculators/sip-calculator"
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400"
          >
            SIP Calculator
          </Link>
        </div>
      </section>

      <p className="text-[11px] text-slate-400 text-center">
        Headlines are aggregated via public RSS feeds and link directly to the original publishers. RupeeMetric does not host or reproduce third-party articles.
      </p>
    </div>
  );
}
