import { NextRequest, NextResponse } from "next/server";

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  pubDate: string;
  topic: string;
}

const TOPIC_QUERIES: Record<string, string> = {
  all: "India personal finance RBI mutual fund SIP",
  markets: "Sensex Nifty mutual fund SIP India",
  rates: "RBI repo rate FD interest rate home loan India",
  tax: "India income tax GST budget personal finance",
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
  const matches = xml.match(/<item>[\s\S]*?<\/item>/g) || [];

  for (const block of matches.slice(0, 18)) {
    const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "";
    const link = block.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim() || "";
    const pubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]?.trim() || "";
    const sourceTag = block.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1] || "";

    let title = decodeHtml(rawTitle);
    let source = decodeHtml(sourceTag);

    // Google News titles often end with " - Source Name"
    if (!source && title.includes(" - ")) {
      const idx = title.lastIndexOf(" - ");
      source = title.slice(idx + 3).trim();
      title = title.slice(0, idx).trim();
    } else if (source && title.endsWith(` - ${source}`)) {
      title = title.slice(0, title.length - source.length - 3).trim();
    }

    if (title && link.startsWith("http")) {
      items.push({
        title,
        link,
        source: source || "Finance News",
        pubDate,
        topic,
      });
    }
  }

  return items;
}

export async function GET(req: NextRequest) {
  const rawTopic = (req.nextUrl.searchParams.get("topic") || "all").toLowerCase();
  const topic = rawTopic in TOPIC_QUERIES ? rawTopic : "all";
  const query = encodeURIComponent(TOPIC_QUERIES[topic]);
  const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=en-IN&gl=IN&ceid=IN:en`;

  try {
    const res = await fetch(rssUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; RupeeMetricBot/1.0; +https://rupeemetric.in)",
      },
      next: { revalidate: 900 },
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
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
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
