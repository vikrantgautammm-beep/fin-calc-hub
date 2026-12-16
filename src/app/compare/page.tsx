import type { Metadata } from "next";
import Link from "next/link";
import { COMPARISONS } from "@/data/comparisons";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Financial Comparisons — SIP vs FD, ETFs, Loans & Tax Regimes | RupeeMetric",
  description:
    "Unbiased side-by-side comparisons of popular investments, loans, tax regimes, and career income models.",
  alternates: { canonical: "/compare" },
};

export default function CompareIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Side-by-Side Financial Comparisons
        </h1>
        <p className="text-sm text-slate-600">
          Clear breakdowns across returns, risk, taxation, and practical use-cases.
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <div className="grid gap-5 sm:grid-cols-2">
        {COMPARISONS.map((cmp) => (
          <Link
            key={cmp.slug}
            href={`/compare/${cmp.slug}`}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition-colors"
          >
            <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
              {cmp.category}
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900">{cmp.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{cmp.summary}</p>
            <span className="mt-4 inline-block text-xs font-semibold text-emerald-700">
              Read full comparison →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
