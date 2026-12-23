"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CalculatorMeta } from "@/data/calculators";
import type { ScenarioPage } from "@/data/scenarios";
import type { ComparisonPage } from "@/data/comparisons";
import { calculateEMI, calculateSIP, formatMoney } from "@/lib/finance";

const SIP_PRESETS = [5000, 10000, 25000, 50000];
const LOAN_PRESETS = [1000000, 2000000, 5000000, 10000000];

export function HeroQuickCalc() {
  const [tab, setTab] = useState<"sip" | "emi">("sip");
  const [amount, setAmount] = useState<number>(10000);
  const [loanAmount, setLoanAmount] = useState<number>(2000000);
  const [years, setYears] = useState<number>(15);

  const sip = useMemo(() => calculateSIP(amount, 12, years), [amount, years]);
  const emi = useMemo(() => calculateEMI(loanAmount, 8.75, years), [loanAmount, years]);

  const sipMultiplier = sip.invested > 0 ? (sip.maturity / sip.invested).toFixed(1) : "1.0";
  const sipInvestedPct = Math.min(100, Math.round((sip.invested / Math.max(1, sip.maturity)) * 100));
  const emiPrincipalPct = Math.min(100, Math.round((emi.principal / Math.max(1, emi.totalPayment)) * 100));

  return (
    <div className="rounded-3xl border border-stone-200/90 bg-white p-6 sm:p-7 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.08)] space-y-5">
      <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-4">
        <div className="flex rounded-xl bg-stone-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab("sip")}
            className={`rounded-lg px-3.5 py-2 transition-all active:scale-95 ${
              tab === "sip" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Grow Money (SIP)
          </button>
          <button
            type="button"
            onClick={() => setTab("emi")}
            className={`rounded-lg px-3.5 py-2 transition-all active:scale-95 ${
              tab === "emi" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Check Loan EMI
          </button>
        </div>
        <span className="rounded-full bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
          {tab === "sip" ? `${sipMultiplier}× return` : `${emiPrincipalPct}% principal`}
        </span>
      </div>

      {tab === "sip" ? (
        <div className="space-y-4">
          {/* Quick-Pick Preset Chips (Zero Typing!) */}
          <div className="flex flex-wrap gap-1.5">
            {SIP_PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setAmount(p)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                  amount === p
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "bg-stone-100 text-slate-700 hover:bg-stone-200"
                }`}
              >
                ₹{p / 1000}k/mo
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Monthly SIP</span>
              <span className="tabular-nums font-bold text-slate-900">{formatMoney(amount, "INR")}</span>
            </div>
            <input
              type="range"
              min={1000}
              max={100000}
              step={1000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Time Horizon</span>
              <span className="tabular-nums font-bold text-slate-900">{years} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-emerald-50/80 to-stone-50 p-4.5 border border-emerald-200/70 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">You could have</span>
              <span className="font-semibold text-emerald-800">12% p.a. est.</span>
            </div>
            <p className="tabular-nums text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              {formatMoney(sip.maturity, "INR")}
            </p>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-emerald-600">
              <div
                className="h-full bg-slate-800 transition-all duration-300"
                style={{ width: `${sipInvestedPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-medium">
              <span className="text-slate-600">
                Invested: <strong className="tabular-nums text-slate-900">{formatMoney(sip.invested, "INR")}</strong>
              </span>
              <span className="text-emerald-800 font-bold tabular-nums">
                Gain: +{formatMoney(sip.gain, "INR")}
              </span>
            </div>
          </div>

          <Link
            href="/calculators/sip-calculator"
            className="block w-full rounded-xl bg-slate-950 py-3 text-center text-xs font-bold text-white hover:bg-emerald-800 active:scale-[0.98] transition-all"
          >
            See Year-by-Year Growth Schedule →
          </Link>
          <p className="text-center text-[11px] text-slate-500">
            Want ₹1 Cr faster?{" "}
            <Link href="/compare/step-up-sip-vs-regular-sip" className="font-semibold text-emerald-800 hover:underline">
              Try Step-Up SIP (+10%/yr)
            </Link>
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Quick-Pick Loan Presets */}
          <div className="flex flex-wrap gap-1.5">
            {LOAN_PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setLoanAmount(p)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                  loanAmount === p
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "bg-stone-100 text-slate-700 hover:bg-stone-200"
                }`}
              >
                {p >= 10000000 ? "₹1 Cr" : `₹${p / 100000}L`}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Loan Amount</span>
              <span className="tabular-nums font-bold text-slate-900">{formatMoney(loanAmount, "INR")}</span>
            </div>
            <input
              type="range"
              min={100000}
              max={15000000}
              step={100000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Loan Tenure</span>
              <span className="tabular-nums font-bold text-slate-900">{years} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-amber-50/70 to-stone-50 p-4.5 border border-amber-200/70 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">Monthly EMI</span>
              <span className="font-semibold text-amber-800">8.75% p.a. est.</span>
            </div>
            <p className="tabular-nums text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              {formatMoney(emi.emi, "INR")}
            </p>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-amber-400">
              <div
                className="h-full bg-emerald-700 transition-all duration-300"
                style={{ width: `${emiPrincipalPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-medium">
              <span className="text-slate-600">
                Interest: <strong className="tabular-nums text-amber-800">{formatMoney(emi.totalInterest, "INR")}</strong>
              </span>
              <span className="text-slate-800 font-bold tabular-nums">
                Total: {formatMoney(emi.totalPayment, "INR")}
              </span>
            </div>
          </div>

          <Link
            href="/calculators/emi-calculator"
            className="block w-full rounded-xl bg-slate-950 py-3 text-center text-xs font-bold text-white hover:bg-emerald-800 active:scale-[0.98] transition-all"
          >
            Open Full EMI &amp; Interest Breakdown →
          </Link>
          <p className="text-center text-[11px] text-slate-500">
            Save lakhs in interest?{" "}
            <Link href="/calculators/loan-prepayment-calculator" className="font-semibold text-emerald-800 hover:underline">
              Try Prepayment Calculator
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

const CATEGORIES = ["All", "Investing", "Loans & Debt", "Business & Tax", "Creator & Career"] as const;

export function HomeCalculatorExplorer({
  calculators,
  scenarios,
  comparisons,
}: {
  calculators: CalculatorMeta[];
  scenarios: ScenarioPage[];
  comparisons: ComparisonPage[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [showAll, setShowAll] = useState(false);

  const q = query.trim().toLowerCase();

  const filteredCalcs = calculators.filter((c) => {
    const matchCat = category === "All" || c.category === category;
    const matchQ =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  // Cognitive Ease: show 8 focused tools by default; expand when searching, filtering, or toggled
  const shouldCap = !q && category === "All" && !showAll;
  const visibleCalcs = shouldCap ? filteredCalcs.slice(0, 8) : filteredCalcs;

  const matchingScenarios = q
    ? scenarios.filter((s) => s.title.toLowerCase().includes(q)).slice(0, 6)
    : [];

  const matchingComparisons = q
    ? comparisons.filter((c) => c.title.toLowerCase().includes(q)).slice(0, 4)
    : [];

  return (
    <section id="calculators" className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            Smart Directory
          </p>
          <h2 className="font-display text-3xl text-slate-950 sm:text-4xl">
            Find Any Calculator in Seconds
          </h2>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search SIP, Axis FD, GST, EMI..."
          className="w-full sm:w-72 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all active:scale-95 ${
              category === cat
                ? "bg-slate-950 text-white shadow-sm"
                : "border border-stone-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-950"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Calculators Grid */}
      {visibleCalcs.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCalcs.map((calc) => (
            <Link
              key={calc.slug}
              href={`/calculators/${calc.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-emerald-700/60 hover:shadow-md active:scale-[0.99]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {calc.category}
                  </span>
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                    {calc.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-950 group-hover:text-emerald-800 transition-colors">
                  {calc.shortTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                  {calc.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center text-xs font-semibold text-emerald-800">
                Open tool <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center text-sm text-slate-500">
          No calculator matched &ldquo;{query}&rdquo;. Try searching &ldquo;SIP&rdquo;, &ldquo;FD&rdquo;, &ldquo;EMI&rdquo;, or &ldquo;Tax&rdquo;.
        </div>
      )}

      {shouldCap && filteredCalcs.length > 8 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:border-emerald-700 hover:text-emerald-800 active:scale-95 transition-all"
          >
            Show All {filteredCalcs.length} Calculators ↓
          </button>
        </div>
      )}

      {/* Live Search Matches from Scenarios & Comparisons */}
      {q && (matchingScenarios.length > 0 || matchingComparisons.length > 0) && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
            Matching Scenarios &amp; Guides for &ldquo;{query}&rdquo;
          </p>
          <div className="flex flex-wrap gap-2">
            {matchingScenarios.map((s) => (
              <Link
                key={s.slug}
                href={`/scenarios/${s.slug}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-emerald-700"
              >
                {s.title} →
              </Link>
            ))}
            {matchingComparisons.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-900 hover:border-blue-500"
              >
                {c.title} →
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
