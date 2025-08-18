export default function Card({
  as: As = "div",
  variant = "default", // 'default' | 'outline' | 'ghost' | 'muted'
  glow = false,        // colorful ambient border glow
  interactive = false, // subtle lift on hover
  gradient = "from-indigo-500/30 via-cyan-400/25 to-fuchsia-500/25",
  className = "",
  children,
  ...rest
}) {
  const base = "relative rounded-2xl border shadow-sm";
  const variants = {
    default: "border-white/10 bg-white/5 backdrop-blur-xl",
    outline: "border-white/15 bg-transparent",
    ghost: "border-transparent bg-transparent",
    muted: "border-white/10 bg-white/[0.04] backdrop-blur",
  };
  const hover = interactive
    ? "transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(0,229,255,0.18)]"
    : "";

  return (
    <As className={[base, variants[variant] || variants.default, hover, className].join(" ")} {...rest}>
      {glow ? (
        <div
          aria-hidden
          className={`pointer-events-none absolute -inset-[1px] rounded-2xl blur-xl bg-gradient-to-tr ${gradient}`}
        />
      ) : null}
      {/* Content */}
      <div className="relative">{children}</div>
    </As>
  );
}

/* Optional structured subcomponents */
Card.Header = function CardHeader({ className = "", children, ...rest }) {
  return (
    <div
      className={["px-3 py-2 border-b border-white/10", className].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
};

Card.Content = function CardContent({ className = "", children, ...rest }) {
  return (
    <div className={["p-3", className].join(" ")} {...rest}>
      {children}
    </div>
  );
};

Card.Footer = function CardFooter({ className = "", children, ...rest }) {
  return (
    <div
      className={["px-3 py-2 border-t border-white/10", className].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
};
