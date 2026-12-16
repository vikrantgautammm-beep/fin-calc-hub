import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800 text-sm font-bold tracking-tight text-white shadow-sm group-hover:bg-emerald-700 transition-colors">
            RM
          </span>
          <div className="leading-tight">
            <span className="text-[17px] font-bold tracking-tight text-slate-900">
              Rupee<span className="text-emerald-700">Metric</span>
            </span>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Financial Math &amp; Comparisons
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600">
          <Link href="/#calculators" className="hover:text-slate-950 transition-colors">
            Calculators
          </Link>
          <Link href="/salary" className="hover:text-slate-950 transition-colors">
            Salary
          </Link>
          <Link href="/scenarios" className="hidden md:inline-block hover:text-slate-950 transition-colors">
            Scenarios
          </Link>
          <Link href="/compare" className="hidden sm:inline-block hover:text-slate-950 transition-colors">
            Compare
          </Link>
          <Link href="/guides" className="hover:text-slate-950 transition-colors">
            Guides
          </Link>
        </nav>
      </div>
    </header>
  );
}
