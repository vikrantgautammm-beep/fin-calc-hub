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
      url: `https://www.rupeemetric.in/guides/${g.slug}`,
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
    author: { "@type": "Organization", name: "RupeeMetric" },
    publisher: { "@type": "Organization", name: "RupeeMetric", url: "https://www.rupeemetric.in" },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rupeemetric.in" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.rupeemetric.in/guides" },
      { "@type": "ListItem", position: 3, name: g.title, item: `https://www.rupeemetric.in/guides/${g.slug}` },
    ],
  };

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

      <nav className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <Link href="/guides" className="hover:text-emerald-700">Guides</Link>
        <span>/</span>
        <span className="font-semibold text-slate-700">{g.category}</span>
      </nav>

      <header className="space-y-3">
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-emerald-800">{g.category}</span>
          <span className="text-slate-500">{g.readTime}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-slate-950">{g.title}</h1>
        <p className="text-base leading-relaxed text-slate-600">{g.intro}</p>
      </header>

      <AdSlot slotName="top-banner" />

      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        {g.sections.map((sec) => (
          <section key={sec.heading} className="space-y-2">
            <h2 className="text-lg font-bold text-slate-950">{sec.heading}</h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">{sec.body}</p>
          </section>
        ))}

        <div className="pt-4 border-t border-stone-100">
          <Link
            href={`/calculators/${g.relatedCalculatorSlug}`}
            className="inline-flex items-center rounded-xl bg-emerald-800 px-5 py-3 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
          >
            Try the Interactive Calculator for This Guide →
          </Link>
        </div>
      </div>

      <AdSlot slotName="in-content" />

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">More RupeeMetric Guides</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/guides/${o.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-emerald-700"
            >
              {o.title} →
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
