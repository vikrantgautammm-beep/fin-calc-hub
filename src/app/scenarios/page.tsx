import type { Metadata } from "next";
import Link from "next/link";
import { SCENARIOS } from "@/data/scenarios";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Pre-Calculated SIP, Loan EMI & Compound Interest Scenarios | RupeeMetric",
  description:
    "Browse 56+ pre-calculated SIP return tables, Home & Personal Loan EMI schedules, and global compound interest projections.",
  alternates: { canonical: "/scenarios" },
};

export default function ScenariosIndexPage() {
  const sips = SCENARIOS.filter((s) => s.type === "sip");
  const emis = SCENARIOS.filter((s) => s.type === "emi");
  const compounds = SCENARIOS.filter((s) => s.type === "compound");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Pre-Calculated Financial Scenarios ({SCENARIOS.length})
        </h1>
        <p className="text-sm text-slate-600">
          Click any scenario below to view exact maturity totals, interest costs,
          year-by-year tables, and customize the numbers live.
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">SIP Investment Scenarios</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {sips.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-400 hover:text-emerald-700"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Loan &amp; Home EMI Scenarios</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {emis.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-400 hover:text-emerald-700"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Global USD Compounding Scenarios</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {compounds.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-400 hover:text-emerald-700"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
