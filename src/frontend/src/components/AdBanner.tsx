interface AdBannerProps {
  slot: "leaderboard" | "rectangle" | "skyscraper";
  className?: string;
}

const SLOT_SIZES: Record<AdBannerProps["slot"], string> = {
  leaderboard: "w-full h-[90px]",
  rectangle: "w-full h-[250px]",
  skyscraper: "w-full h-[600px]",
};

export function AdBanner({ slot, className = "" }: AdBannerProps) {
  return (
    <div
      className={`${SLOT_SIZES[slot]} bg-muted/30 border border-dashed border-sport-border flex items-center justify-center rounded-sm ${className}`}
    >
      {/* Replace with your Google AdSense code here */}
      <span className="text-xs text-muted-foreground uppercase tracking-widest">
        Advertisement
      </span>
    </div>
  );
}
