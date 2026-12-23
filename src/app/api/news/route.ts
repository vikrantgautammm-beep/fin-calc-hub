import { NextRequest, NextResponse } from "next/server";

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  pubDate: string;
  timestamp: number;
  topic: string;
}

const TOPIC_URLS: Record<string, string> = {
  // Official Google News India Business Headlines = real-time breaking stories (minutes/hours old)
  all: "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-IN&gl=IN&ceid=IN:en",
  markets:
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent("(Sensex OR Nifty OR stock market OR mutual fund OR SIP) when:2d") +
    "&hl=en-IN&gl=IN&ceid=IN:en",
  rates:
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent("(RBI OR repo rate OR FD rate OR home loan OR fixed deposit) when:7d") +
    "&hl=en-IN&gl=IN&ceid=IN:en",
  tax:
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent("(income tax OR GST OR ITR OR budget OR SEBI) when:7d") +
    "&hl=en-IN&gl=IN&ceid=IN:en",
};

function decodeHtml(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .trim();
}

function parseRss(xml: string, topic: string): NewsItem[] {
  const items: NewsItem[] = [];
  const seen = new Set<string>();
  const matches = xml.match(/<item>[\s\S]*?<\/item>/g) || [];

  for (const block of matches) {
    const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "";
    const link = block.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim() || "";
    const pubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]?.trim() || "";
    const sourceTag = block.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1] || "";

    let title = decodeHtml(rawTitle);
    let source = decodeHtml(sourceTag);

    if (!source && title.includes(" - ")) {
      const idx = title.lastIndexOf(" - ");
      source = title.slice(idx + 3).trim();
      title = title.slice(0, idx).trim();
    } else if (source && title.endsWith(` - ${source}`)) {
      title = title.slice(0, title.length - source.length - 3).trim();
    }

    const timestamp = Date.parse(pubDate) || 0;
    const key = title.toLowerCase();

    if (title && link.startsWith("http") && !seen.has(key)) {
      seen.add(key);
      items.push({
        title,
        link,
        source: source || "Finance News",
        pubDate,
        timestamp,
        topic,
      });
    }
  }

  // Strictly sort newest first
  return items.sort((a, b) => b.timestamp - a.timestamp).slice(0, 18);
}

export async function GET(req: NextRequest) {
  const rawTopic = (req.nextUrl.searchParams.get("topic") || "all").toLowerCase();
  const topic = rawTopic in TOPIC_URLS ? rawTopic : "all";
  const rssUrl = TOPIC_URLS[topic];

  try {
    const res = await fetch(rssUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; RupeeMetricBot/1.0; +https://rupeemetric.in)",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { items: [], topic, error: "Upstream feed unavailable" },
        { status: 502 }
      );
    }

    const xml = await res.text();
    const items = parseRss(xml, topic);

    return NextResponse.json(
      { items, topic, updatedAt: new Date().toISOString() },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { items: [], topic, error: "Failed to fetch live news" },
      { status: 500 }
    );
  }
}
