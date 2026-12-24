"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { InteractiveCalculator } from "@/components/InteractiveCalculator";
import type { CurrencyCode } from "@/lib/finance";

interface RelatedItem {
  title: string;
  link: string;
  source: string;
  pubDate: string;
}

interface NewsContext {
  calcSlug: string;
  calcName: string;
  currency: CurrencyCode;
  defaultAmount?: number;
  defaultRate?: number;
  defaultYears?: number;
  badge: string;
  badgeStyle: string;
  takeaway: string;
  bullets: string[];
  guideHref: string;
  guideLabel: string;
  apiTopic: string;
}

function detectContext(title: string): NewsContext {
  const t = title.toLowerCase();

  // US / Fed / Global Inflation / Forex / Personal Income
  if (/(us |u\.s\.|fed |fomc|inflation|pce|cpi|forex|dollar|treasury|outlays|wall street|nasdaq|s&p|dow)/.test(t)) {
    return {
      calcSlug: "compound-interest-calculator",
      calcName: "Global Compound Interest Calculator (USD)",
      currency: "USD",
      defaultAmount: 1000,
      defaultRate: 10,
      defaultYears: 15,
      badge: "Global Macro & USD",
      badgeStyle: "bg-indigo-50 border-indigo-200 text-indigo-800",
      takeaway:
        "US inflation, Fed policy, and global income reports drive USD exchange rates, tech stocks, and global bond yields — directly impacting international investors and creators earning in USD.",
      bullets: [
        "Higher-for-longer US rates typically keep the USD strong against INR.",
        "Global index investors benefit from steady monthly compounding regardless of monthly CPI noise.",
        "Model your USD portfolio growth below using the pre-selected USD mode.",
      ],
      guideHref: "/compare/mutual-funds-vs-etfs",
      guideLabel: "Compare Mutual Funds vs ETFs",
      apiTopic: "markets",
    };
  }

  // Gold / Silver / Commodities
  if (/(gold|silver|mcx|bullion|oil|crude|commodity|sgb)/.test(t)) {
    return {
      calcSlug: "lumpsum-calculator",
      calcName: "Lump Sum Return Calculator",
      currency: "INR",
      defaultAmount: 200000,
      defaultRate: 10,
      defaultYears: 8,
      badge: "Gold & Commodities",
      badgeStyle: "bg-amber-50 border-amber-200 text-amber-800",
      takeaway:
        "Gold and silver prices react quickly to currency swings, central bank buying, and festival demand. Compare holding gold vs compounding a lump sum over 8+ years.",
      bullets: [
        "Financial planners typically cap gold allocation at 5%–10% of total portfolio.",
        "Compare Gold ETFs against Sovereign Gold Bonds for long-term tax efficiency.",
        "Run an 8-year lump sum projection below to benchmark expected returns.",
      ],
      guideHref: "/compare/gold-etf-vs-sovereign-gold-bond",
      guideLabel: "Gold ETF vs Sovereign Gold Bond",
      apiTopic: "all",
    };
  }

  // Salary / Jobs / Hiring / Layoffs / Income
  if (/(salary|lpa|hiring|job|layoff|wage|payroll|bonus|appraisal|epf|pf)/.test(t)) {
    return {
      calcSlug: "salary-to-hourly-calculator",
      calcName: "Salary to Hourly & Monthly Converter",
      currency: "INR",
      defaultAmount: 1200000,
      badge: "Jobs & Income",
      badgeStyle: "bg-sky-50 border-sky-200 text-sky-800",
      takeaway:
        "Compensation and hiring trends affect your negotiating power and monthly take-home pay. Break down your annual CTC into real monthly and hourly earnings below.",
      bullets: [
        "Always compare fixed take-home pay, not headline CTC with variable bonuses.",
        "Automate 20% of your net monthly salary into long-term investments on payday.",
        "Check our 3–100 LPA In-Hand Salary breakdowns for exact FY 2025-26 tax math.",
      ],
      guideHref: "/salary",
      guideLabel: "Browse 3–100 LPA Salary Guides",
      apiTopic: "all",
    };
  }

  // Tax / GST / ITR / Budget
  if (/(tax|gst|itr|budget|income tax|slab|tds|cbdt|sebi)/.test(t)) {
    return {
      calcSlug: "income-tax-calculator",
      calcName: "Income Tax Calculator (FY 2025-26)",
      currency: "INR",
      defaultAmount: 1500000,
      badge: "Tax & Policy",
      badgeStyle: "bg-rose-50 border-rose-200 text-rose-800",
      takeaway:
        "Policy and tax updates directly affect your monthly in-hand salary and deductions. Compare your exact tax outgo under the New vs Old Regime below.",
      bullets: [
        "Salaried income up to ₹12.75 Lakh is tax-free under the New Regime (87A rebate).",
        "Old Regime only beats New Regime when deductions exceed ₹4–4.5 Lakh/year.",
        "Adjust gross income and 80C deductions below for instant comparison.",
      ],
      guideHref: "/guides/new-vs-old-tax-regime-fy-2025-26",
      guideLabel: "New vs Old Tax Regime Guide",
      apiTopic: "tax",
    };
  }

  // Home Loan / Car Loan / EMI / Mortgage
  if (/(home loan|emi|mortgage|car loan|personal loan|borrow|credit card)/.test(t)) {
    return {
      calcSlug: "emi-calculator",
      calcName: "Loan EMI Calculator",
      currency: "INR",
      defaultAmount: 2500000,
      defaultRate: 8.75,
      defaultYears: 20,
      badge: "Loans & EMI",
      badgeStyle: "bg-amber-50 border-amber-200 text-amber-800",
      takeaway:
        "Even a 0.25% rate shift changes your total loan interest by lakhs over 15–20 years. Check your monthly EMI and principal-vs-interest split below.",
      bullets: [
        "Paying just 1 extra EMI per year cuts a 20-year home loan by ~4 years.",
        "Floating-rate home loans carry zero prepayment penalty under RBI rules.",
        "Adjust loan amount, rate, and tenure below to see exact repayment math.",
      ],
      guideHref: "/guides/how-to-close-home-loan-early",
      guideLabel: "How to Close a Home Loan Early",
      apiTopic: "rates",
    };
  }

  // RBI / Repo / FD / Fixed Deposit / Banking
  if (/(fd|fixed deposit|rbi|repo|bank|deposit|savings|interest rate|post office)/.test(t)) {
    return {
      calcSlug: "fd-calculator",
      calcName: "Fixed Deposit (FD) Calculator",
      currency: "INR",
      defaultAmount: 500000,
      defaultRate: 7.25,
      defaultYears: 5,
      badge: "RBI & Bank Rates",
      badgeStyle: "bg-emerald-50 border-emerald-200 text-emerald-800",
      takeaway:
        "Changes in RBI repo rates and banking policies ripple into FD yields and safe deposit returns. Model your exact quarterly compounded FD maturity below.",
      bullets: [
        "Indian banks compound FD interest quarterly (4 times per year).",
        "Compare Post Office TD, SBI, HDFC, Axis, and ICICI rates before locking in.",
        "Use the slider below to check exact interest earned over 1–10 years.",
      ],
      guideHref: "/compare/sip-vs-fd",
      guideLabel: "Compare SIP vs Fixed Deposit",
      apiTopic: "rates",
    };
  }

  // Default: Markets / Sensex / Nifty / Mutual Funds / IPO / SIP
  return {
    calcSlug: "sip-calculator",
    calcName: "SIP & Mutual Fund Return Calculator",
    currency: "INR",
    defaultAmount: 10000,
    defaultRate: 12,
    defaultYears: 15,
    badge: "Markets & SIP",
    badgeStyle: "bg-emerald-50 border-emerald-200 text-emerald-800",
    takeaway:
      "Short-term market headlines move every hour, but disciplined long-term SIPs smooth out volatility through rupee-cost averaging. Run your 10–20 year compounding math below.",
    bullets: [
      "Staying invested across market cycles beats trying to time peaks and dips.",
      "Adding a 10% annual Step-Up to your SIP nearly doubles a 15-year corpus.",
      "Use the interactive schedule below to estimate your long-term wealth.",
    ],
    guideHref: "/guides/sip-strategy-for-beginners-india",
    guideLabel: "Read ₹1 Crore SIP Strategy Guide",
    apiTopic: "markets",
  };
}

