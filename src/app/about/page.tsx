import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | RupeeMetric",
  description: "Learn about RupeeMetric's mission to make personal finance math transparent and accessible.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-stone-200 bg-white p-7 sm:p-10 shadow-sm space-y-6">
        <div className="space-y-2 border-b border-stone-100 pb-5">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            About
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-slate-950">
            About RupeeMetric
          </h1>
        </div>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
          <p>
            RupeeMetric is an independent financial tools and comparison directory built
            to help individuals, freelancers, creators, and families run clear numbers
            before making borrowing, investing, or pricing decisions.
          </p>
          <p>
            Every calculator runs locally in your browser using transparent standard
            formulas — with zero sign-ups, zero paywalls, and no personal financial
            data ever stored on our servers.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 pt-2">
          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70">
            <p className="tabular-nums text-2xl font-extrabold text-slate-950">8</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Interactive Calculators</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70">
            <p className="tabular-nums text-2xl font-extrabold text-slate-950">56+</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Pre-Calculated Scenarios</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70">
            <p className="tabular-nums text-2xl font-extrabold text-emerald-800">100%</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Private Client-Side Math</p>
          </div>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
          >
            ← Back to Calculators
          </Link>
        </div>
      </div>
    </div>
  );
}
