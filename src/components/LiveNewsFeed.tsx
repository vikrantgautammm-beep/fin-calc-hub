"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface NewsItem {
  title: string;
  link: string;
  source: string;
  pubDate: string;
  topic: string;
}

const TOPICS = [
  { id: "all", label: "All Finance" },
  { id: "markets", label: "Markets & SIP" },
  { id: "rates", label: "FD & Home Loans" },
  { id: "tax", label: "Tax & Policy" },
] as const;

function timeAgo(pubDate: string): string {
  if (!pubDate) return "Recent";
  const ts = Date.parse(pubDate);
  if (Number.isNaN(ts)) return "Recent";
  const diffMin = Math.max(1, Math.floor((Date.now() - ts) / 60000));
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}

export function LiveNewsFeed({
  compact = false,
  limit,
}: {
  compact?: boolean;
  limit?: number;
}) {
  const [topic, setTopic] = useState<string>("all");
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  const loadNews = async (selectedTopic: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/news?topic=${encodeURIComponent(selectedTopic)}`);
      if (!res.ok) throw new Error("Unable to load news right now");
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
      setUpdatedAt(data.updatedAt || null);
    } catch {
      setError("Live news feed is temporarily unavailable. Please try again in a moment.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews(topic);
  }, [topic]);

  const displayed = limit ? items.slice(0, limit) : items;

  return (
    <div className="space-y-5">
      {!compact && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopic(t.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  topic === t.id
                    ? "bg-slate-950 text-white"
                    : "border border-stone-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-950"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Feed
            </span>
            {updatedAt && (
              <span className="hidden sm:inline">
                Updated {timeAgo(updatedAt)}
              </span>
            )}
            <button
              type="button"
              onClick={() => loadNews(topic)}
              className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className={`grid gap-4 ${compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {Array.from({ length: compact ? 4 : 6 }).map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-2xl border border-stone-200 bg-white p-5 animate-pulse flex flex-col justify-between"
            >
              <div className="h-3 w-20 rounded bg-stone-200" />
              <div className="space-y-2">
                <div className="h-3.5 w-full rounded bg-stone-200" />
                <div className="h-3.5 w-3/4 rounded bg-stone-200" />
              </div>
              <div className="h-2.5 w-16 rounded bg-stone-100" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center text-sm text-slate-600">
          {error}
        </div>
      ) : displayed.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center text-sm text-slate-600">
          No headlines available right now. Check back shortly.
        </div>
      ) : (
        <div className={`grid gap-4 ${compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {displayed.map((item, idx) => (
            <a
              key={`${item.link}-${idx}`}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all hover:border-emerald-700/60 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="truncate font-bold uppercase tracking-wider text-emerald-800">
                    {item.source}
                  </span>
                  <span className="shrink-0 text-slate-400">
                    {timeAgo(item.pubDate)}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold leading-snug text-slate-900 group-hover:text-emerald-800 line-clamp-3">
                  {item.title}
                </h3>
              </div>
              <span className="mt-4 inline-flex items-center text-xs font-semibold text-emerald-700">
                Read story <span className="ml-1 transition-transform group-hover:translate-x-0.5">↗</span>
              </span>
            </a>
          ))}
        </div>
      )}

      {compact && (
        <div className="flex justify-end">
          <Link href="/news" className="text-xs font-semibold text-emerald-800 hover:underline">
            View all live finance news →
          </Link>
        </div>
      )}
    </div>
  );
}
