import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

// One button system, used everywhere: Primary for the main conversion
// action, Secondary for every quick-action/alternate action (Call,
// WhatsApp, Get the Master Plan). Secondary's hover is a soft green tint
// with the text staying dark green, so it is never white-on-white.
// secondaryOnDark is the one deliberate exception: the same outline
// treatment, recolored for the rare case of sitting directly over a dark
// photo/scrim (the hero) instead of a white/cream section. It is a real
// variant defined once here, never a per-usage className override, so two
// Tailwind classes never fight over the same property in an unpredictable
// order (that was the cause of the earlier white-on-white bug).
type Variant = "primary" | "secondary" | "secondaryOnDark";

// border-2 lives on every variant (base), even primary's invisible
// border-transparent one, so every button renders at the exact same
// outer size regardless of variant. Only setting border-2 on the
// outlined variants would make them a few pixels larger than primary.
const base =
  "inline-flex items-center justify-center gap-2 rounded-xl border-2 px-6 py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "border-transparent bg-brand-900 text-white shadow-card hover:bg-brand-800 hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "border-brand-900 text-brand-900 bg-transparent hover:bg-brand-900/8 hover:border-brand-800 hover:-translate-y-0.5 active:translate-y-0",
  secondaryOnDark:
    "border-white/70 text-white bg-transparent hover:bg-white/10 hover:border-white hover:-translate-y-0.5 active:translate-y-0",
};

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type AnchorButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

export function Button(props: AnchorButtonProps | NativeButtonProps) {
  const { variant = "primary", children, className = "" } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if (props.as === "a") {
    const { as: _as, variant: _v, className: _c, children: _ch, ...rest } = props;
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { as: _as, variant: _v, className: _c, children: _ch, ...rest } =
    props as NativeButtonProps;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
