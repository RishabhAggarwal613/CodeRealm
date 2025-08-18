export default function Button({
  as: As = "button",
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  fullWidth = false,
  icon = false, // square icon-only button if true
  ...rest
}) {
  const isLink = As === "a" || typeof rest.href === "string";

  const base =
    "inline-flex items-center justify-center rounded-md font-medium transition " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 " +
    "disabled:opacity-50 disabled:cursor-not-allowed";

  const sizes = {
    xs: "h-7 px-2 text-[11px]",
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-5 text-base",
  };

  const iconSizes = {
    xs: "h-7 w-7",
    sm: "h-9 w-9",
    md: "h-10 w-10",
    lg: "h-11 w-11",
  };

  const variants = {
    primary:
      "text-white border border-white/10 " +
      "bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 " +
      "shadow hover:shadow-[0_0_20px_rgba(0,229,255,0.25)]",
    secondary:
      "text-zinc-100 border border-white/10 bg-white/5 hover:bg-white/10 " +
      "shadow-sm",
    ghost:
      "text-zinc-300 hover:text-zinc-100 hover:bg-white/10 " +
      "border border-transparent",
    outline:
      "text-zinc-100 border border-white/15 bg-transparent hover:bg-white/5",
    destructive:
      "text-white bg-rose-600 hover:bg-rose-500 " +
      "border border-white/10",
  };

  const sizeClass = icon ? iconSizes[size] || iconSizes.md : sizes[size] || sizes.md;
  const variantClass = variants[variant] || variants.primary;
  const widthClass = fullWidth ? "w-full" : "";

  const cls = [base, sizeClass, variantClass, widthClass, className].filter(Boolean).join(" ");

  const sharedProps = {
    className: cls,
    ...rest,
  };

  // Properly “disable” links
  if (isLink) {
    if (disabled) {
      sharedProps["aria-disabled"] = "true";
      sharedProps.tabIndex = -1;
      sharedProps.className += " pointer-events-none";
    }
    return <As {...sharedProps}>{children}</As>;
  }

  return (
    <As disabled={disabled} {...sharedProps}>
      {children}
    </As>
  );
}
