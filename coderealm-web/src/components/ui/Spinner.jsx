"use client";

export default function Spinner({
  className = "",
  size = "md",           // 'xs' | 'sm' | 'md' | 'lg'
  variant = "ring",      // 'ring' | 'dots'
  glow = false,          // subtle colorful glow
  label = null,          // optional visible label text
  title = "Loading…",
  ...rest
}) {
  const px = (
    {
      xs: 14,
      sm: 16,
      md: 20,
      lg: 24,
    }[size] || 20
  );

  const stroke = (
    {
      xs: 2,
      sm: 2,
      md: 2.5,
      lg: 3,
    }[size] || 2.5
  );

  const glowCls = glow ? "drop-shadow-[0_0_14px_rgba(0,229,255,0.35)]" : "";

  const Ring = (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`animate-spin text-current ${glowCls} ${className}`}
      {...rest}
    >
      {/* track */}
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth={stroke} />
      {/* arc */}
      <circle
        cx="12"
        cy="12"
        r="9.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeDasharray="60 188"
        strokeLinecap="round"
      />
    </svg>
  );

  const Dots = (
    <span className={`inline-flex items-center gap-[3px] ${className}`} {...rest}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{ width: px / 3, height: px / 3, animationDelay: `${i * 0.12}s` }}
          className={`inline-block rounded-full bg-current opacity-70 animate-bounce`}
        />
      ))}
    </span>
  );

  const core = variant === "dots" ? Dots : Ring;

  // If label provided, wrap with accessible container
  if (label) {
    return (
      <span role="status" aria-live="polite" title={title} className="inline-flex items-center gap-2">
        {core}
        <span className="text-xs text-zinc-400">{label}</span>
      </span>
    );
  }

  return (
    <span role="status" aria-label={title} title={title} className="inline-flex">
      {core}
      <span className="sr-only">{title}</span>
    </span>
  );
}
