import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getScenarioBySlug, SCENARIOS } from "@/data/scenarios";
import {
  calculateCompound,
  calculateEMI,
  calculateSIP,
  formatMoney,
} from "@/lib/finance";
import { InteractiveCalculator } from "@/components/InteractiveCalculator";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return SCENARIOS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sc = getScenarioBySlug(slug);
  if (!sc) return {};
  return {
    title: `${sc.seoTitle} | RupeeMetric`,
    description: sc.seoDescription,
  };
}

export default async function ScenarioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sc = getScenarioBySlug(slug);
  if (!sc) notFound();

  const calcSlug =
    sc.type === "sip"
      ? "sip-calculator"
      : sc.type === "emi"
      ? "emi-calculator"
      : "compound-interest-calculator";

  const related = SCENARIOS.filter((s) => s.type === sc.type && s.slug !== sc.slug).slice(0, 6);

  const summary =
    sc.type === "sip"
      ? calculateSIP(sc.amount, sc.annualRate, sc.years)
      : sc.type === "emi"
      ? calculateEMI(sc.amount, sc.annualRate, sc.years)
      : calculateCompound(sc.initialPrincipal ?? 0, sc.amount, sc.annualRate, sc.years);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <nav className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <Link href="/scenarios" className="hover:text-emerald-700">Scenarios</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">{sc.title}</span>
      </nav>

      <header className="space-y-2">
        <span className="inline-block rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 uppercase">
          {sc.type} Projection
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">
          {sc.title}
        </h1>
        <p className="text-sm text-slate-600">{sc.highlightNote}</p>
      </header>

      {/* Instant Server-Rendered Summary */}
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-900">
          Quick Answer Summary
        </h2>
        {"emi" in summary ? (
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-emerald-800">Monthly EMI</p>
              <p className="text-2xl font-extrabold text-emerald-950">
                {formatMoney(summary.emi, sc.currency)}
              </p>
            </div>
            <div>
              <p className="text-xs text-emerald-800">Total Interest Payable</p>
              <p className="text-2xl font-extrabold text-amber-800">
                {formatMoney(summary.totalInterest, sc.currency)}
              </p>
            </div>
            <div>
              <p className="text-xs text-emerald-800">Total Repayment ({summary.months} mos)</p>
              <p className="text-2xl font-extrabold text-slate-900">
                {formatMoney(summary.totalPayment, sc.currency)}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-emerald-800">Total Invested</p>
              <p className="text-2xl font-extrabold text-slate-900">
                {formatMoney(summary.invested, sc.currency)}
              </p>
            </div>
            <div>
              <p className="text-xs text-emerald-800">Estimated Wealth Gain</p>
              <p className="text-2xl font-extrabold text-blue-800">
                +{formatMoney(summary.gain, sc.currency)}
              </p>
            </div>
            <div>
              <p className="text-xs text-emerald-800">Final Maturity Value</p>
              <p className="text-2xl font-extrabold text-emerald-900">
                {formatMoney(summary.maturity, sc.currency)}
              </p>
            </div>
          </div>
        )}
      </section>

      <AdSlot slotName="top-banner" />

      {/* Pre-filled Interactive Calculator */}
      <InteractiveCalculator
        slug={calcSlug}
        initialCurrency={sc.currency}
        initialAmount={sc.amount}
        initialRate={sc.annualRate}
        initialYears={sc.years}
        initialPrincipal={sc.initialPrincipal}
      />

      <AdSlot slotName="in-content" />

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Related Scenarios</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/scenarios/${r.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-emerald-400 hover:text-emerald-700"
            >
              {r.title} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
