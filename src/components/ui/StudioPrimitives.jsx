import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * Shared theme-aware primary & secondary CTA button foundation.
 * Consumes --gb-* tokens so it adapts cleanly between Light Editorial and Dark Architectural themes.
 */
export function StudioButton({
  variant = "primary",
  size = "md",
  to,
  href,
  className,
  children,
  ...props
}) {
  const sizeClass =
    size === "sm"
      ? "px-4 py-2 text-xs"
      : size === "lg"
      ? "px-7 py-3.5 text-sm sm:text-base"
      : "px-6 py-3 text-sm";

  const variantClass =
    variant === "secondary" ? "gb-btn-secondary" : "gb-btn-primary";

  const classes = cn(variantClass, sizeClass, className);

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}

/**
 * Shared animated hairline link compatible with both Light Editorial and Dark Architectural themes.
 */
export function StudioLink({ to, href, className, children, ...props }) {
  const classes = cn("gb-link-underline text-sm font-medium", className);

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}

/**
 * Shared technical monospace eyebrow with consistent accent hairline.
 */
export function StudioEyebrow({ children, className }) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className="h-px w-8 shrink-0"
        style={{ backgroundColor: "var(--gb-accent)" }}
      />
      <span
        className="gb-type-mono text-[11px] font-medium"
        style={{ color: "var(--gb-accent)" }}
      >
        {children}
      </span>
    </div>
  );
}

export function StudioDivider({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-px w-full", className)}
      style={{ backgroundColor: "var(--gb-border)" }}
    />
  );
}