export function NewsBriefClient() {
  const sp = useSearchParams();
  const title = sp.get("title") || "Latest India Finance Update";
  const source = sp.get("source") || "Original Publisher";
  const rawUrl = sp.get("url") || "";
  const safeUrl = rawUrl.startsWith("https://") || rawUrl.startsWith("http://") ? rawUrl : "";
  const pubDate = sp.get("date") || "";

  const ctx = detectContext(title);
  const [related, setRelated] = useState<RelatedItem[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/api/news?topic=${ctx.apiTopic}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.items)) {
          setRelated(
            data.items
              .filter((x: RelatedItem) => x.title !== title)
              .slice(0, 5)
          );
        }
      })
      .catch(() => {});
  }, [ctx.apiTopic, title]);

  const cleanShareUrl = "https://rupeemetric.in/news";
  const shareMessage = [
    `*${title}*`,
    "",
    `Source: ${source}`,
    `Read brief & check calculator on RupeeMetric:`,
    cleanShareUrl,
  ].join("\n");

  const handleCopy = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  return (
    <div className="space-y-8">
      <nav className="text-xs text-slate-500 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <Link href="/news" className="hover:text-emerald-700">Live News</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">{ctx.badge}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Main Editorial Brief + Matched Calculator */}
        <div className="lg:col-span-8 space-y-8">
          <article className="rounded-3xl border border-stone-200 bg-white p-4.5 sm:p-8 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-slate-950 px-3 py-1 font-bold uppercase tracking-wider text-white">
                  {source}
                </span>
                <span className={`rounded-full border px-3 py-1 font-bold ${ctx.badgeStyle}`}>
                  {ctx.badge}
                </span>
              </div>
              {pubDate && (
                <span className="text-xs font-medium text-slate-400">{pubDate}</span>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-4xl leading-[1.15] text-slate-950">
              {title}
            </h1>

            <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 to-stone-50 p-5 sm:p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-900">
                What This Means for Your Money
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800">
                {ctx.takeaway}
              </p>
              <ul className="space-y-2 pt-2 border-t border-emerald-200/60">
                {ctx.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {safeUrl && (
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center rounded-xl bg-slate-950 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-800 active:scale-[0.98] transition-all"
                >
                  Read Full Story on {source} ↗
                </a>
              )}
              <Link
                href={ctx.guideHref}
                className="rounded-xl border border-stone-300 bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-slate-800 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
              >
                {ctx.guideLabel} →
              </Link>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-3 text-xs font-semibold text-slate-700 hover:bg-stone-100 transition-colors"
              >
                {copied ? "Copied ✓" : "Copy Message"}
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                Share on WhatsApp
              </a>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-400 pt-3 border-t border-stone-100">
              Attribution: Original reporting belongs to <strong>{source}</strong>. RupeeMetric provides independent financial context and matched calculators without republishing copyrighted full-text articles or photos.
            </p>
          </article>

          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                  Matched To This Story
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-slate-950">
                  {ctx.calcName}
                </h2>
              </div>
              <Link
                href={`/calculators/${ctx.calcSlug}`}
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                Open full page →
              </Link>
            </div>
            <InteractiveCalculator
              key={`${ctx.calcSlug}-${ctx.currency}`}
              slug={ctx.calcSlug}
              initialCurrency={ctx.currency}
              initialAmount={ctx.defaultAmount}
              initialRate={ctx.defaultRate}
              initialYears={ctx.defaultYears}
            />
          </section>
        </div>

        {/* Sticky Sidebar: Related Live Stories + Quick Tools */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-sm font-bold text-slate-950">More Live Headlines</h3>
              <Link href="/news" className="text-[11px] font-semibold text-emerald-800 hover:underline">
                View all →
              </Link>
            </div>
            {related.length === 0 ? (
              <p className="text-xs text-slate-400">Loading latest stories...</p>
            ) : (
              <div className="divide-y divide-stone-100">
                {related.map((item, idx) => {
                  const href = `/news/read?title=${encodeURIComponent(item.title)}&source=${encodeURIComponent(item.source)}&url=${encodeURIComponent(item.link)}&date=${encodeURIComponent(item.pubDate)}`;
                  return (
                    <Link
                      key={`${item.link}-${idx}`}
                      href={href}
                      className="block py-3 first:pt-0 last:pb-0 group"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        {item.source}
                      </span>
                      <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-800 group-hover:text-emerald-800 line-clamp-2">
                        {item.title}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-950">Quick Calculators</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { href: "/calculators/sip-calculator", label: "SIP" },
                { href: "/calculators/fd-calculator", label: "FD" },
                { href: "/calculators/emi-calculator", label: "Loan EMI" },
                { href: "/calculators/income-tax-calculator", label: "Income Tax" },
                { href: "/calculators/compound-interest-calculator", label: "USD Compound" },
                { href: "/calculators/lumpsum-calculator", label: "Lump Sum" },
                { href: "/calculators/ppf-calculator", label: "PPF" },
              ].map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
                >
                  {t.label}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
