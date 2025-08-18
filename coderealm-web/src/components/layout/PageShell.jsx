export default function PageShell({ title, subtitle, children }) {
  return (
    <main
      role="main"
      className="
        relative mx-auto w-full max-w-6xl px-4
        flex flex-col
        min-h-[calc(100dvh-4rem)] md:min-h-[calc(100vh-4rem)]
        overflow-visible py-8 md:py-10
      "
    >
      {/* solid page hairlines */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-600 via-cyan-500 to-fuchsia-600"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-indigo-600 via-cyan-500 to-fuchsia-600"
      />

      {(title || subtitle) ? (
        <header className="mb-6">
          {title ? (
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300">
              {title}
            </h1>
          ) : null}
          {subtitle ? (
            <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
          ) : null}
          <div
            aria-hidden
            className="mt-4 h-px w-full rounded bg-gradient-to-r from-indigo-600 via-cyan-500 to-fuchsia-600"
          />
        </header>
      ) : null}

      {/* content fills remaining height */}
      <div className="relative flex-1">{children}</div>
    </main>
  );
}
