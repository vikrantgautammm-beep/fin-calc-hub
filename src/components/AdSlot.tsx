interface AdSlotProps {
  slotName: "top-banner" | "in-content" | "sidebar" | "bottom-banner";
  className?: string;
}

const SLOT_SIZES: Record<AdSlotProps["slotName"], string> = {
  "top-banner": "min-h-[90px]",
  "in-content": "min-h-[120px]",
  sidebar: "min-h-[250px]",
  "bottom-banner": "min-h-[90px]",
};

/**
 * AdSense-ready responsive ad container.
 * Replace the inner placeholder with your <ins className="adsbygoogle" ... /> snippet once AdSense is approved.
 */
export function AdSlot({ slotName, className = "" }: AdSlotProps) {
  return (
    <aside
      aria-label="Advertisement"
      className={`w-full rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex flex-col items-center justify-center text-center px-4 py-3 ${SLOT_SIZES[slotName]} ${className}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        Advertisement · {slotName}
      </span>
      <span className="text-xs text-slate-400 mt-0.5">
        Responsive Google AdSense Unit
      </span>
    </aside>
  );
}
