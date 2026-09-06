import Image from "next/image";
import { siteConfig } from "@/config/site";

/**
 * Horizontal logo. Use tone="dark" (the real dark-on-transparent artwork)
 * over light backgrounds (navbar), and tone="light" (the real
 * white-on-transparent variant) over deep green (footer). No backing plate
 * needed since both are real, purpose-made client assets.
 */
export function Logo({
  alt,
  tone = "dark",
  className = "",
}: {
  alt: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const src = tone === "light" ? siteConfig.logoHorizontalWhite : siteConfig.logoHorizontal;

  return (
    <Image
      src={src}
      alt={alt}
      width={200}
      height={52}
      className={`w-auto ${className}`}
      priority={tone === "dark"}
    />
  );
}
