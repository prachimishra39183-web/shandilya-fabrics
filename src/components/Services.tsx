
import {
  Scissors,
  Truck,
  Wallet,
  ArrowUpRight,
  Sparkles,
  Layers3,
  CheckCircle2,
} from 'lucide-react';

import { services, type ServiceItem } from '@/data/site';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<ServiceItem['icon'], LucideIcon> = {
  scissors: Scissors,
  truck: Truck,
  wallet: Wallet,
};

const highlights = [
  ['Custom Colours', 'Patterns & Finishes'],
  ['Road, Air & Sea', 'Pan-India & International'],
  ['RTGS / NEFT', 'LC, Cheque & Card'],
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F6F3ED] py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#D9BD8A]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#B9C8D2]/25 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-white px-5 py-2">
            <Sparkles size={15} className="text-[#B18A4A]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#9B7944]">
              What We Offer
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-tight text-[#253C54] sm:text-5xl lg:text-6xl">
            Services Designed
            <span className="mt-2 block text-[#B18A4A]">
              Around Your Needs
            </span>
          </h2>

          <div className="mx-auto mt-7 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-[#C6A66B]" />
            <div className="h-2 w-2 rotate-45 bg-[#C6A66B]" />
            <div className="h-px w-16 bg-[#C6A66B]" />
          </div>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
            From customized fabric solutions to reliable shipping and
            flexible payment options, we provide complete textile
            services built around your business requirements.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {services.map((service: ServiceItem, idx) => {
            const Icon = iconMap[service.icon];

            return (
              <article
                key={service.title}
                className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-[24px] border border-[#E5DED1] bg-white p-8 shadow-[0_10px_35px_rgba(37,60,84,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#C6A66B]/70 hover:shadow-[0_22px_45px_rgba(37,60,84,0.12)]"
              >
                {/* Top decorative line */}
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-[#B18A4A] transition-transform duration-500 group-hover:scale-x-100" />

                {/* Number */}
                <div className="absolute right-7 top-6 font-serif text-6xl text-[#F0ECE4] transition-colors group-hover:text-[#E9DFCD]">
                  0{idx + 1}
                </div>

                {/* Icon */}
                <div className="relative mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#253C54] text-[#E4C58D] shadow-lg transition-all duration-500 group-hover:rotate-[-5deg] group-hover:bg-[#B18A4A] group-hover:text-white">
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                {/* Content */}
                <div className="relative flex-1">
                  <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#B18A4A]">
                    SERVICE 0{idx + 1}
                  </span>

                  <h3 className="font-serif text-2xl leading-snug text-[#253C54]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-6 space-y-3">
                    {highlights[idx].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[#536577]"
                      >
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-[#B18A4A]"
                        />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom */}
                <div className="mt-8 flex items-center justify-between border-t border-[#EEE9E0] pt-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    SHANDILYA FABRICS
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9C49F] text-[#A27D42] transition-all duration-300 group-hover:border-[#253C54] group-hover:bg-[#253C54] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </article>
            );
          })}

        </div>

        {/* Bottom feature strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#253C54] px-8 py-7 shadow-xl sm:flex-row">
          <div className="flex items-center gap-3">
            <Layers3 size={25} className="text-[#E4C58D]" />
            <span className="font-serif text-xl text-white">
              Complete Textile Solutions
            </span>
          </div>

          <p className="text-center text-xs font-medium tracking-wider text-slate-300 sm:text-right">
            Quality · Reliability · Customer Satisfaction
          </p>
        </div>

      </div>
    </section>
  );
}
