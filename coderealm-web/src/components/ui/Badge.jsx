export default function Badge({
  children,
  variant = "default",
  size = "sm",
  className = "",
  leading = null, // optional left icon or dot
}) {
  const base =
    "inline-flex items-center gap-1 rounded-full select-none font-medium " +
    "border shadow-sm";

  const sizes = {
    xs: "text-[10px] px-2 py-0.5",
    sm: "text-[11px] px-2.5 py-0.5",
    md: "text-xs px-3 py-1",
  };

  const variants = {
    // neutral glassy badge
    default: "border-white/10 bg-white/5 text-zinc-200",
    // colorful statuses
    success: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
    warning: "border-amber-400/30 bg-amber-500/15 text-amber-200",
    destructive: "border-rose-400/30 bg-rose-500/15 text-rose-200",
    secondary: "border-indigo-400/30 bg-indigo-500/15 text-indigo-200",
    outline: "border-white/20 bg-transparent text-zinc-200",
  };

  const cls = [
    base,
    sizes[size] || sizes.sm,
    variants[variant] || variants.default,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={cls}>
      {leading ? <span className="inline-grid place-items-center">{leading}</span> : null}
      {children}
    </span>
  );
}
