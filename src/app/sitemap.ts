import type { MetadataRoute } from "next";
import { CALCULATORS } from "@/data/calculators";
import { SCENARIOS } from "@/data/scenarios";
import { COMPARISONS } from "@/data/comparisons";
import { SALARIES } from "@/data/salaries";
import { GUIDES } from "@/data/guides";

const BASE_URL = "https://rupeemetric.in";
const LAST_MODIFIED = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/news",
    "/scenarios",
    "/compare",
    "/salary",
    "/guides",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: (route === "/news" ? "hourly" : "weekly") as "hourly" | "weekly",
    priority: route === "" ? 1.0 : route === "/news" ? 0.9 : 0.8,
  }));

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

  const salaryRoutes = SALARIES.map((s) => ({
    url: `${BASE_URL}/salary/${s.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const guideRoutes = GUIDES.map((g) => ({
    url: `${BASE_URL}/guides/${g.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [
    ...staticRoutes,
    ...calcRoutes,
    ...scenarioRoutes,
    ...compareRoutes,
    ...salaryRoutes,
    ...guideRoutes,
  ];
}
