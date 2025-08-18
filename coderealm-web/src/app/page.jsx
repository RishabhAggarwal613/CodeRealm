import Hero from "@/components/home/Hero.jsx";
import FeatureGrid from "@/components/home/FeatureGrid.jsx";
import AboutBlock from "@/components/home/AboutBlock.jsx";
import FAQ from "@/components/home/FAQ.jsx";

export default function Page() {
  return (
    <div className="relative">
      {/* subtle page-level accent divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" aria-hidden />

      {/* Hero */}
      <section id="hero" className="relative">
        <Hero />
      </section>

      {/* divider */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="my-6 h-px bg-gradient-to-r from-indigo-500/40 via-cyan-400/30 to-fuchsia-500/40 rounded-full" aria-hidden />
      </div>

      {/* Features */}
      <section id="features" className="relative">
        <FeatureGrid />
      </section>

      {/* divider */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent rounded-full" aria-hidden />
      </div>

      {/* About */}
      <section id="about" className="relative">
        <AboutBlock />
      </section>

      {/* divider */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="my-6 h-px bg-gradient-to-r from-fuchsia-500/35 via-indigo-500/30 to-cyan-400/30 rounded-full" aria-hidden />
      </div>

      {/* FAQ */}
      <section id="faq" className="relative">
        <FAQ />
      </section>
    </div>
  );
}
