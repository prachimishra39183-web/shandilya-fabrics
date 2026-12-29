export default function Manufacturing() {
  return (
    <section id="manufacturing" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <p className="mb-4 text-xs font-medium uppercase tracking-widest3 text-champagne-400">
              Infrastructure
            </p>
            <h2 className="font-serif text-4xl text-champagne-50 sm:text-5xl">
              State-of-the-Art Manufacturing Unit
            </h2>
            <div className="mt-6 h-px w-20 bg-gradient-to-r from-champagne-500 to-transparent" />
            <p className="mt-8 leading-relaxed text-neutral-300">
              Our well-equipped facilities utilize cutting-edge technology to meet evolving market
              demands while maintaining competitive pricing.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                'Cutting-edge weaving & processing machinery',
                'Skilled workforce with decades of combined experience',
                'Stringent quality control at every production stage',
                'Sustainable manufacturing practices',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-champagne-400" />
                  <span className="text-neutral-300">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="/images/manufacturing.jpg"
                alt="Shandilya Fabric state-of-the-art manufacturing unit"
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-champagne-500/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
