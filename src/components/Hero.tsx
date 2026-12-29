import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Premium luxury fabrics by Shandilya Fabric"
          className="h-full w-full object-cover animate-slowZoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/60 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/70 via-transparent to-ink-950/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-6 animate-fadeIn text-xs font-medium uppercase tracking-widest3 text-champagne-300">
          Premium Textile Manufacturer & Wholesaler
        </p>
        <h1 className="animate-fadeUp font-serif text-4xl leading-tight text-champagne-50 text-balance sm:text-6xl md:text-7xl">
          Weaving Excellence into
          <span className="block text-shimmer animate-shimmer">Every Thread</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl animate-fadeUp text-base leading-relaxed text-neutral-300 delay-150 sm:text-lg">
          Premium manufacturer & wholesaler of finest quality fabrics — Rayon, Satin, Taffeta,
          Polyester & more.
        </p>
        <div className="mt-10 flex animate-fadeUp flex-col items-center justify-center gap-4 delay-300 sm:flex-row">
          <a
            href="#products"
            className="group relative overflow-hidden rounded-full bg-champagne-500 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest2 text-ink-950 transition-all duration-400 hover:shadow-[0_0_40px_-5px] hover:shadow-champagne-500/50"
          >
            <span className="relative z-10">Explore Fabrics</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-champagne-200 to-champagne-400 transition-transform duration-500 group-hover:translate-x-0" />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-champagne-200/40 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest2 text-champagne-100 backdrop-blur-sm transition-all duration-400 hover:border-champagne-200 hover:bg-champagne-200/10"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#products"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-champagne-300/60 transition-colors hover:text-champagne-200"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
