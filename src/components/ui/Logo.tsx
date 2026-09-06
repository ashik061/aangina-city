import Image from "next/image";
import { siteConfig } from "@/config/site";

/**
 * The horizontal logo is dark green artwork on a transparent background, so
 * it needs a light backing plate wherever it sits over dark green or imagery
 * (navbar, footer). Falls back to the square mark if the horizontal file is
 * ever removed.
 */
export function Logo({ alt, className = "" }: { alt: string; className?: string }) {
  const src = siteConfig.logoHorizontalExists ? siteConfig.logoHorizontal : siteConfig.logo;

  return (
    <span
      className={`inline-flex items-center rounded-lg bg-white/95 px-3 py-1.5 shadow-sm ${className}`}
    >
      <Image src={src} alt={alt} width={160} height={42} className="h-full w-auto" priority />
    </span>
  );
}
