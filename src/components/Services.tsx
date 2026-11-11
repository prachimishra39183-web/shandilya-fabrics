
import {
  Scissors,
  Truck,
  Wallet,
  ArrowUpRight,
  Sparkles,
  Layers3,
} from 'lucide-react';

import { services, type ServiceItem } from '@/data/site';

const iconMap = {
  scissors: Scissors,
  truck: Truck,
  wallet: Wallet,
};

const shapes = [
  'rounded-[30px] rotate-12',
  'rounded-full rotate-45',
  'rounded-[30px] -rotate-12',
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#253C54] via-[#1B3047] to-[#304B64] py-24 sm:py-32"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-sky-400/15 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-300/15 blur-[140px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400/10 blur-[120px]" />

      {/* Floating geometric shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[5%] top-[15%] h-28 w-28 rotate-12 rounded-[28px] border border-sky-200/20 bg-gradient-to-br from-white/10 to-transparent shadow-[15px_25px_50px_rgba(0,0,0,0.15)] animate-[float_8s_ease-in-out_infinite]" />

        <div className="absolute right-[8%] top-[20%] h-24 w-24 rotate-45 rounded-full border-[12px] border-sky-200/10 shadow-[0_0_50px_rgba(150,200,255,0.08)] animate-[float_7s_ease-in-out_infinite]" />

        <div className="absolute bottom-[12%] left-[15%] h-20 w-20 rotate-45 rounded-2xl border border-white/15 bg-white/5 shadow-xl animate-[float_9s_ease-in-out_infinite]" />

        <div className="absolute bottom-[18%] right-[12%] h-32 w-32 rotate-12 rounded-[30px] border border-blue-200/20 bg-gradient-to-br from-blue-100/10 to-transparent animate-[float_7s_ease-in-out_infinite]" />

        <div className="absolute left-1/2 top-10 h-2 w-2 rounded-full bg-sky-200/60 shadow-[0_0_20px_rgba(150,200,255,0.8)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        {/* Heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200/20 bg-white/[0.07] px-5 py-2.5 shadow-lg backdrop-blur-xl">
            <Sparkles size={15} className="text-sky-200" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-sky-100">
              What We Offer
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Services Designed
            <span className="block bg-gradient-to-r from-sky-200 via-slate-100 to-blue-300 bg-clip-text text-transparent">
              Around Your Needs
            </span>
          </h2>

          <div className="mx-auto mt-7 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-sky-300" />
            <div className="h-2 w-2 rotate-45 border border-sky-200 bg-sky-100/30" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-sky-300" />
          </div>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
            Comprehensive textile solutions tailored to your business needs,
            backed by quality, reliability and a commitment to excellence.
          </p>
        </div>

        {/* 3D service panels */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {services.map((service: ServiceItem, idx) => {
            const Icon = iconMap[service.icon];

            return (
              <article
                key={service.title}
                className="group relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden rounded-[30px] border border-white/15 bg-gradient-to-br from-white/[0.13] via-white/[0.055] to-white/[0.02] px-7 py-10 text-center shadow-[0_25px_65px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-all duration-700 hover:-translate-y-3 hover:border-sky-200/40 hover:shadow-[0_35px_75px_rgba(0,0,0,0.28)]"
              >
                {/* Large background number */}
                <span className="pointer-events-none absolute -right-1 -top-10 font-serif text-[150px] font-bold leading-none text-white/[0.035] transition-all duration-700 group-hover:text-sky-100/[0.09] group-hover:scale-110">
                  0{idx + 1}
                </span>

                {/* Decorative rotating rings */}
                <div className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full border border-sky-100/10 transition-transform duration-1000 group-hover:rotate-90 group-hover:scale-125" />
                <div className="pointer-events-none absolute -left-7 -top-7 h-28 w-28 rounded-full border border-white/10" />

                {/* 3D icon platform */}
                <div className="relative mb-9">
                  <div className="absolute inset-0 scale-125 rounded-[28px] bg-sky-300/10 blur-xl transition-all duration-500 group-hover:bg-sky-300/25" />

                  <div
                    className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/30 bg-gradient-to-br from-[#8BAFC9] via-[#577C9C] to-[#34536F] shadow-[inset_2px_2px_8px_rgba(255,255,255,0.3),0_14px_25px_rgba(0,0,0,0.25)] transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110"
                  >
                    <div className="absolute inset-[5px] rounded-[23px] border border-white/15" />
                    <Icon size={38} className="relative text-white drop-shadow-lg" />
                  </div>

                  {/* Small floating sphere */}
                  <div className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-white/40 bg-gradient-to-br from-white to-sky-300 shadow-[0_4px_12px_rgba(150,200,255,0.4)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2" />
                </div>

                {/* Service text */}
                <div className="relative z-10">
                  <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.3em] text-sky-200/70">
                    Service 0{idx + 1}
                  </span>

                  <h3 className="font-serif text-2xl text-white transition-colors duration-300 group-hover:text-sky-100">
                    {service.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-300">
                    {service.description}
                  </p>
                </div>

                {/* Bottom line */}
                <div className="relative mt-8 flex w-full items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Shandilya Fabric
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-200/20 bg-white/5 text-sky-100 transition-all duration-500 group-hover:border-sky-200 group-hover:bg-sky-200 group-hover:text-[#1B3047]">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom feature strip */}
        <div className="mt-20 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.06] px-7 py-6 backdrop-blur-xl sm:flex-row">
          <div className="flex items-center gap-3">
            <Layers3 size={22} className="text-sky-200" />
            <span className="font-serif text-lg text-white">
              Complete Textile Solutions
            </span>
          </div>

          <p className="text-center text-xs tracking-wider text-slate-300 sm:text-right">
            Quality · Reliability · Customer Satisfaction
          </p>
        </div>

      </div>
    </section>
  );
}
