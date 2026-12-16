interface AdSlotProps {
  slotName: "top-banner" | "in-content" | "sidebar" | "bottom-banner";
  className?: string;
}

/**
 * Clean AdSense Auto-Ads & Display Slot container.
 * Once individual ad-unit slot IDs are created in AdSense, you can render <ins className="adsbygoogle" /> here.
 */
export function AdSlot({ slotName, className = "" }: AdSlotProps) {
  return (
    <div
      data-ad-slot={slotName}
      className={`w-full ${className}`}
      aria-hidden="true"
    />
  );
}
