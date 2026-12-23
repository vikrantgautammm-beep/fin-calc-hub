"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface TickerItem {
  title: string;
  link: string;
  source: string;
}

export function NewsTicker() {
  const [items, setItems] = useState<TickerItem[]>([]);

  useEffect(() => {
    fetch("/api/news?topic=all")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items.slice(0, 6));
        }
      })
      .catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="border-b border-stone-200 bg-slate-950 text-white overflow-hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
        <Link
          href="/news"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-emerald-500 transition-colors"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          Live
        </Link>
        <div className="overflow-hidden whitespace-nowrap flex-1">
          <div className="inline-flex gap-8 animate-ticker hover:[animation-play-state:paused]">
            {[...items, ...items].map((it, idx) => (
              <a
                key={`${it.link}-${idx}`}
                href={it.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-medium text-slate-200 hover:text-emerald-300 transition-colors"
              >
                <span className="text-emerald-400 font-semibold mr-1.5">{it.source}:</span>
                {it.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
