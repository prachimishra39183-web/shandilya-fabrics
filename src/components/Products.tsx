
import { products } from '@/data/site';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const floatingShapes = [
  { top: '8%', left: '5%', size: 'w-32 h-32', delay: 0 },
  { top: '48%', right: '3%', size: 'w-40 h-40', delay: 1.5 },
  { bottom: '5%', left: '18%', size: 'w-24 h-24', delay: 2.5 },
];

export default function Products() {
  return (
    <section
      id="products"
      className="relative isolate overflow-hidden py-24 sm:py-32
      bg-gradient-to-br from-[#111b29] via-[#18283a] to-[#101722]"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-amber-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-sky-400/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/[0.06] blur-[130px]" />

      {/* Floating 3D decorative shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingShapes.map((shape, i) => (
          <motion.div
            key={i}
            className={`absolute ${shape.size} rounded-[28px] border border-amber-200/20
              bg-gradient-to-br from-white/[0.12] via-amber-200/[0.04] to-transparent
              shadow-[inset_0_0_30px_rgba(255,255,255,0.05),0_20px_60px_rgba(0,0,0,0.2)]
              backdrop-blur-sm`}
            style={{
              top: shape.top,
              left: shape.left,
              right: shape.right,
              bottom: shape.bottom,
            }}
            animate={{
              y: [0, -25, 0],
              rotateX: [0, 25, 0],
              rotateY: [0, 35, 0],
              rotateZ: [0, 15, 0],
            }}
            transition={{
              duration: 9,
              delay: shape.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        <div className="absolute right-[15%] top-[15%] h-20 w-20 rotate-45 border border-sky-300/20 bg-sky-300/5 blur-[1px]" />
        <div className="absolute bottom-[15%] right-[30%] h-12 w-12 rotate-12 rounded-xl border border-amber-300/20 bg-amber-200/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-200/[0.07] px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
            <Sparkles size={14} />
            Our Collection
          </div>

          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Premium Fabric
            <span className="mt-2 block bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400 bg-clip-text text-transparent">
              Range
            </span>
          </h2>

          <div className="mx-auto mt-7 h-[2px] w-28 bg-gradient-to-r from-transparent via-amber-300 to-transparent" />

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Discover our exquisite collection of fabrics, crafted with
            precision and passion for the discerning buyer.
          </p>
        </motion.div>

        {/* Product cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 50, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -14,
                rotateY: 3,
                rotateX: -3,
                scale: 1.025,
                transition: { duration: 0.35 },
              }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              className="group relative isolate overflow-hidden rounded-[26px]
                border border-white/10 bg-white/[0.055]
                shadow-[0_20px_55px_rgba(0,0,0,0.3)]
                transition-colors duration-500 hover:border-amber-200/50
                hover:shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
            >
              {/* Golden border glow */}
              <div className="pointer-events-none absolute inset-0 z-20 rounded-[26px] bg-gradient-to-br from-amber-200/20 via-transparent to-sky-300/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={`Premium ${product.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                {/* Image lighting */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1420] via-[#101d2b]/20 to-transparent opacity-90" />

                <div className="absolute inset-0 bg-gradient-to-br from-amber-100/10 via-transparent to-sky-300/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                {/* Floating collection number */}
                <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-sm font-medium text-white shadow-lg backdrop-blur-xl">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Decorative corner */}
                <div className="absolute left-5 top-5 h-9 w-9 rounded-tl-xl border-l border-t border-amber-200/70 opacity-70 transition-all duration-500 group-hover:h-14 group-hover:w-14" />

                {/* Product content */}
                <div
                  className="absolute inset-x-0 bottom-0 p-6"
                  style={{ transform: 'translateZ(35px)' }}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-px w-7 bg-amber-300" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-200">
                      Exclusive Selection
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-white transition-colors duration-300 group-hover:text-amber-200">
                    {product.name}
                  </h3>

                  <p className="mt-3 max-h-0 overflow-hidden text-sm leading-6 text-slate-200 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-xs tracking-wider text-white/70">
                      EXPLORE COLLECTION
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/40 bg-amber-200/10 text-amber-200 transition-all duration-300 group-hover:bg-amber-200 group-hover:text-slate-900">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="mt-20 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-300/50" />
          <Sparkles size={16} className="text-amber-300/70" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-300/50" />
        </div>
      </div>
    </section>
  );
}
