import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : "text-left"}>
      <div className={align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <span
            className={`mb-3 inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest ${
              light ? "text-lime-400" : "text-brand-600"
            }`}
          >
            {eyebrow}
          </span>
        )}
        <h2
          className={`heading-accent font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight ${
            align === "center" ? "center" : ""
          } ${light ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
        {intro && (
          <p
            className={`mt-5 text-base leading-relaxed sm:text-lg ${
              light ? "text-white/80" : "text-muted"
            }`}
          >
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  );
}
