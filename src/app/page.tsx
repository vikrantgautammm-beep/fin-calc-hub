import Link from "next/link";
import { CALCULATORS } from "@/data/calculators";
import { SCENARIOS } from "@/data/scenarios";
import { COMPARISONS } from "@/data/comparisons";
import { GUIDES } from "@/data/guides";
import { SALARIES } from "@/data/salaries";
import { AdSlot } from "@/components/AdSlot";
import { HeroQuickCalc, HomeCalculatorExplorer } from "@/components/HomeDirectory";
import { CroreGoalWidget } from "@/components/CroreGoalWidget";
import { LiveNewsFeed } from "@/components/LiveNewsFeed";

export default function HomePage() {
  const featuredScenarios = [
    SCENARIOS.find((s) => s.slug === "5000-sip-for-10-years"),
    SCENARIOS.find((s) => s.slug === "10000-sip-for-15-years"),
    SCENARIOS.find((s) => s.slug === "25000-sip-for-20-years"),
    SCENARIOS.find((s) => s.slug === "25-lakh-loan-emi-for-20-years"),
    SCENARIOS.find((s) => s.slug === "50-lakh-loan-emi-for-20-years"),
    SCENARIOS.find((s) => s.slug === "1000-monthly-investment-for-20-years"),
  ].filter(Boolean);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "RupeeMetric",
    url: "https://rupeemetric.in",
    inLanguage: "en-IN",
    description:
      "Free interactive finance calculators (SIP, EMI, Compound Interest, GST, Freelance Rate), pre-calculated scenarios, and financial comparisons.",
    publisher: {
      "@type": "Organization",
      name: "RupeeMetric",
      url: "https://rupeemetric.in",
      logo: "https://rupeemetric.in/icon-192.png",
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      {/* Editorial Hero + Live Interactive Widget */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center border-b border-stone-200 pb-12">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Free Money Tools · SIP · Home Loan EMI · Tax · Freelance
          </div>
          <h1 className="font-display text-3xl leading-[1.12] tracking-tight text-slate-950 sm:text-5xl">
            Plan your <span className="text-emerald-700">investments, loans &amp; taxes</span> in seconds.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            RupeeMetric gives you instant, transparent calculators for SIPs, EMIs,
            compound interest, GST, and creator/freelance rates — plus{" "}
            <strong className="font-semibold text-slate-900">{SCENARIOS.length} pre-calculated scenarios</strong>{" "}
            and unbiased side-by-side comparisons.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-1 max-w-lg">
            <div className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5">
              <p className="tabular-nums text-lg font-extrabold text-slate-950">{CALCULATORS.length}</p>
              <p className="text-[11px] font-medium text-slate-500">Live Calculators</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5">
              <p className="tabular-nums text-lg font-extrabold text-slate-950">{SCENARIOS.length}+</p>
              <p className="text-[11px] font-medium text-slate-500">Scenario Guides</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5">
              <p className="tabular-nums text-lg font-extrabold text-emerald-800">4</p>
              <p className="text-[11px] font-medium text-slate-500">Currencies (₹ $ € £)</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#calculators"
              className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 transition-colors"
            >
              Browse All Calculators ↓
            </Link>
            <Link
              href="/compare"
              className="rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-950 transition-colors"
            >
              Compare SIP vs FD &amp; More
            </Link>
          </div>
        </div>

        {/* Live Interactive Quick Calculator */}
        <div className="lg:col-span-5">
          <HeroQuickCalc />
        </div>
      </section>

      {/* 4-Card Intent Selector (Hick's Law — guides visitors in 1 tap) */}
      <section className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
          What do you want to calculate today?
        </p>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/calculators/sip-calculator",
              tag: "WEALTH",
              title: "Grow My Savings",
              desc: "SIP, Lump Sum, Post Office FD, PPF & SSY returns",
              accent: "border-emerald-200 hover:border-emerald-600 bg-emerald-50/40",
            },
            {
              href: "/calculators/emi-calculator",
              tag: "LOANS",
              title: "Plan a Loan & Save EMI",
              desc: "SBI, HDFC, ICICI Home/Car EMI & prepayment math",
              accent: "border-amber-200 hover:border-amber-600 bg-amber-50/40",
            },
            {
              href: "/salary",
              tag: "CAREER & TAX",
              title: "Check In-Hand Salary",
              desc: "3–100 LPA take-home pay, New vs Old Tax Regime",
              accent: "border-blue-200 hover:border-blue-600 bg-blue-50/40",
            },
            {
              href: "/news",
              tag: "LIVE FEED",
              title: "Read Breaking Finance",
              desc: "Live RBI rates, Nifty/Sensex, gold & tax headlines",
              accent: "border-stone-200 hover:border-slate-500 bg-white",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group rounded-2xl border p-4.5 transition-all hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.98] ${card.accent}`}
            >
              <span className="text-[10px] font-bold tracking-widest text-slate-500">
                {card.tag}
              </span>
              <h2 className="mt-1 text-base font-bold text-slate-950 group-hover:text-emerald-800 transition-colors">
                {card.title} →
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {card.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <AdSlot slotName="top-banner" />

      {/* Interactive ₹1 Crore Goal Simulator */}
      <CroreGoalWidget />

      {/* Searchable & Filterable Calculator Directory */}
      <HomeCalculatorExplorer
        calculators={CALCULATORS}
        scenarios={SCENARIOS}
        comparisons={COMPARISONS}
      />

      {/* Programmatic Scenarios */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              Bank &amp; Post Office Hub
            </p>
            <h2 className="font-display text-3xl text-slate-950 sm:text-4xl">
              Top FD &amp; Govt Scheme Calculators
            </h2>
          </div>
          <Link href="/scenarios" className="text-sm font-semibold text-emerald-800 hover:underline">
            All {SCENARIOS.length} →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { href: "/calculators/post-office-fd-calculator", label: "Post Office FD", sub: "7.5% p.a." },
            { href: "/calculators/sbi-fd-calculator", label: "SBI FD Calc", sub: "7.0% p.a." },
            { href: "/calculators/axis-fd-calculator", label: "Axis FD Calc", sub: "7.2% p.a." },
            { href: "/calculators/hdfc-fd-calculator", label: "HDFC FD Calc", sub: "7.25% p.a." },
            { href: "/calculators/icici-fd-calculator", label: "ICICI FD Calc", sub: "7.25% p.a." },
            { href: "/calculators/post-office-rd-calculator", label: "Post Office RD", sub: "6.7% Govt" },
            { href: "/calculators/post-office-mis-calculator", label: "Post Office MIS", sub: "7.4% Monthly" },
            { href: "/calculators/ppf-calculator", label: "PPF Calculator", sub: "7.1% Tax-Free" },
            { href: "/calculators/ssy-calculator", label: "SSY Calculator", sub: "8.2% Tax-Free" },
            { href: "/calculators/scss-calculator", label: "SCSS Calculator", sub: "8.2% Quarterly" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-stone-200 bg-white px-3.5 py-3 hover:border-emerald-700 hover:shadow-sm transition-all"
            >
              <p className="text-xs font-bold text-slate-900">{item.label}</p>
              <p className="text-[11px] font-medium text-emerald-700 mt-0.5">{item.sub}</p>
            </Link>
          ))}
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 pt-2">
          {featuredScenarios.map(
            (sc) =>
              sc && (
                <Link
                  key={sc.slug}
                  href={`/scenarios/${sc.slug}`}
                  className="group rounded-xl border border-stone-200 bg-white p-4.5 hover:border-emerald-700/50 hover:shadow-sm transition-all"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                    {sc.type.toUpperCase()} Schedule
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-emerald-800">
                    {sc.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {sc.highlightNote}
                  </p>
                </Link>
              )
          )}
        </div>
      </section>

      <AdSlot slotName="in-content" />

      {/* Comparisons */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              Decision Guides
            </p>
            <h2 className="font-display text-3xl text-slate-950 sm:text-4xl">
              Side-by-Side Comparisons
            </h2>
          </div>
          <Link href="/compare" className="text-sm font-semibold text-emerald-800 hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMPARISONS.slice(0, 8).map((cmp) => (
            <Link
              key={cmp.slug}
              href={`/compare/${cmp.slug}`}
              className="group rounded-2xl border border-stone-200 bg-white p-5 hover:border-emerald-700/50 hover:shadow-md transition-all"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {cmp.category}
              </span>
              <h3 className="mt-2 text-sm font-bold text-slate-950 group-hover:text-emerald-800">
                {cmp.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                {cmp.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* In-Hand Salary & Guides Hub */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                Salary Breakdowns
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-slate-950">
                Popular CTC to In-Hand
              </h2>
            </div>
            <Link href="/salary" className="text-xs font-semibold text-emerald-800 hover:underline">
              All {SALARIES.length} →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {[6, 8, 10, 12, 15, 20, 25, 30, 50].map((lpa) => (
              <Link
                key={lpa}
                href={`/salary/${lpa}-lpa-in-hand-salary`}
                className="rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-xs font-bold text-slate-800 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
              >
                {lpa} LPA In-Hand →
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                Playbooks
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-slate-950">
                Practical Money Guides
              </h2>
            </div>
            <Link href="/guides" className="text-xs font-semibold text-emerald-800 hover:underline">
              All {GUIDES.length} →
            </Link>
          </div>
          <div className="space-y-2.5">
            {GUIDES.slice(0, 3).map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="block rounded-xl border border-stone-200 bg-white px-4 py-3 hover:border-emerald-700 transition-colors"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  {g.category} · {g.readTime}
                </span>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{g.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Live Finance News Strip */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Updates
            </p>
            <h2 className="font-display text-3xl text-slate-950 sm:text-4xl">
              Latest India Finance News
            </h2>
          </div>
          <Link href="/news" className="text-sm font-semibold text-emerald-800 hover:underline">
            All News →
          </Link>
        </div>
        <LiveNewsFeed compact limit={4} />
      </section>
    </div>
  );
}
