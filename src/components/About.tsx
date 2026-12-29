
import { Award, Users, Truck, Sparkles, ArrowUpRight } from 'lucide-react';

const stats = [
  { value: '2020', label: 'Established', icon: Award },
  { value: '8+', label: 'Fabric Types', icon: Users },
  { value: '100%', label: 'Quality Assured', icon: Truck },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F2] via-[#F1F5F8] to-[#F8F1E5] py-24 sm:py-32"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-amber-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-100/30 blur-[100px]" />

      {/* Floating 3D shapes */}
      <div className="pointer-events-none absolute right-[8%] top-[10%] hidden h-24 w-24 rotate-12 rounded-3xl border border-amber-300/50 bg-gradient-to-br from-white/80 to-amber-100/30 shadow-[15px_20px_40px_rgba(150,120,70,0.12)] animate-[float_7s_ease-in-out_infinite] lg:block" />

      <div className="pointer-events-none absolute bottom-[12%] left-[5%] hidden h-20 w-20 rotate-45 rounded-2xl border border-sky-300/50 bg-gradient-to-br from-white/80 to-sky-100/40 shadow-[10px_15px_35px_rgba(60,110,150,0.12)] animate-[float_9s_ease-in-out_infinite] lg:block" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">

        {/* Image section */}
        <div className="relative mx-auto w-full max-w-xl">

          {/* Decorative background frame */}
          <div className="absolute -left-5 -top-5 h-full w-full rounded-[35px] border border-amber-300/60 sm:-left-7 sm:-top-7" />

          <div className="relative overflow-hidden rounded-[30px] border-[6px] border-white bg-white shadow-[0_25px_65px_rgba(40,50,65,0.15)]">
            <img
              src="/images/about-fabrics.jpg"
              alt="Shandilya Fabric showroom with premium fabrics"
              loading="lazy"
              className="aspect-[5/5] w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#18283A]/30 via-transparent to-white/10" />

            {/* Image label */}
            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 shadow-lg backdrop-blur-xl">
              <Sparkles size={14} className="text-amber-600" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-800">
                Premium Fabrics
              </span>
            </div>
          </div>

          {/* Since badge */}
          <div className="absolute -bottom-8 -right-3 rounded-2xl border border-amber-200 bg-gradient-to-br from-white to-[#FFF4DA] p-5 shadow-[0_15px_40px_rgba(140,105,40,0.18)] sm:-right-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              Since
            </p>
            <p className="font-serif text-5xl font-semibold text-slate-800">
              2020
            </p>
            <div className="mt-2 h-1 w-12 rounded-full bg-gradient-to-r from-amber-400 to-amber-200" />
          </div>

          {/* Floating decorative dot */}
          <div className="absolute -right-8 top-1/4 hidden h-16 w-16 rounded-2xl border border-sky-200 bg-sky-100/70 shadow-xl backdrop-blur-md sm:block animate-[float_6s_ease-in-out_infinite]" />
        </div>

        {/* Content */}
        <div className="relative pt-5 lg:pt-0">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-5 py-2 shadow-sm">
            <Sparkles size={14} className="text-amber-600" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
              About Us
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-[54px]">
            Crafting Quality,
            <span className="mt-2 block bg-gradient-to-r from-amber-700 via-amber-500 to-[#B18A54] bg-clip-text text-transparent">
              Delivering Trust
            </span>
          </h2>

          <div className="mt-7 flex items-center gap-3">
            <div className="h-[3px] w-16 rounded-full bg-gradient-to-r from-amber-500 to-amber-200" />
            <div className="h-2 w-2 rotate-45 bg-amber-400" />
          </div>

          <div className="mt-8 space-y-6 text-[15px] leading-8 text-slate-600">
            <p>​Shandilya Fabric is a premier textile manufacturer, wholesaler, and exporter headquartered in Surat, Gujarat, India. Founded and led by Mr. Ajay Shandiya, the firm specializes in the production and supply of high-quality Grey, RFD (Ready for Dyeing), and finished/dyed fabrics. Backed by modern manufacturing infrastructure and transparent trade practices, we serve as a trusted partner for domestic and international B2B buyers.</p>
            <p>
              Established as a Proprietor firm in the year 2020,{' '}
              <span className="font-semibold text-slate-900">
                &ldquo;Shandilya Fabric&rdquo;
              </span>{' '}
              has emerged as a leading{' '}
              <span className="font-semibold text-amber-800">
               Manufacturer, Wholesaler, Exporter & Supplier (Sole Proprietorship)
              </span>{' '}
             
            </p>

            <p>
              We direct all our activities to cater the expectations of customers
              by providing them excellent quality products. Under the visionary
              leadership of our CEO{' '}
              <span className="font-semibold text-slate-900">
                Mr. Ajay Kumar
              </span>
              , we follow moral business policies and crystal pure transparency
              in all our transactions to keep healthy relations with our customers.
            </p>
          </div>

          {/* Statistics */}
          <div className="mt-11 grid grid-cols-3 gap-3 sm:gap-4">
            {stats.map((s) => {
              const Icon = s.icon;

              return (
                <div
                  key={s.label}
                  className="group relative overflow-hidden rounded-2xl border border-white bg-white/75 p-4 text-center shadow-[0_8px_30px_rgba(40,50,65,0.07)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-amber-300 hover:shadow-[0_18px_35px_rgba(140,105,40,0.13)] sm:p-5"
                >
                  <div className="absolute -right-5 -top-5 h-16 w-16 rounded-full bg-amber-100/70 blur-xl transition-all group-hover:bg-amber-200" />

                  <div className="relative">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-orange-50 text-amber-700 shadow-sm transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                      <Icon size={20} />
                    </div>

                    <p className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
                      {s.value}
                    </p>

                    <p className="mt-2 text-[9px] font-bold uppercase leading-relaxed tracking-wider text-slate-500 sm:text-[10px]">
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom accent */}
          <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-amber-800">
            <span>Quality in every thread</span>
            <ArrowUpRight size={16} />
          </div>

        </div>
      </div>
    </section>
  );
}
