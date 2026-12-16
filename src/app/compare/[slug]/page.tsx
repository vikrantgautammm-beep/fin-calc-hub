import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPARISONS, getComparisonBySlug } from "@/data/comparisons";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmp = getComparisonBySlug(slug);
  if (!cmp) return {};
  return {
    title: `${cmp.seoTitle} | RupeeMetric`,
    description: cmp.seoDescription,
    alternates: {
      canonical: `/compare/${cmp.slug}`,
    },
    openGraph: {
      title: `${cmp.seoTitle} | RupeeMetric`,
      description: cmp.seoDescription,
      url: `https://www.rupeemetric.in/compare/${cmp.slug}`,
      type: "article",
    },
  };
}

export default async function ComparisonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cmp = getComparisonBySlug(slug);
  if (!cmp) notFound();

  const others = COMPARISONS.filter((c) => c.slug !== cmp.slug).slice(0, 4);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cmp.title,
    description: cmp.seoDescription,
    author: { "@type": "Organization", name: "RupeeMetric" },
    publisher: { "@type": "Organization", name: "RupeeMetric", url: "https://www.rupeemetric.in" },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rupeemetric.in" },
      { "@type": "ListItem", position: 2, name: "Compare", item: "https://www.rupeemetric.in/compare" },
      { "@type": "ListItem", position: 3, name: cmp.title, item: `https://www.rupeemetric.in/compare/${cmp.slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <Link href="/compare" className="hover:text-emerald-700">Compare</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">{cmp.title}</span>
      </nav>

      <header className="space-y-2">
        <span className="inline-block rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
          {cmp.category} Comparison
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">
          {cmp.title}
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          {cmp.summary}
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="px-4 py-3.5 font-semibold">Feature</th>
              <th className="px-4 py-3.5 font-semibold text-emerald-300">{cmp.optionAName}</th>
              <th className="px-4 py-3.5 font-semibold text-blue-300">{cmp.optionBName}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cmp.rows.map((r) => (
              <tr key={r.feature} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-slate-900">{r.feature}</td>
                <td className="px-4 py-3 text-slate-700">{r.optionA}</td>
                <td className="px-4 py-3 text-slate-700">{r.optionB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
          <h2 className="text-base font-bold text-emerald-950">
            When to choose {cmp.optionAName}
          </h2>
          <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            {cmp.bestForA.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
          <h2 className="text-base font-bold text-blue-950">
            When to choose {cmp.optionBName}
          </h2>
          <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            {cmp.bestForB.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Bottom-Line Verdict</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{cmp.verdict}</p>
        <div className="mt-4">
          <Link
            href={`/calculators/${cmp.relatedCalculatorSlug}`}
            className="inline-flex items-center rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
          >
            Run Your Numbers in the Calculator →
          </Link>
        </div>
      </section>

      <AdSlot slotName="in-content" />

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">More Comparisons</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/compare/${o.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-emerald-400"
            >
              {o.title} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
