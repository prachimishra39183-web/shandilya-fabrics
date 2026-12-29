
import { useState } from 'react';
import { products } from '@/data/site';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, Layers3 } from 'lucide-react';

const categories = [
  'All Fabrics',
  'Rayon Fabrics',
  'Woven Fabrics',
  'Printed Fabrics',
  'Coated Fabrics',
  'Knitted Fabrics',
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All Fabrics');

  const filteredProducts =
    activeCategory === 'All Fabrics'
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-[#F6F3ED] py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#D9BD8A]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#B9C8D2]/25 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-white px-5 py-2">
            <Sparkles size={15} className="text-[#B18A4A]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#9B7944]">
              Our Collection
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-tight text-[#253C54] sm:text-5xl lg:text-6xl">
            Explore Our
            <span className="mt-2 block text-[#B18A4A]">
              Premium Fabrics
            </span>
          </h2>

          <div className="mx-auto mt-7 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-[#C6A66B]" />
            <div className="h-2 w-2 rotate-45 bg-[#C6A66B]" />
            <div className="h-px w-16 bg-[#C6A66B]" />
          </div>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
            Discover our diverse collection of premium fabrics,
            carefully selected to meet the evolving needs of the
            fashion, garment and textile industries.
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-3 text-[11px] font-bold uppercase tracking-wider transition-all duration-300
                ${
                  activeCategory === category
                    ? 'border-[#253C54] bg-[#253C54] text-white shadow-lg'
                    : 'border-[#D8CFBF] bg-white text-[#536577] hover:border-[#B18A4A] hover:text-[#9B7944]'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product count */}
        <div className="mb-7 flex items-center justify-between border-b border-[#DED7CA] pb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#253C54]">
            <Layers3 size={17} className="text-[#B18A4A]" />
            {activeCategory === 'All Fabrics'
              ? 'Our Complete Collection'
              : activeCategory}
          </div>

          <span className="text-xs font-medium text-slate-500">
            {filteredProducts.length} Products
          </span>
        </div>

        {/* Product cards */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.article
                layout
                key={product.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                whileHover={{ y: -7 }}
                className="group overflow-hidden rounded-[22px] border border-[#E5DED1] bg-white shadow-[0_8px_30px_rgba(37,60,84,0.06)] transition-all duration-500 hover:border-[#C6A66B]/70 hover:shadow-[0_20px_40px_rgba(37,60,84,0.13)]"
              >
                {/* Product image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172A3C]/50 via-transparent to-transparent opacity-70" />

                  {/* Category label */}
                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full border border-white/40 bg-[#253C54]/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                      {product.category}
                    </span>
                  </div>

                  {/* Image corner detail */}
                  <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/80 text-[#253C54] shadow-lg backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#B18A4A] group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                {/* Product information */}
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="h-px w-7 bg-[#B18A4A]" />
                    <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#B18A4A]">
                      Shandilya Fabrics
                    </span>
                  </div>

                  <h3 className="font-serif text-xl text-[#253C54] transition-colors duration-300 group-hover:text-[#A17A3E]">
                    {product.name}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-600">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EEE9E0] pt-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                      Premium Collection
                    </span>

                    <div className="h-1.5 w-8 rounded-full bg-[#D7C29D] transition-all duration-300 group-hover:w-14 group-hover:bg-[#B18A4A]" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom banner */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#253C54] px-8 py-7 shadow-xl sm:flex-row">
          <div className="flex items-center gap-3">
            <Layers3 size={25} className="text-[#E4C58D]" />
            <span className="font-serif text-xl text-white">
              Quality Fabrics. Endless Possibilities.
            </span>
          </div>

          <p className="text-center text-xs tracking-wider text-slate-300 sm:text-right">
            Quality · Variety · Excellence
          </p>
        </div>

      </div>
    </section>
  );
}
