import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsBriefClient } from "@/components/NewsBriefClient";

export const metadata: Metadata = {
  title: "Finance News Brief & Calculator | RupeeMetric",
  description: "Read quick personal finance takeaways with attribution to original publishers and a smart matched calculator.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NewsBriefPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-stone-200 bg-white p-8 text-sm text-slate-500">
            Loading news brief...
          </div>
        }
      >
        <NewsBriefClient />
      </Suspense>
    </div>
  );
}
