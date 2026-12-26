import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Personal Finance Guides — Tax, SIPs, Home Loans & Freelancing | RupeeMetric",
  description:
    "Clear, actionable guides on closing home loans early, New vs Old tax regime, SIP strategies, and creator pricing.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
          {GUIDES.length} Editorial Playbooks
        </p>
        <h1 className="font-display text-3xl sm:text-4xl text-slate-950">
          Practical Money &amp; Tax Playbooks
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          Original long-form guides with comparison tables, real-world INR math, FAQs, and
          linked interactive calculators.
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm hover:border-emerald-700 transition-all"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="text-emerald-800 uppercase tracking-wider">{g.category}</span>
                <span className="text-slate-400">{g.readTime}</span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-slate-950 group-hover:text-emerald-800">
                {g.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{g.intro}</p>
            </div>
            <span className="mt-5 text-xs font-semibold text-emerald-800">
              Read guide →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
