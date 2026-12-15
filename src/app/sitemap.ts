import type { MetadataRoute } from "next";
import { CALCULATORS } from "@/data/calculators";
import { SCENARIOS } from "@/data/scenarios";
import { COMPARISONS } from "@/data/comparisons";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://fin-calc-hub-ten.vercel.app";

const LAST_MODIFIED = "2026-12-15";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/scenarios", "/compare", "/about", "/contact", "/privacy-policy", "/terms"].map(
    (route) => ({
      url: `${BASE_URL}${route}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  const calcRoutes = CALCULATORS.map((c) => ({
    url: `${BASE_URL}/calculators/${c.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const scenarioRoutes = SCENARIOS.map((s) => ({
    url: `${BASE_URL}/scenarios/${s.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const compareRoutes = COMPARISONS.map((c) => ({
    url: `${BASE_URL}/compare/${c.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...calcRoutes, ...scenarioRoutes, ...compareRoutes];
}
