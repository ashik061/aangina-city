import type { LucideIcon } from "lucide-react";

/**
 * Duotone-style icon tile: a lime→green gradient badge on a cream tile,
 * echoing the client's existing amenity graphics.
 */
export function IconTile({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "md" | "sm" }) {
  const tile = size === "sm" ? "h-12 w-12" : "h-16 w-16";
  const badge = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const iconSize = size === "sm" ? 18 : 22;

  return (
    <div
      className={`flex ${tile} shrink-0 items-center justify-center rounded-2xl bg-cream`}
      aria-hidden="true"
    >
      <div
        className={`flex ${badge} items-center justify-center rounded-full bg-gradient-to-br from-lime-400 to-brand-700`}
      >
        <Icon size={iconSize} strokeWidth={2.25} className="text-white" />
      </div>
    </div>
  );
}
