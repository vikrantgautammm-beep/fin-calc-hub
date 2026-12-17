"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CalculatorMeta } from "@/data/calculators";
import type { ScenarioPage } from "@/data/scenarios";
import type { ComparisonPage } from "@/data/comparisons";
import { calculateEMI, calculateSIP, formatMoney } from "@/lib/finance";

export function HeroQuickCalc() {
  const [tab, setTab] = useState<"sip" | "emi">("sip");
  const [amount, setAmount] = useState<number>(10000);
  const [loanAmount, setLoanAmount] = useState<number>(2500000);
  const [years, setYears] = useState<number>(15);

  const sip = useMemo(() => calculateSIP(amount, 12, years), [amount, years]);
  const emi = useMemo(() => calculateEMI(loanAmount, 8.75, years), [loanAmount, years]);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-md space-y-5">
      <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3.5">
        <div className="flex rounded-lg bg-stone-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab("sip")}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === "sip" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            SIP Return
          </button>
          <button
            type="button"
            onClick={() => setTab("emi")}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === "emi" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Loan EMI
          </button>
        </div>
        <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
          {tab === "sip" ? "12% p.a. est." : "8.75% p.a. est."}
        </span>
      </div>

      {tab === "sip" ? (
        <div className="space-y-4">
          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Duration</span>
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

          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70 space-y-2">
            <p className="text-xs font-medium text-slate-500">Estimated Maturity Value</p>
            <p className="tabular-nums text-3xl font-extrabold tracking-tight text-slate-950">
              {formatMoney(sip.maturity, "INR")}
            </p>
            <div className="flex justify-between pt-2 border-t border-stone-200/70 text-xs">
              <span className="text-slate-500">
                Invested: <strong className="tabular-nums text-slate-800">{formatMoney(sip.invested, "INR")}</strong>
              </span>
              <span className="text-emerald-700 font-semibold tabular-nums">
                +{formatMoney(sip.gain, "INR")}
              </span>
            </div>
          </div>

          <Link
            href="/calculators/sip-calculator"
            className="block w-full rounded-xl bg-emerald-800 py-2.5 text-center text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            Customize Rate &amp; View Yearly Schedule →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Tenure</span>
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

          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70 space-y-2">
            <p className="text-xs font-medium text-slate-500">Monthly EMI</p>
            <p className="tabular-nums text-3xl font-extrabold tracking-tight text-slate-950">
              {formatMoney(emi.emi, "INR")}
            </p>
            <div className="flex justify-between pt-2 border-t border-stone-200/70 text-xs">
              <span className="text-slate-500">
                Interest: <strong className="tabular-nums text-amber-700">{formatMoney(emi.totalInterest, "INR")}</strong>
              </span>
              <span className="text-slate-700 font-semibold tabular-nums">
                Total: {formatMoney(emi.totalPayment, "INR")}
              </span>
            </div>
          </div>

          <Link
            href="/calculators/emi-calculator"
            className="block w-full rounded-xl bg-emerald-800 py-2.5 text-center text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            Open Full EMI &amp; Interest Breakdown →
          </Link>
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
            Directory
          </p>
          <h2 className="font-display text-3xl text-slate-950 sm:text-4xl">
            Find the Exact Calculator You Need
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SIP, EMI, GST, YouTube, FD..."
            className="w-full sm:w-64 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === cat
                ? "bg-slate-950 text-white"
                : "border border-stone-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-950"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Calculators Grid */}
      {filteredCalcs.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCalcs.map((calc) => (
            <Link
              key={calc.slug}
              href={`/calculators/${calc.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:border-emerald-700/60 hover:shadow-md"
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
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {calc.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center text-xs font-semibold text-emerald-800">
                Open calculator <span className="ml-1 transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center text-sm text-slate-500">
          No calculator matched &ldquo;{query}&rdquo;. Try searching &ldquo;SIP&rdquo;, &ldquo;EMI&rdquo;, or &ldquo;Tax&rdquo;.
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
