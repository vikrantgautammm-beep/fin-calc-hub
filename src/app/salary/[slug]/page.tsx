import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSalaryBySlug, SALARIES } from "@/data/salaries";
import {
  calculateNewRegimeTax,
  calculateOldRegimeTax,
  formatMoney,
} from "@/lib/finance";
import { InteractiveCalculator } from "@/components/InteractiveCalculator";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return SALARIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sal = getSalaryBySlug(slug);
  if (!sal) return {};

  const newReg = calculateNewRegimeTax(sal.annualCtc);
  const oldReg = calculateOldRegimeTax(sal.annualCtc, 150000);
  const estMonthlyPf = Math.round((sal.annualCtc * 0.4 * 0.12) / 12);
  const inHandAfterPf = Math.max(0, newReg.inHandMonthly - estMonthlyPf);

  const dynamicTitle = `${sal.lpa} LPA In-Hand Salary (2026): ${formatMoney(inHandAfterPf, "INR")}/mo Take-Home | RupeeMetric`;
  const dynamicDescription = `${sal.lpa} LPA monthly in-hand salary is ${formatMoney(newReg.inHandMonthly, "INR")}/mo before PF (~${formatMoney(inHandAfterPf, "INR")}/mo after PF) under FY 2025-26 New Regime. New tax: ${formatMoney(newReg.totalTax, "INR")} vs Old tax: ${formatMoney(oldReg.totalTax, "INR")}.`;

  return {
    title: dynamicTitle,
    description: dynamicDescription,
    alternates: { canonical: `/salary/${sal.slug}` },
    openGraph: {
      title: dynamicTitle,
      description: dynamicDescription,
      url: `https://www.rupeemetric.in/salary/${sal.slug}`,
      type: "article",
    },
  };
}

export default async function SalaryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sal = getSalaryBySlug(slug);
  if (!sal) notFound();

  const newReg = calculateNewRegimeTax(sal.annualCtc);
  const oldReg = calculateOldRegimeTax(sal.annualCtc, 150000);
  const estMonthlyPf = Math.round((sal.annualCtc * 0.4 * 0.12) / 12); // ~12% on 40% Basic
  const newInHandAfterPf = Math.max(0, newReg.inHandMonthly - estMonthlyPf);

  const faqs = [
    {
      q: `What is the monthly in-hand salary for ${sal.lpa} LPA?`,
      a: `Under the FY 2025-26 New Tax Regime, ${sal.lpa} LPA gives ${formatMoney(newReg.inHandMonthly, "INR")}/month before EPF, or roughly ${formatMoney(newInHandAfterPf, "INR")}/month after an estimated ${formatMoney(estMonthlyPf, "INR")} EPF deduction.`,
    },
    {
      q: `How much income tax is deducted on a ${sal.lpa} LPA package?`,
      a: `Annual tax (including 4% cess) is ${formatMoney(newReg.totalTax, "INR")} in the New Regime versus ${formatMoney(oldReg.totalTax, "INR")} in the Old Regime (assuming ₹1.5L 80C deduction).`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const nearby = SALARIES.filter((s) => s.slug !== sal.slug).slice(0, 6);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rupeemetric.in" },
      { "@type": "ListItem", position: 2, name: "In-Hand Salary", item: "https://www.rupeemetric.in/salary" },
      { "@type": "ListItem", position: 3, name: `${sal.lpa} LPA`, item: `https://www.rupeemetric.in/salary/${sal.slug}` },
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
        <Link href="/salary" className="hover:text-emerald-700">In-Hand Salary</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">{sal.lpa} LPA</span>
      </nav>

      <header className="space-y-2">
        <span className="inline-block rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
          FY 2025-26 Salary Breakdown
        </span>
        <h1 className="font-display text-2xl sm:text-4xl text-slate-950">
          {sal.title}
        </h1>
        <p className="text-sm text-slate-600">
          Complete monthly take-home breakdown comparing New vs Old Tax Regime for{" "}
          {formatMoney(sal.annualCtc, "INR")} annual CTC.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p className="text-xs font-medium text-emerald-800">Monthly In-Hand (Before PF)</p>
          <p className="tabular-nums mt-1 text-2xl font-extrabold text-emerald-950">
            {formatMoney(newReg.inHandMonthly, "INR")}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Est. In-Hand (After PF)</p>
          <p className="tabular-nums mt-1 text-2xl font-extrabold text-slate-900">
            {formatMoney(newInHandAfterPf, "INR")}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">New Regime Annual Tax</p>
          <p className="tabular-nums mt-1 text-2xl font-extrabold text-amber-700">
            {formatMoney(newReg.totalTax, "INR")}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Old Regime Tax (₹1.5L 80C)</p>
          <p className="tabular-nums mt-1 text-2xl font-extrabold text-slate-800">
            {formatMoney(oldReg.totalTax, "INR")}
          </p>
        </div>
      </section>

      <AdSlot slotName="top-banner" />

      <InteractiveCalculator slug="income-tax-calculator" initialAmount={sal.annualCtc} />

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="divide-y divide-stone-100">
          {faqs.map((faq) => (
            <div key={faq.q} className="py-3 first:pt-0 last:pb-0">
              <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-stone-50 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Wealth Tip</p>
          <p className="text-sm font-semibold text-slate-900">
            Investing 20% ({formatMoney(Math.round(newInHandAfterPf * 0.2), "INR")}/mo) in an equity SIP builds long-term financial freedom.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Link
            href="/calculators/sip-calculator"
            className="rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Open SIP Calculator →
          </Link>
          <Link
            href="/guides/new-vs-old-tax-regime-fy-2025-26"
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400"
          >
            Tax Regime Guide
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Other Salary Packages</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {nearby.map((n) => (
            <Link
              key={n.slug}
              href={`/salary/${n.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-emerald-700"
            >
              {n.lpa} LPA In-Hand Salary →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
