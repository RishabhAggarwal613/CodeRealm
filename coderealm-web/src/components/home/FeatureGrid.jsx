import { Code, Mic, Users, Sparkles } from "lucide-react";

const FEATURES = [
  { icon: Code, title: "Realtime editor", text: "Low-latency shared editing with Monaco." },
  { icon: Mic, title: "Voice built-in", text: "WebRTC voice with mute and device controls." },
  { icon: Users, title: "Rooms & presence", text: "See cursors, members, and roles in real time." },
  { icon: Sparkles, title: "AI assist", text: "Explain code, draft tests, and refactor safely." },
];

const GRADIENTS = [
  "from-indigo-500 to-cyan-400",
  "from-pink-500 to-rose-400",
  "from-emerald-400 to-teal-400",
  "from-fuchsia-500 to-violet-500",
];

export default function FeatureGrid() {
  return (
    <section className="relative py-12">
      {/* subtle divider */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.45),_transparent_60%)]" />
        <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full blur-3xl opacity-30 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.35),_transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          const grad = GRADIENTS[i % GRADIENTS.length];
          return (
            <div key={i} className="relative group">
              {/* glow frame */}
              <div
                aria-hidden
                className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-tr ${grad} blur-xl opacity-60 group-hover:opacity-90 transition-opacity`}
              />
              {/* card */}
              <div className="relative h-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 transition-transform duration-200 group-hover:-translate-y-0.5 shadow-2xl">
                {/* icon chip */}
                <div
                  className={`inline-grid place-items-center h-10 w-10 rounded-xl bg-gradient-to-br ${grad} shadow-[0_0_22px_rgba(0,0,0,0.25)]`}
                >
                  <Icon className="h-5 w-5 text-white" aria-hidden />
                </div>

                <div className="mt-3 font-medium bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">
                  {f.title}
                </div>
                <p className="mt-1 text-sm text-zinc-400">{f.text}</p>

                {/* bottom accent */}
                <div
                  aria-hidden
                  className={`mt-4 h-px w-full rounded bg-gradient-to-r ${grad} opacity-40 group-hover:opacity-70`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
