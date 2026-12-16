import type { Metadata } from "next";
import Link from "next/link";
import { SCENARIOS } from "@/data/scenarios";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Pre-Calculated SIP, Bank EMI, Lump Sum & FD Scenarios | RupeeMetric",
  description:
    "Browse 200+ pre-calculated SIP return tables, SBI/HDFC/ICICI/Axis/Kotak Home Loan EMI schedules, Lump Sum, and Fixed Deposit projections.",
  alternates: { canonical: "/scenarios" },
};

export default function ScenariosIndexPage() {
  const sips = SCENARIOS.filter((s) => s.type === "sip");
  const bankEmis = SCENARIOS.filter((s) => s.type === "emi" && s.bankName);
  const emis = SCENARIOS.filter((s) => s.type === "emi" && !s.bankName);
  const lumpsums = SCENARIOS.filter((s) => s.type === "lumpsum");
  const fds = SCENARIOS.filter((s) => s.type === "fd");
  const compounds = SCENARIOS.filter((s) => s.type === "compound");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Pre-Calculated Financial Scenarios ({SCENARIOS.length})
        </h1>
        <p className="text-sm text-slate-600">
          Click any scenario below to view exact maturity totals, interest costs,
          and customize the numbers live.
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">SIP Investment Scenarios ({sips.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {sips.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-700 hover:text-emerald-800"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Bank-Wise Home Loan EMI Scenarios ({bankEmis.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {bankEmis.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-700 hover:text-emerald-800"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">General Loan EMI Scenarios ({emis.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {emis.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-700 hover:text-emerald-800"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Lump Sum Mutual Fund Scenarios ({lumpsums.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {lumpsums.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-700 hover:text-emerald-800"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Fixed Deposit (FD) Scenarios ({fds.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fds.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-700 hover:text-emerald-800"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Global USD Compounding Scenarios ({compounds.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {compounds.map((s) => (
            <Link
              key={s.slug}
              href={`/scenarios/${s.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-700 hover:text-emerald-800"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
