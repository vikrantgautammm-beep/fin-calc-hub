"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { InteractiveCalculator } from "@/components/InteractiveCalculator";

function detectContext(title: string) {
  const t = title.toLowerCase();
  if (/(tax|gst|itr|budget|income tax|slab|tds)/.test(t)) {
    return {
      calcSlug: "income-tax-calculator",
      calcName: "Income Tax Calculator (FY 2025-26)",
      badge: "Tax & Policy Impact",
      takeaway:
        "Policy and tax updates directly affect your monthly in-hand salary and deductions. Use the live calculator below to compare your tax under the New vs Old Regime.",
      guideHref: "/guides/new-vs-old-tax-regime-fy-2025-26",
      guideLabel: "Read New vs Old Tax Regime Guide",
    };
  }
  if (/(home loan|emi|mortgage|car loan|personal loan)/.test(t)) {
    return {
      calcSlug: "emi-calculator",
      calcName: "Loan EMI Calculator",
      badge: "Loan & EMI Impact",
      takeaway:
        "Even a 0.25% rate shift changes your total loan interest by lakhs over 15–20 years. Check your updated EMI or prepayment savings below.",
      guideHref: "/guides/how-to-close-home-loan-early",
      guideLabel: "How to Close a Home Loan Early",
    };
  }
  if (/(fd|fixed deposit|rbi|repo|bond|savings|interest rate)/.test(t)) {
    return {
      calcSlug: "fd-calculator",
      calcName: "Fixed Deposit (FD) Calculator",
      badge: "Interest Rate Impact",
      takeaway:
        "Changes in RBI repo rates and bank deposit rules ripple into FD yields and safe returns. Model your maturity amount and quarterly compounding below.",
      guideHref: "/compare/sip-vs-fd",
      guideLabel: "Compare SIP vs Fixed Deposit",
    };
  }
  return {
    calcSlug: "sip-calculator",
    calcName: "SIP & Mutual Fund Return Calculator",
    badge: "Market & Wealth Impact",
    takeaway:
      "Short-term market headlines move every hour, but long-term SIPs smooth out volatility through rupee-cost averaging. Run your 10–20 year compounding math below.",
    guideHref: "/guides/sip-strategy-for-beginners-india",
    guideLabel: "Read ₹1 Crore SIP Strategy Guide",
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

  return (
    <div className="space-y-8">
      <nav className="text-xs text-slate-500 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <Link href="/news" className="hover:text-emerald-700">Live News</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">News Brief</span>
      </nav>

      <article className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-bold uppercase tracking-wider text-emerald-800">
            {source}
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 font-semibold text-slate-600">
            {ctx.badge}
          </span>
          {pubDate && (
            <span className="text-slate-400 font-medium">{pubDate}</span>
          )}
        </div>

        <h1 className="font-display text-2xl sm:text-4xl leading-tight text-slate-950">
          {title}
        </h1>

        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
            What This Means for Your Money
          </p>
          <p className="text-sm leading-relaxed text-slate-700">
            {ctx.takeaway}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {safeUrl && (
            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-slate-950 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
            >
              Read Full Story on {source} ↗
            </a>
          )}
          <Link
            href={ctx.guideHref}
            className="rounded-xl border border-stone-300 bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-slate-700 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
          >
            {ctx.guideLabel} →
          </Link>
        </div>

        <p className="text-[11px] text-slate-400 pt-2 border-t border-stone-100">
          Attribution: Original reporting belongs to <strong>{source}</strong>. RupeeMetric does not republish third-party article text or copyrighted images — use the button above to read the complete story on the publisher&apos;s website.
        </p>
      </article>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            Smart Matched Tool
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-slate-950">
            Run Your Numbers: {ctx.calcName}
          </h2>
        </div>
        <InteractiveCalculator slug={ctx.calcSlug} />
      </section>
    </div>
  );
}
