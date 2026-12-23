"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/#calculators", label: "Tools", match: (p: string) => p.startsWith("/calculators") || p.startsWith("/scenarios") },
  { href: "/salary", label: "Salary", match: (p: string) => p.startsWith("/salary") },
  { href: "/news", label: "News", live: true, match: (p: string) => p.startsWith("/news") },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-stone-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4">
        {TABS.map((t) => {
          const active = t.match(pathname);
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`flex flex-col items-center justify-center py-2.5 text-[11px] font-semibold transition-colors active:bg-stone-100 ${
                active ? "text-emerald-800" : "text-slate-500"
              }`}
            >
              <span className="inline-flex items-center gap-1">
                {t.live && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                {t.label}
              </span>
              {active && <span className="mt-1 h-0.5 w-5 rounded-full bg-emerald-700" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
