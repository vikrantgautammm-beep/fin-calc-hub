"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatMoney } from "@/lib/finance";

function calcYearsToTarget(
  monthlySip: number,
  annualRate: number,
  target: number,
  stepUpPct: number
) {
  const r = annualRate / 100 / 12;
  let balance = 0;
  let invested = 0;
  let currentSip = monthlySip;
  const yearly: { year: number; balance: number; invested: number }[] = [];

  for (let year = 1; year <= 40; year++) {
    for (let m = 0; m < 12; m++) {
      balance = (balance + currentSip) * (1 + r);
      invested += currentSip;
    }
    yearly.push({ year, balance: Math.round(balance), invested: Math.round(invested) });
    if (balance >= target) {
      return { years: year, invested: Math.round(invested), finalBalance: Math.round(balance), yearly };
    }
    currentSip = currentSip * (1 + stepUpPct / 100);
  }
  return { years: 40, invested: Math.round(invested), finalBalance: Math.round(balance), yearly };
}

export function CroreGoalWidget() {
  const [sip, setSip] = useState<number>(15000);
  const [rate, setRate] = useState<number>(12);
  const [stepUp, setStepUp] = useState<boolean>(true);
  const TARGET = 10000000; // ₹1 Crore

  const regular = useMemo(() => calcYearsToTarget(sip, rate, TARGET, 0), [sip, rate]);
  const stepped = useMemo(() => calcYearsToTarget(sip, rate, TARGET, 10), [sip, rate]);
  const active = stepUp ? stepped : regular;
  const yearsSaved = Math.max(0, regular.years - stepped.years);
  const maxBal = Math.max(TARGET, active.yearly[active.yearly.length - 1]?.balance || TARGET);

  // Pick up to 10 evenly spaced bars for a super crisp chart
  const chartBars = useMemo(() => {
    const arr = active.yearly;
    if (arr.length <= 10) return arr;
    const step = (arr.length - 1) / 9;
    return Array.from({ length: 10 }, (_, i) => arr[Math.round(i * step)]);
  }, [active.yearly]);

  const targetYear = 2026 + active.years;

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-4.5 sm:p-8 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-stone-100 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            Interactive Goal Simulator
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-slate-950 mt-0.5">
            When Will You Reach ₹1 Crore?
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStepUp((v) => !v)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all active:scale-95 ${
              stepUp
                ? "bg-emerald-800 text-white shadow-sm"
                : "border border-stone-300 bg-stone-50 text-slate-700 hover:border-emerald-700"
            }`}
          >
            {stepUp ? "✓ 10% Yearly Step-Up ON" : "+ Turn On 10% Step-Up"}
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Starting Monthly SIP</span>
              <span className="tabular-nums font-bold text-slate-950">{formatMoney(sip, "INR")}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={100000}
              step={2500}
              value={sip}
              onChange={(e) => setSip(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-600">Expected Annual Return</p>
            <div className="grid grid-cols-3 gap-2">
              {[10, 12, 15].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRate(r)}
                  className={`rounded-xl py-2 text-xs font-bold transition-all active:scale-95 ${
                    rate === r
                      ? "bg-slate-950 text-white"
                      : "bg-stone-100 text-slate-700 hover:bg-stone-200"
                  }`}
                >
                  {r}% p.a.
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 space-y-1">
            <div className="flex items-baseline justify-between">
              <p className="text-xs font-semibold text-emerald-900">Time to ₹1 Crore</p>
              <span className="text-xs font-bold text-emerald-800">Target Year: {targetYear}</span>
            </div>
            <p className="tabular-nums text-4xl font-extrabold tracking-tight text-slate-950">
              {active.years} <span className="text-lg font-semibold text-slate-600">Years</span>
            </p>
            {yearsSaved > 0 && (
              <p className="text-xs font-semibold text-emerald-800 pt-1">
                {stepUp
                  ? `You save ${yearsSaved} full years vs a regular SIP (${regular.years} yrs)!`
                  : `Turn on 10% Step-Up to reach ₹1 Cr ${yearsSaved} years faster!`}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 px-1">
            <span>Total Invested: <strong className="tabular-nums text-slate-900">{formatMoney(active.invested, "INR")}</strong></span>
            <Link href="/calculators/sip-calculator" className="font-bold text-emerald-800 hover:underline">
              Full Calculator →
            </Link>
          </div>
        </div>

        {/* Visual Compounding Bar Chart */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>Compounding Curve (Invested vs Total Value)</span>
            <span className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-slate-800" /> Invested</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" /> Wealth Gain</span>
            </span>
          </div>
          <div className="flex h-44 sm:h-52 items-end gap-1 sm:gap-2.5 rounded-2xl border border-stone-200 bg-stone-50/70 px-2 sm:px-3 pt-5 pb-2">
            {chartBars.map((bar) => {
              const totalH = Math.max(8, Math.round((bar.balance / maxBal) * 100));
              const invPct = Math.min(100, Math.round((bar.invested / Math.max(1, bar.balance)) * 100));
              return (
                <div key={bar.year} className="flex flex-1 flex-col items-center justify-end h-full gap-1.5 group">
                  <div
                    className="w-full max-w-[36px] rounded-t-md bg-emerald-600 overflow-hidden flex flex-col justify-end transition-all duration-300 group-hover:bg-emerald-500"
                    style={{ height: `${totalH}%` }}
                    title={`Year ${bar.year}: ${formatMoney(bar.balance, "INR")}`}
                  >
                    <div
                      className="w-full bg-slate-800 transition-all duration-300"
                      style={{ height: `${invPct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 tabular-nums">
                    Y{bar.year}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
