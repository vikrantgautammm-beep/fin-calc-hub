import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getScenarioBySlug, SCENARIOS } from "@/data/scenarios";
import {
  calculateCompound,
  calculateEMI,
  calculateFD,
  calculateLumpsum,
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

  const yearLabel = sc.years === 1 ? "1 Year" : `${sc.years} Years`;
  const res =
    sc.type === "sip"
      ? calculateSIP(sc.amount, sc.annualRate, sc.years)
      : sc.type === "emi"
      ? calculateEMI(sc.amount, sc.annualRate, sc.years)
      : sc.type === "fd"
      ? calculateFD(sc.amount, sc.annualRate, sc.years)
      : sc.type === "lumpsum"
      ? calculateLumpsum(sc.amount, sc.annualRate, sc.years)
      : calculateCompound(sc.initialPrincipal ?? 0, sc.amount, sc.annualRate, sc.years);

  let dynamicTitle = `${sc.seoTitle} | RupeeMetric`;
  let dynamicDescription = sc.seoDescription;

  if ("emi" in res) {
    const emiStr = formatMoney(res.emi, sc.currency);
    const intStr = formatMoney(res.totalInterest, sc.currency);
    const totStr = formatMoney(res.totalPayment, sc.currency);
    dynamicTitle = `${sc.title}: ${emiStr}/mo EMI @ ${sc.annualRate}% (2026) | RupeeMetric`;
    dynamicDescription = `Monthly EMI is ${emiStr} for ${yearLabel} at ${sc.annualRate}% p.a. Total interest payable: ${intStr} (Total repayment: ${totStr}). Compare rates & prepayment savings.`;
  } else if (sc.type === "fd") {
    const matStr = formatMoney(res.maturity, sc.currency);
    const gainStr = formatMoney(res.gain, sc.currency);
    const amtStr = formatMoney(sc.amount, sc.currency);
    const namePrefix = sc.bankName ? `${sc.bankName} ` : "";
    dynamicTitle = `${namePrefix}${amtStr} FD for ${yearLabel}: ${matStr} Maturity @ ${sc.annualRate}% (2026)`;
    dynamicDescription = `${namePrefix}${amtStr} Fixed Deposit for ${yearLabel} at ${sc.annualRate}% p.a. (quarterly compounding) matures to ${matStr}. Total interest earned: ${gainStr}. Check full rate table.`;
  } else if (sc.type === "sip") {
    const matStr = formatMoney(res.maturity, sc.currency);
    const invStr = formatMoney(res.invested, sc.currency);
    const gainStr = formatMoney(res.gain, sc.currency);
    dynamicTitle = `${formatMoney(sc.amount, sc.currency)} SIP for ${yearLabel}: ${matStr} Maturity @ ${sc.annualRate}% (2026)`;
    dynamicDescription = `A ${formatMoney(sc.amount, sc.currency)}/month SIP for ${yearLabel} at ${sc.annualRate}% p.a. grows to ${matStr}. Total invested: ${invStr}, wealth gain: ${gainStr}. Interactive schedule inside.`;
  } else if (sc.type === "lumpsum") {
    const matStr = formatMoney(res.maturity, sc.currency);
    const gainStr = formatMoney(res.gain, sc.currency);
    dynamicTitle = `${formatMoney(sc.amount, sc.currency)} Lump Sum for ${yearLabel}: ${matStr} @ ${sc.annualRate}% (2026)`;
    dynamicDescription = `One-time ${formatMoney(sc.amount, sc.currency)} investment grows to ${matStr} in ${yearLabel} at ${sc.annualRate}% CAGR (profit: ${gainStr}). Compare 11%, 12% & 13% returns.`;
  } else {
    const matStr = formatMoney(res.maturity, sc.currency);
    const gainStr = formatMoney(res.gain, sc.currency);
    dynamicTitle = `${formatMoney(sc.amount, sc.currency)}/mo Compounded for ${yearLabel}: ${matStr} (2026)`;
    dynamicDescription = `Monthly ${formatMoney(sc.amount, sc.currency)} contribution at ${sc.annualRate}% compounds to ${matStr} over ${yearLabel} (total gain: ${gainStr}). Free interactive calculator.`;
  }

  return {
    title: dynamicTitle,
    description: dynamicDescription,
    alternates: {
      canonical: `/scenarios/${sc.slug}`,
    },
    openGraph: {
      title: dynamicTitle,
      description: dynamicDescription,
      url: `https://rupeemetric.in/scenarios/${sc.slug}`,
      type: "article",
    },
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
      : sc.type === "fd"
      ? "fd-calculator"
      : sc.type === "lumpsum"
      ? "lumpsum-calculator"
      : "compound-interest-calculator";

  const related = SCENARIOS.filter((s) => s.type === sc.type && s.slug !== sc.slug).slice(0, 6);

  const summary =
    sc.type === "sip"
      ? calculateSIP(sc.amount, sc.annualRate, sc.years)
      : sc.type === "emi"
      ? calculateEMI(sc.amount, sc.annualRate, sc.years)
      : sc.type === "fd"
      ? calculateFD(sc.amount, sc.annualRate, sc.years)
      : sc.type === "lumpsum"
      ? calculateLumpsum(sc.amount, sc.annualRate, sc.years)
      : calculateCompound(sc.initialPrincipal ?? 0, sc.amount, sc.annualRate, sc.years);

  const scenarioFaqs =
    "emi" in summary
      ? [
          {
            q: `What is the monthly EMI for ${sc.title}?`,
            a: `At ${sc.annualRate}% p.a., your monthly EMI is ${formatMoney(summary.emi, sc.currency)} for ${summary.months} months.`,
          },
          {
            q: `How much total interest is paid on ${sc.title}?`,
            a: `Total interest payable is ${formatMoney(summary.totalInterest, sc.currency)}, making the total repayment ${formatMoney(summary.totalPayment, sc.currency)}.`,
          },
        ]
      : [
          {
            q: `What is the final maturity value for ${sc.title}?`,
            a: `Investing ${formatMoney(sc.amount, sc.currency)} at ${sc.annualRate}% p.a. grows to ${formatMoney(summary.maturity, sc.currency)} in ${sc.years} years.`,
          },
          {
            q: `How much total profit is gained in ${sc.title}?`,
            a: `Out of ${formatMoney(summary.maturity, sc.currency)}, your total invested amount is ${formatMoney(summary.invested, sc.currency)} and your estimated wealth gain is ${formatMoney(summary.gain, sc.currency)}.`,
          },
        ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: scenarioFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rupeemetric.in" },
      { "@type": "ListItem", position: 2, name: "Scenarios", item: "https://rupeemetric.in/scenarios" },
      { "@type": "ListItem", position: 3, name: sc.title, item: `https://rupeemetric.in/scenarios/${sc.slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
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
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700">
          {"emi" in summary ? (
            <>
              For a <strong>{formatMoney(sc.amount, sc.currency)}</strong>{" "}
              {sc.bankName ? `${sc.bankName} ` : ""}loan at{" "}
              <strong>{sc.annualRate}% p.a.</strong> for{" "}
              <strong>{sc.years === 1 ? "1 year" : `${sc.years} years`}</strong>, the
              monthly EMI is <strong>{formatMoney(summary.emi, sc.currency)}</strong>.
              Total interest payable over {summary.months} months is{" "}
              <strong>{formatMoney(summary.totalInterest, sc.currency)}</strong>, bringing
              total repayment to{" "}
              <strong>{formatMoney(summary.totalPayment, sc.currency)}</strong>.
            </>
          ) : (
            <>
              Investing <strong>{formatMoney(sc.amount, sc.currency)}</strong>
              {sc.type === "sip" || sc.type === "compound" ? " per month" : ""}{" "}
              {sc.bankName ? `in ${sc.bankName} ` : ""}at{" "}
              <strong>{sc.annualRate}% p.a.</strong> for{" "}
              <strong>{sc.years === 1 ? "1 year" : `${sc.years} years`}</strong> grows to{" "}
              <strong>{formatMoney(summary.maturity, sc.currency)}</strong> — including{" "}
              <strong>{formatMoney(summary.gain, sc.currency)}</strong> in total interest /
              wealth gain on{" "}
              <strong>{formatMoney(summary.invested, sc.currency)}</strong> invested.
            </>
          )}
        </p>
        <p className="text-xs text-slate-500">{sc.highlightNote}</p>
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

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          {"emi" in summary ? "Interest Rate Sensitivity Comparison" : "Return Rate Comparison"}
        </h2>
        <p className="text-xs text-slate-500">
          See how a small change in annual rate affects your {sc.title.toLowerCase()}.
        </p>
        <div className="overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-stone-50 text-slate-600">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Annual Rate</th>
                <th className="px-4 py-2.5 font-semibold">
                  {"emi" in summary ? "Monthly EMI" : "Total Invested"}
                </th>
                <th className="px-4 py-2.5 font-semibold">
                  {"emi" in summary ? "Total Interest" : "Estimated Gain"}
                </th>
                <th className="px-4 py-2.5 font-semibold">
                  {"emi" in summary ? "Total Repayment" : "Final Value"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 tabular-nums">
              {[sc.annualRate - 1, sc.annualRate, sc.annualRate + 1].map((r) => {
                const res =
                  sc.type === "sip"
                    ? calculateSIP(sc.amount, r, sc.years)
                    : sc.type === "emi"
                    ? calculateEMI(sc.amount, r, sc.years)
                    : sc.type === "fd"
                    ? calculateFD(sc.amount, r, sc.years)
                    : sc.type === "lumpsum"
                    ? calculateLumpsum(sc.amount, r, sc.years)
                    : calculateCompound(sc.initialPrincipal ?? 0, sc.amount, r, sc.years);
                const isBase = r === sc.annualRate;
                return (
                  <tr key={r} className={isBase ? "bg-emerald-50/50 font-semibold" : ""}>
                    <td className="px-4 py-2.5">{r.toFixed(2)}% p.a. {isBase ? "(Base)" : ""}</td>
                    {"emi" in res ? (
                      <>
                        <td className="px-4 py-2.5">{formatMoney(res.emi, sc.currency)}</td>
                        <td className="px-4 py-2.5 text-amber-800">{formatMoney(res.totalInterest, sc.currency)}</td>
                        <td className="px-4 py-2.5">{formatMoney(res.totalPayment, sc.currency)}</td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-2.5">{formatMoney(res.invested, sc.currency)}</td>
                        <td className="px-4 py-2.5 text-emerald-800">+{formatMoney(res.gain, sc.currency)}</td>
                        <td className="px-4 py-2.5">{formatMoney(res.maturity, sc.currency)}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Year-by-Year Breakdown Table (Rich Content for Rankings) */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Year-by-Year {"emi" in summary ? "Balance & Interest" : "Growth"} Schedule
        </h2>
        <div className="overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-stone-50 text-slate-600">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Year</th>
                {"emi" in summary ? (
                  <>
                    <th className="px-4 py-2.5 font-semibold">Principal Paid</th>
                    <th className="px-4 py-2.5 font-semibold">Interest Paid</th>
                    <th className="px-4 py-2.5 font-semibold">Ending Balance</th>
                  </>
                ) : (
                  <>
                    <th className="px-4 py-2.5 font-semibold">Total Invested</th>
                    <th className="px-4 py-2.5 font-semibold">Interest / Gain</th>
                    <th className="px-4 py-2.5 font-semibold">Year-End Value</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 tabular-nums">
              {(() => {
                if ("emi" in summary) {
                  const r = sc.annualRate / 100 / 12;
                  let bal = sc.amount;
                  const rows = [];
                  for (let y = 1; y <= sc.years; y++) {
                    let prinY = 0;
                    let intY = 0;
                    for (let m = 0; m < 12; m++) {
                      if (bal <= 0) break;
                      const intM = bal * r;
                      const prinM = Math.min(bal, summary.emi - intM);
                      bal = Math.max(0, bal - prinM);
                      prinY += prinM;
                      intY += intM;
                    }
                    rows.push(
                      <tr key={y} className="hover:bg-stone-50">
                        <td className="px-4 py-2 font-medium">Year {y}</td>
                        <td className="px-4 py-2">{formatMoney(prinY, sc.currency)}</td>
                        <td className="px-4 py-2 text-amber-800">{formatMoney(intY, sc.currency)}</td>
                        <td className="px-4 py-2 font-semibold">{formatMoney(bal, sc.currency)}</td>
                      </tr>
                    );
                  }
                  return rows;
                }
                const rows = [];
                for (let y = 1; y <= sc.years; y++) {
                  const yr =
                    sc.type === "sip"
                      ? calculateSIP(sc.amount, sc.annualRate, y)
                      : sc.type === "fd"
                      ? calculateFD(sc.amount, sc.annualRate, y)
                      : sc.type === "lumpsum"
                      ? calculateLumpsum(sc.amount, sc.annualRate, y)
                      : calculateCompound(sc.initialPrincipal ?? 0, sc.amount, sc.annualRate, y);
                  rows.push(
                    <tr key={y} className="hover:bg-stone-50">
                      <td className="px-4 py-2 font-medium">Year {y}</td>
                      <td className="px-4 py-2">{formatMoney(yr.invested, sc.currency)}</td>
                      <td className="px-4 py-2 text-emerald-800">+{formatMoney(yr.gain, sc.currency)}</td>
                      <td className="px-4 py-2 font-semibold">{formatMoney(yr.maturity, sc.currency)}</td>
                    </tr>
                  );
                }
                return rows;
              })()}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Key Questions Answered</h2>
        <div className="divide-y divide-stone-100">
          {scenarioFaqs.map((faq) => (
            <div key={faq.q} className="py-3 first:pt-0 last:pb-0">
              <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-stone-50 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Recommended Next Step</p>
          <p className="text-sm font-semibold text-slate-900">
            {sc.type === "emi"
              ? "Want to close your loan years faster and save lakhs in interest?"
              : sc.type === "fd"
              ? "Compare Bank FD returns against Debt Mutual Funds & SWP."
              : "See how a 10% annual Step-Up SIP doubles your long-term wealth."}
          </p>
        </div>
        <Link
          href={
            sc.type === "emi"
              ? "/guides/how-to-close-home-loan-early"
              : sc.type === "fd"
              ? "/compare/fd-vs-debt-mutual-funds"
              : "/compare/step-up-sip-vs-regular-sip"
          }
          className="rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
        >
          Read Guide →
        </Link>
      </section>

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
