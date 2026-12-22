import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CALCULATORS, getCalculatorBySlug } from "@/data/calculators";
import { SCENARIOS } from "@/data/scenarios";
import { InteractiveCalculator } from "@/components/InteractiveCalculator";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) return {};
  return {
    title: calc.seoTitle,
    description: calc.seoDescription,
    alternates: {
      canonical: `/calculators/${calc.slug}`,
    },
    openGraph: {
      title: calc.seoTitle,
      description: calc.seoDescription,
      url: `https://www.rupeemetric.in/calculators/${calc.slug}`,
      type: "website",
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) notFound();

  const others = CALCULATORS.filter((c) => c.slug !== calc.slug).slice(0, 6);
  const modeSlug =
    calc.calcMode === "fd"
      ? "fd-calculator"
      : calc.calcMode === "emi"
      ? "emi-calculator"
      : calc.calcMode ?? calc.slug;

  const bankScenarios = calc.bankSlug
    ? SCENARIOS.filter((s) =>
        s.slug.startsWith(`${calc.bankSlug}-${calc.calcMode === "emi" ? "home-loan" : "fd"}-`)
      ).slice(0, 12)
    : [];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calc.title,
    url: `https://www.rupeemetric.in/calculators/${calc.slug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: "en-IN",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rupeemetric.in" },
      { "@type": "ListItem", position: 2, name: calc.shortTitle, item: `https://www.rupeemetric.in/calculators/${calc.slug}` },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <span>Calculators</span>
        <span>/</span>
        <span className="font-semibold text-slate-700">{calc.shortTitle}</span>
      </nav>

      <header className="space-y-2">
        <span className="inline-block rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
          {calc.category}
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">
          {calc.title}
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
          {calc.description}
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <InteractiveCalculator
        slug={modeSlug}
        initialAmount={calc.defaultAmount}
        initialRate={calc.defaultRate}
        initialYears={calc.defaultYears}
      />

      {bankScenarios.length > 0 && (
        <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Popular {calc.shortTitle} Scenarios
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {bankScenarios.map((s) => (
              <Link
                key={s.slug}
                href={`/scenarios/${s.slug}`}
                className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
              >
                {s.title} →
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Formula Used</h2>
            <p className="mt-2 rounded-lg bg-slate-100 p-3.5 font-mono text-xs text-slate-800">
              {calc.formulaSummary}
            </p>
          </section>

          <AdSlot slotName="in-content" />

          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-100">
              {calc.faqs.map((faq) => (
                <div key={faq.q} className="py-3.5 first:pt-0 last:pb-0">
                  <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <AdSlot slotName="sidebar" />
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">More Calculators</h3>
            <ul className="mt-3 space-y-2.5">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/calculators/${o.slug}`}
                    className="block rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
                  >
                    {o.shortTitle} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
