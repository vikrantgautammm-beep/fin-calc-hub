"use client";

import { useMemo, useState } from "react";
import {
  calculateCompound,
  calculateEMI,
  calculateFD,
  calculateLumpsum,
  calculateMIS,
  calculateNewRegimeTax,
  calculateOldRegimeTax,
  calculatePPF,
  calculatePrepaymentSavings,
  calculateRD,
  calculateSCSS,
  calculateSIP,
  CurrencyCode,
  formatMoney,
} from "@/lib/finance";

interface InteractiveCalculatorProps {
  slug: string;
  initialCurrency?: CurrencyCode;
  initialAmount?: number;
  initialRate?: number;
  initialYears?: number;
  initialPrincipal?: number;
}

function InputField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <label className="font-medium text-slate-700">{label}</label>
        {suffix && <span className="text-xs font-semibold text-emerald-700">{suffix}</span>}
      </div>
      <input
        type="number"
        inputMode="decimal"
        value={Number.isNaN(value) ? "" : value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base sm:text-sm font-semibold text-slate-900 shadow-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
      />
      {max !== undefined && (
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={Math.min(max, Math.max(min, value))}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="w-full accent-emerald-600 cursor-pointer"
        />
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  accent = "slate",
}: {
  label: string;
  value: string;
  accent?: "slate" | "emerald" | "amber" | "blue";
}) {
  const styles = {
    slate: "border-slate-200 bg-slate-50 text-slate-900",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-800",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    blue: "border-blue-200 bg-blue-50 text-blue-800",
  }[accent];

  return (
    <div className={`rounded-xl border p-4 ${styles}`}>
      <p className="text-xs font-medium uppercase tracking-wide opacity-75">{label}</p>
      <p className="mt-1 text-xl font-bold sm:text-2xl">{value}</p>
    </div>
  );
}

export function InteractiveCalculator({
  slug,
  initialCurrency = "INR",
  initialAmount,
  initialRate,
  initialYears,
  initialPrincipal,
}: InteractiveCalculatorProps) {
  const [currency, setCurrency] = useState<CurrencyCode>(initialCurrency);

  // Shared numeric states tailored per calculator
  const [amount, setAmount] = useState<number>(
    initialAmount ??
      (slug === "emi-calculator" || slug === "loan-prepayment-calculator"
        ? 2500000
        : slug === "income-tax-calculator"
        ? 1500000
        : slug === "fd-calculator" || slug === "lumpsum-calculator"
        ? 500000
        : slug === "freelance-rate-calculator"
        ? 1200000
        : slug === "profit-margin-calculator"
        ? 5000
        : slug === "gst-vat-calculator"
        ? 10000
        : slug === "salary-to-hourly-calculator"
        ? 1200000
        : slug === "youtube-earnings-calculator"
        ? 25000
        : 10000)
  );
  const [secondary, setSecondary] = useState<number>(
    initialPrincipal ??
      (slug === "profit-margin-calculator"
        ? 3000
        : slug === "freelance-rate-calculator" || slug === "income-tax-calculator"
        ? 150000
        : slug === "loan-prepayment-calculator"
        ? 5000
        : slug === "youtube-earnings-calculator"
        ? 2.5
        : 50000)
  );
  const [rate, setRate] = useState<number>(
    initialRate ??
      (slug === "emi-calculator" || slug === "loan-prepayment-calculator"
        ? 8.75
        : slug === "fd-calculator"
        ? 7.1
        : slug === "gst-vat-calculator"
        ? 18
        : slug === "freelance-rate-calculator"
        ? 20
        : 12)
  );
  const [years, setYears] = useState<number>(
    initialYears ?? (slug === "salary-to-hourly-calculator" ? 40 : 10)
  );
  const [gstMode, setGstMode] = useState<"add" | "remove">("add");
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveSnapshot = () => {
    try {
      const key = "rupeemetric_saved_calcs";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      const entry = {
        slug,
        label: `${slug.replace(/-/g, " ")} · ${formatMoney(amount, currency)} @ ${rate}% (${years}y)`,
        url: window.location.pathname,
        savedAt: new Date().toLocaleDateString("en-IN"),
      };
      const updated = [entry, ...existing.filter((x: { label: string }) => x.label !== entry.label)].slice(0, 5);
      localStorage.setItem(key, JSON.stringify(updated));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    } catch {}
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sipResult = useMemo(() => calculateSIP(amount, rate, years), [amount, rate, years]);
  const emiResult = useMemo(() => calculateEMI(amount, rate, years), [amount, rate, years]);
  const compoundResult = useMemo(
    () => calculateCompound(secondary, amount, rate, years),
    [secondary, amount, rate, years]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <h2 className="text-base font-bold text-slate-900 sm:text-lg">
          Interactive Calculator
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveSnapshot}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-700 hover:text-emerald-800 active:scale-95 transition-all"
          >
            {savedNotice ? "Saved ★" : "☆ Save"}
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-700 hover:text-emerald-800 active:scale-95 transition-all"
          >
            {copied ? "Link Copied ✓" : "Share Link"}
          </button>
          <div className="flex items-center gap-1.5">
            {(["INR", "USD", "EUR", "GBP"] as CurrencyCode[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold active:scale-95 transition-all ${
                  currency === c
                    ? "bg-emerald-700 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {slug === "sip-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField
              label="Monthly SIP Investment"
              value={amount}
              onChange={setAmount}
              min={500}
              max={200000}
              step={500}
              suffix={formatMoney(amount, currency)}
            />
            <InputField
              label="Expected Annual Return (%)"
              value={rate}
              onChange={setRate}
              min={1}
              max={30}
              step={0.5}
              suffix={`${rate}%`}
            />
            <InputField
              label="Investment Period (Years)"
              value={years}
              onChange={setYears}
              min={1}
              max={40}
              step={1}
              suffix={`${years} Yrs`}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-3">
              <StatCard label="Invested Amount" value={formatMoney(sipResult.invested, currency)} />
              <StatCard label="Est. Wealth Gain" value={formatMoney(sipResult.gain, currency)} accent="blue" />
              <StatCard label="Total Maturity Value" value={formatMoney(sipResult.maturity, currency)} accent="emerald" />
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs text-slate-600 space-y-2">
              <div className="flex justify-between font-medium">
                <span>Invested ({Math.round((sipResult.invested / Math.max(1, sipResult.maturity)) * 100)}%)</span>
                <span className="text-emerald-800">Wealth Gain ({Math.round((sipResult.gain / Math.max(1, sipResult.maturity)) * 100)}%)</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-emerald-600">
                <div
                  className="h-full bg-slate-800"
                  style={{ width: `${Math.min(100, Math.round((sipResult.invested / Math.max(1, sipResult.maturity)) * 100))}%` }}
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Year</th>
                    <th className="px-3 py-2.5 font-semibold">Invested</th>
                    <th className="px-3 py-2.5 font-semibold">Gain</th>
                    <th className="px-3 py-2.5 font-semibold">Total Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sipResult.schedule
                    .filter((_, idx) => idx === 0 || (idx + 1) % Math.max(1, Math.floor(years / 5)) === 0 || idx === years - 1)
                    .map((row) => (
                      <tr key={row.year} className="hover:bg-slate-50">
                        <td className="px-3 py-2 font-medium">Year {row.year}</td>
                        <td className="px-3 py-2">{formatMoney(row.invested, currency)}</td>
                        <td className="px-3 py-2 text-emerald-700">+{formatMoney(row.gain, currency)}</td>
                        <td className="px-3 py-2 font-semibold">{formatMoney(row.value, currency)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {slug === "emi-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField
              label="Loan Principal Amount"
              value={amount}
              onChange={setAmount}
              min={50000}
              max={20000000}
              step={50000}
              suffix={formatMoney(amount, currency)}
            />
            <InputField
              label="Interest Rate (% p.a.)"
              value={rate}
              onChange={setRate}
              min={1}
              max={24}
              step={0.25}
              suffix={`${rate}%`}
            />
            <InputField
              label="Loan Tenure (Years)"
              value={years}
              onChange={setYears}
              min={1}
              max={30}
              step={1}
              suffix={`${years} Yrs`}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-3">
              <StatCard label="Monthly EMI" value={formatMoney(emiResult.emi, currency)} accent="emerald" />
              <StatCard label="Total Interest" value={formatMoney(emiResult.totalInterest, currency)} accent="amber" />
              <StatCard label="Total Repayment" value={formatMoney(emiResult.totalPayment, currency)} />
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 space-y-2">
              <div className="flex justify-between font-medium">
                <span>Principal ({Math.round((emiResult.principal / Math.max(1, emiResult.totalPayment)) * 100)}%)</span>
                <span>Interest ({Math.round((emiResult.totalInterest / Math.max(1, emiResult.totalPayment)) * 100)}%)</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-amber-400">
                <div
                  className="h-full bg-emerald-600"
                  style={{ width: `${Math.min(100, Math.round((emiResult.principal / Math.max(1, emiResult.totalPayment)) * 100))}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {slug === "compound-interest-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField
              label="Starting Principal"
              value={secondary}
              onChange={setSecondary}
              min={0}
              max={1000000}
              step={1000}
              suffix={formatMoney(secondary, currency)}
            />
            <InputField
              label="Monthly Contribution"
              value={amount}
              onChange={setAmount}
              min={0}
              max={100000}
              step={500}
              suffix={formatMoney(amount, currency)}
            />
            <InputField
              label="Annual Return Rate (%)"
              value={rate}
              onChange={setRate}
              min={1}
              max={25}
              step={0.5}
              suffix={`${rate}%`}
            />
            <InputField
              label="Years to Grow"
              value={years}
              onChange={setYears}
              min={1}
              max={40}
              step={1}
              suffix={`${years} Yrs`}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-3">
              <StatCard label="Total Contributed" value={formatMoney(compoundResult.invested, currency)} />
              <StatCard label="Interest Earned" value={formatMoney(compoundResult.gain, currency)} accent="blue" />
              <StatCard label="Future Balance" value={formatMoney(compoundResult.maturity, currency)} accent="emerald" />
            </div>
          </div>
        </div>
      )}

      {slug === "freelance-rate-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Target Annual Take-Home" value={amount} onChange={setAmount} min={10000} max={10000000} step={10000} suffix={formatMoney(amount, currency)} />
            <InputField label="Annual Business Expenses" value={secondary} onChange={setSecondary} min={0} max={2000000} step={5000} suffix={formatMoney(secondary, currency)} />
            <InputField label="Tax Buffer (%)" value={rate} onChange={setRate} min={0} max={45} step={1} suffix={`${rate}%`} />
            <InputField label="Billable Hours / Week" value={years} onChange={setYears} min={5} max={60} step={1} suffix={`${years} hrs`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const grossNeeded = (amount + secondary) / Math.max(0.1, 1 - rate / 100);
              const annualBillableHours = Math.max(1, years * 48);
              const hourly = grossNeeded / annualBillableHours;
              return (
                <>
                  <StatCard label="Minimum Hourly Rate" value={formatMoney(hourly, currency)} accent="emerald" />
                  <StatCard label="Day Rate (8 hrs)" value={formatMoney(hourly * 8, currency)} accent="blue" />
                  <StatCard label="Gross Annual Target" value={formatMoney(grossNeeded, currency)} />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "profit-margin-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Selling Price / Revenue" value={amount} onChange={setAmount} min={0} step={100} suffix={formatMoney(amount, currency)} />
            <InputField label="Total Cost / Expenses" value={secondary} onChange={setSecondary} min={0} step={100} suffix={formatMoney(secondary, currency)} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const profit = amount - secondary;
              const margin = amount > 0 ? (profit / amount) * 100 : 0;
              const markup = secondary > 0 ? (profit / secondary) * 100 : 0;
              return (
                <>
                  <StatCard label="Net Profit" value={formatMoney(profit, currency)} accent="emerald" />
                  <StatCard label="Profit Margin %" value={`${margin.toFixed(1)}%`} accent="blue" />
                  <StatCard label="Markup %" value={`${markup.toFixed(1)}%`} />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "gst-vat-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setGstMode("add")}
                className={`flex-1 rounded-lg py-2 text-xs font-semibold ${gstMode === "add" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"}`}
              >
                Add Tax (Exclusive → Inclusive)
              </button>
              <button
                type="button"
                onClick={() => setGstMode("remove")}
                className={`flex-1 rounded-lg py-2 text-xs font-semibold ${gstMode === "remove" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"}`}
              >
                Remove Tax (Inclusive → Base)
              </button>
            </div>
            <InputField label="Amount" value={amount} onChange={setAmount} min={0} step={100} suffix={formatMoney(amount, currency)} />
            <InputField label="Tax Rate (%)" value={rate} onChange={setRate} min={0} max={35} step={1} suffix={`${rate}%`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const base = gstMode === "add" ? amount : amount / (1 + rate / 100);
              const tax = gstMode === "add" ? amount * (rate / 100) : amount - base;
              const total = base + tax;
              return (
                <>
                  <StatCard label="Base Amount" value={formatMoney(base, currency)} />
                  <StatCard label={`Tax (${rate}%)`} value={formatMoney(tax, currency)} accent="amber" />
                  <StatCard label="Final Invoice Total" value={formatMoney(total, currency)} accent="emerald" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "salary-to-hourly-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Annual Salary" value={amount} onChange={setAmount} min={10000} step={10000} suffix={formatMoney(amount, currency)} />
            <InputField label="Hours Worked / Week" value={years} onChange={setYears} min={10} max={80} step={1} suffix={`${years} hrs`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const hourly = amount / Math.max(1, years * 52);
              return (
                <>
                  <StatCard label="Hourly Pay" value={formatMoney(hourly, currency)} accent="emerald" />
                  <StatCard label="Monthly Pay" value={formatMoney(amount / 12, currency)} accent="blue" />
                  <StatCard label="Weekly Pay" value={formatMoney(amount / 52, currency)} />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "youtube-earnings-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Daily Video Views" value={amount} onChange={setAmount} min={100} max={2000000} step={500} suffix={amount.toLocaleString()} />
            <InputField label={`Estimated RPM (${currency})`} value={secondary} onChange={setSecondary} min={0.2} max={50} step={0.25} suffix={`${secondary}`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const monthlyViews = amount * 30;
              const monthlyRev = (monthlyViews / 1000) * secondary;
              return (
                <>
                  <StatCard label="Daily Est. Revenue" value={formatMoney((amount / 1000) * secondary, currency)} />
                  <StatCard label="Monthly Est. Revenue" value={formatMoney(monthlyRev, currency)} accent="emerald" />
                  <StatCard label="Yearly Est. Revenue" value={formatMoney(monthlyRev * 12, currency)} accent="blue" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "income-tax-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Annual Gross Income" value={amount} onChange={setAmount} min={300000} max={10000000} step={50000} suffix={formatMoney(amount, currency)} />
            <InputField label="80C / Other Deductions (Old Regime)" value={secondary} onChange={setSecondary} min={0} max={500000} step={10000} suffix={formatMoney(secondary, currency)} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const newReg = calculateNewRegimeTax(amount);
              const oldReg = calculateOldRegimeTax(amount, secondary);
              return (
                <>
                  <StatCard label="New Regime Tax" value={formatMoney(newReg.totalTax, currency)} accent="emerald" />
                  <StatCard label="Old Regime Tax" value={formatMoney(oldReg.totalTax, currency)} accent="amber" />
                  <StatCard label="New Regime Monthly In-Hand" value={formatMoney(newReg.inHandMonthly, currency)} accent="blue" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "fd-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="FD Deposit Amount" value={amount} onChange={setAmount} min={10000} max={10000000} step={10000} suffix={formatMoney(amount, currency)} />
            <InputField label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={3} max={10} step={0.1} suffix={`${rate}%`} />
            <InputField label="Tenure (Years)" value={years} onChange={setYears} min={1} max={15} step={1} suffix={`${years} Yrs`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const fd = calculateFD(amount, rate, years);
              return (
                <>
                  <StatCard label="Deposited Amount" value={formatMoney(fd.invested, currency)} />
                  <StatCard label="Interest Earned" value={formatMoney(fd.gain, currency)} accent="blue" />
                  <StatCard label="FD Maturity Value" value={formatMoney(fd.maturity, currency)} accent="emerald" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "lumpsum-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="One-Time Investment" value={amount} onChange={setAmount} min={10000} max={10000000} step={10000} suffix={formatMoney(amount, currency)} />
            <InputField label="Expected Return (% p.a.)" value={rate} onChange={setRate} min={4} max={25} step={0.5} suffix={`${rate}%`} />
            <InputField label="Investment Period (Years)" value={years} onChange={setYears} min={1} max={30} step={1} suffix={`${years} Yrs`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const lump = calculateLumpsum(amount, rate, years);
              return (
                <>
                  <StatCard label="Invested Amount" value={formatMoney(lump.invested, currency)} />
                  <StatCard label="Wealth Gain" value={formatMoney(lump.gain, currency)} accent="blue" />
                  <StatCard label="Maturity Value" value={formatMoney(lump.maturity, currency)} accent="emerald" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "loan-prepayment-calculator" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Loan Principal" value={amount} onChange={setAmount} min={100000} max={20000000} step={100000} suffix={formatMoney(amount, currency)} />
            <InputField label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={6} max={18} step={0.25} suffix={`${rate}%`} />
            <InputField label="Loan Tenure (Years)" value={years} onChange={setYears} min={3} max={30} step={1} suffix={`${years} Yrs`} />
            <InputField label="Extra Monthly Prepayment" value={secondary} onChange={setSecondary} min={0} max={100000} step={1000} suffix={formatMoney(secondary, currency)} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const prepay = calculatePrepaymentSavings(amount, rate, years, secondary);
              return (
                <>
                  <StatCard label="Regular Monthly EMI" value={formatMoney(prepay.baseEmi, currency)} />
                  <StatCard label="Total Interest Saved" value={formatMoney(prepay.interestSaved, currency)} accent="emerald" />
                  <StatCard label="Months Saved" value={`${prepay.monthsSaved} mos`} accent="blue" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "rd" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Monthly RD Deposit" value={amount} onChange={setAmount} min={500} max={100000} step={500} suffix={formatMoney(amount, currency)} />
            <InputField label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={4} max={10} step={0.1} suffix={`${rate}%`} />
            <InputField label="Tenure (Years)" value={years} onChange={setYears} min={1} max={10} step={1} suffix={`${years} Yrs`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const rd = calculateRD(amount, rate, years);
              return (
                <>
                  <StatCard label="Total Deposited" value={formatMoney(rd.invested, currency)} />
                  <StatCard label="Interest Earned" value={formatMoney(rd.gain, currency)} accent="blue" />
                  <StatCard label="RD Maturity Value" value={formatMoney(rd.maturity, currency)} accent="emerald" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "ppf" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="Yearly Deposit" value={amount} onChange={setAmount} min={500} max={150000} step={5000} suffix={formatMoney(amount, currency)} />
            <InputField label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={5} max={10} step={0.1} suffix={`${rate}%`} />
            <InputField label="Investment Period (Years)" value={years} onChange={setYears} min={15} max={30} step={1} suffix={`${years} Yrs`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const ppf = calculatePPF(amount, rate, years);
              return (
                <>
                  <StatCard label="Total Deposited" value={formatMoney(ppf.invested, currency)} />
                  <StatCard label="Tax-Free Interest" value={formatMoney(ppf.gain, currency)} accent="blue" />
                  <StatCard label="Tax-Free Maturity" value={formatMoney(ppf.maturity, currency)} accent="emerald" />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "mis" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="One-Time MIS Deposit (Max ₹9L Single)" value={amount} onChange={setAmount} min={10000} max={1500000} step={10000} suffix={formatMoney(amount, currency)} />
            <InputField label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={5} max={10} step={0.1} suffix={`${rate}%`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const mis = calculateMIS(amount, rate);
              return (
                <>
                  <StatCard label="Monthly Income Payout" value={formatMoney(mis.monthlyIncome, currency)} accent="emerald" />
                  <StatCard label="Yearly Income" value={formatMoney(mis.yearlyIncome, currency)} accent="blue" />
                  <StatCard label="5-Year Total Interest" value={formatMoney(mis.fiveYearInterest, currency)} />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {slug === "scss" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <InputField label="SCSS Deposit (Max ₹30L)" value={amount} onChange={setAmount} min={10000} max={3000000} step={50000} suffix={formatMoney(amount, currency)} />
            <InputField label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={5} max={10} step={0.1} suffix={`${rate}%`} />
          </div>
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3 self-start">
            {(() => {
              const scss = calculateSCSS(amount, rate);
              return (
                <>
                  <StatCard label="Quarterly Payout" value={formatMoney(scss.quarterlyIncome, currency)} accent="emerald" />
                  <StatCard label="Yearly Interest" value={formatMoney(scss.yearlyIncome, currency)} accent="blue" />
                  <StatCard label="5-Year Total Interest" value={formatMoney(scss.fiveYearInterest, currency)} />
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
