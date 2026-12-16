import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | RupeeMetric",
  description: "Get in touch with the RupeeMetric team for feedback, corrections, or partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-5">
      <h1 className="text-3xl font-extrabold text-slate-900">Contact Us</h1>
      <p className="text-sm leading-relaxed text-slate-700">
        Have a suggestion for a new calculator, spotted a formula discrepancy, or want to
        partner with us? Reach out via email:
      </p>
      <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm font-semibold text-slate-800">
        Email: hello@rupeemetric.in
      </div>
    </div>
  );
}
