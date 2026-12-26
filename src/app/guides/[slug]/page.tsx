import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuideBySlug, GUIDES } from "@/data/guides";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuideBySlug(slug);
  if (!g) return {};
  return {
    title: g.seoTitle,
    description: g.seoDescription,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      title: g.seoTitle,
      description: g.seoDescription,
      url: `https://rupeemetric.in/guides/${g.slug}`,
      type: "article",
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = getGuideBySlug(slug);
  if (!g) notFound();

  const others = GUIDES.filter((item) => item.slug !== g.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.seoDescription,
    dateModified: "2026-12-26",
    author: { "@type": "Organization", name: "RupeeMetric Editorial Team" },
    publisher: { "@type": "Organization", name: "RupeeMetric", url: "https://rupeemetric.in" },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rupeemetric.in" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://rupeemetric.in/guides" },
      { "@type": "ListItem", position: 3, name: g.title, item: `https://rupeemetric.in/guides/${g.slug}` },
    ],
  };

  const faqJsonLd =
    g.faqs && g.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: g.faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <nav className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <Link href="/guides" className="hover:text-emerald-700">Guides</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">{g.category}</span>
      </nav>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-emerald-800">{g.category}</span>
          <span className="text-slate-500">{g.readTime}</span>
          <span className="text-slate-400">• Updated Dec 2026</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-slate-950">{g.title}</h1>
        <p className="text-base leading-relaxed text-slate-600">{g.intro}</p>

        {g.keyTakeaway && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-900">
              Key Takeaway
            </p>
            <p className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-emerald-950">
              {g.keyTakeaway}
            </p>
          </div>
        )}
      </header>

      <AdSlot slotName="top-banner" />

      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-7 shadow-sm">
        {g.sections.map((sec) => (
          <section key={sec.heading} className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-950">{sec.heading}</h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">{sec.body}</p>
            {sec.points && sec.points.length > 0 && (
              <ul className="mt-2 space-y-1.5 pl-5 list-disc text-sm sm:text-base text-slate-700 marker:text-emerald-700">
                {sec.points.map((pt) => (
                  <li key={pt} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {g.table && (
          <section className="space-y-3 pt-2">
            <h2 className="text-lg sm:text-xl font-bold text-slate-950">{g.table.caption}</h2>
            <div className="overflow-x-auto rounded-xl border border-stone-200">
              <table className="min-w-full divide-y divide-stone-200 text-left text-xs sm:text-sm">
                <thead className="bg-stone-50">
                  <tr>
                    {g.table.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="whitespace-nowrap px-4 py-3 font-bold text-slate-900"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 bg-white">
                  {g.table.rows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 1 ? "bg-stone-50/40" : ""}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 leading-relaxed ${
                            cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-700 tabular-nums"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <Link
            href={`/calculators/${g.relatedCalculatorSlug}`}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-800 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
          >
            {g.relatedCalculatorLabel || "Try the Interactive Calculator for This Guide"} →
          </Link>
          <p className="text-[11px] text-slate-500">
            Educational guide only. Verify tax/rate changes with official circulars.
          </p>
        </div>
      </div>

      {g.faqs && g.faqs.length > 0 && (
        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl font-bold text-slate-950">Frequently Asked Questions</h2>
          <div className="divide-y divide-stone-100">
            {g.faqs.map((faq) => (
              <div key={faq.q} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">{faq.q}</h3>
                <p className="text-sm leading-relaxed text-slate-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <AdSlot slotName="in-content" />

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">More RupeeMetric Guides</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/guides/${o.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-emerald-700 transition-colors"
            >
              {o.title} →
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
