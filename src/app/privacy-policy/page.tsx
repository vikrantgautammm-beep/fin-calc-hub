import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | RupeeMetric",
  description: "Privacy Policy and cookie usage disclosure for RupeeMetric.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-5">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="text-sm leading-relaxed text-slate-700">
        Your calculator inputs (such as loan amounts, SIP contributions, and income figures)
        are processed entirely in your browser and are never transmitted to or stored on
        our servers.
      </p>
      <h2 className="text-lg font-bold text-slate-900">Advertising &amp; Cookies</h2>
      <p className="text-sm leading-relaxed text-slate-700">
        We may use third-party advertising partners such as Google AdSense. Google uses
        cookies to serve ads based on a user&apos;s prior visits to this website or other
        websites. You may opt out of personalized advertising by visiting Google Ads Settings.
      </p>
    </div>
  );
}
