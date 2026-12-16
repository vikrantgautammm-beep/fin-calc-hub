import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Disclaimer | RupeeMetric",
  description: "Terms of use and financial disclaimer for RupeeMetric.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-5">
      <h1 className="text-3xl font-extrabold text-slate-900">Terms &amp; Financial Disclaimer</h1>
      <p className="text-sm leading-relaxed text-slate-700">
        All calculators, scenarios, and comparisons on RupeeMetric are provided strictly for
        educational and informational purposes. They do not constitute certified financial,
        tax, or legal advice. Always verify final loan, tax, or investment terms with a
        qualified advisor or financial institution.
      </p>
    </div>
  );
}
