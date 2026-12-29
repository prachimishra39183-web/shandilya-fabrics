
import {
  FlaskConical,
  Dumbbell,
  Droplet,
  Ruler,
  Leaf,
  BadgeCheck,
  ArrowUpRight,
  Sparkles,
 ShieldCheck, Settings2
} from 'lucide-react';

import { qualityItems, type QualityItem } from '@/data/site';

const iconMap = {
  flask: FlaskConical,
  strength: Dumbbell,
  droplet: Droplet,
  ruler: Ruler,
  leaf: Leaf,
  'badge-check': BadgeCheck,
};

const accents = [
  'from-amber-100 to-orange-50',
  'from-emerald-100 to-teal-50',
  'from-sky-100 to-blue-50',
  'from-purple-100 to-pink-50',
  'from-lime-100 to-green-50',
  'from-rose-100 to-orange-50',
];

export default function Quality() {
  return (
    <section
      id="quality"
      className="relative isolate overflow-hidden   bg-gradient-to-br from-[#EDF3F8] via-[#E5EDF4] to-[#F1F4F7] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-sky-200/40 blur-[120px]" />

<div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-slate-300/40 blur-[130px]" />

<div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/50 blur-[120px]" />

      {/* Decorative 3D shapes */}
      <div className="pointer-events-none absolute right-[8%] top-[8%] hidden h-28 w-28 rotate-12 rounded-[28px] border border-amber-300/50 bg-gradient-to-br from-white/80 to-amber-100/40 shadow-[20px_25px_50px_rgba(150,120,70,0.12)] animate-[float_8s_ease-in-out_infinite] lg:block" />

      <div className="pointer-events-none absolute bottom-[10%] left-[4%] hidden h-20 w-20 rotate-45 rounded-2xl border border-emerald-300/50 bg-gradient-to-br from-white/80 to-emerald-100/40 shadow-xl animate-[float_7s_ease-in-out_infinite] lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

       
{/* Heading */}
<div className="mx-auto mb-20 max-w-3xl text-center">
  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-5 py-2.5 shadow-sm backdrop-blur-md">
    <ShieldCheck size={15} className="text-amber-700" />
    <span className="text-[11px] font-bold uppercase tracking-[0.23em] text-amber-800">
      Our Standards
    </span>
  </div>

  <h2 className="font-serif text-4xl text-[#263B50] sm:text-5xl">
    Quality That
    <span className="block bg-gradient-to-r from-[#456985] via-[#7799B5] to-[#A7B9C9] bg-clip-text text-transparent">
      Speaks for Itself
    </span>
  </h2>

  <div className="mx-auto mt-7 flex items-center justify-center gap-3">
    <div className="h-[2px] w-14 rounded-full bg-gradient-to-r from-transparent to-amber-400" />
    <Sparkles size={17} className="text-amber-600" />
    <div className="h-[2px] w-14 rounded-full bg-gradient-to-l from-transparent to-amber-400" />
  </div>

  <div className="mx-auto mt-8 max-w-4xl">
    <p className="text-center text-sm leading-8 text-slate-600 sm:text-base">
      At <span className="font-semibold text-amber-700">Shandilya Fabrics</span>,
      quality is at the heart of every creation. Every batch undergoes
      meticulous inspection to ensure exceptional consistency, durability
      and finishing.
    </p>

    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">

      <div className="group rounded-2xl border border-amber-200/60 bg-white/70 p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <Sparkles size={22} />
        </div>
        <h3 className="font-serif text-lg text-slate-800">
          Precision Testing
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-500">
          Spectrophotometer testing for accurate colour matching and consistent shades.
        </p>
      </div>

      <div className="group rounded-2xl border border-amber-200/60 bg-white/70 p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <ShieldCheck size={22} />
        </div>
        <h3 className="font-serif text-lg text-slate-800">
          Quality Assurance
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-500">
          Tensile strength and colourfastness testing for durability and lasting performance.
        </p>
      </div>

      <div className="group rounded-2xl border border-amber-200/60 bg-white/70 p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <Settings2 size={22} />
        </div>
        <h3 className="font-serif text-lg text-slate-800">
          Custom Solutions
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-500">
          Tailored colours, prints, GSM specifications and specialized finishes.
        </p>
      </div>

    </div>
  </div>
</div>

{/* Existing Quality Cards */}
<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {qualityItems.map((item: QualityItem, index) => {
    const Icon = iconMap[item.icon];

    return (
      <article
        key={item.title}
        className="group relative isolate overflow-hidden rounded-2xl border border-[#A85F32]/35 bg-gradient-to-br from-[#493020] via-[#38271F] to-[#29221F] p-5 shadow-[0_12px_30px_rgba(45,25,12,0.20)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D18A55]/70 hover:shadow-[0_20px_38px_rgba(70,35,15,0.30)] sm:p-6"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-orange-400/15 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="pointer-events-none absolute right-5 top-3 select-none font-serif text-6xl font-bold text-[#F4C49F]/[0.07] transition-all duration-500 group-hover:scale-110 group-hover:text-[#F4C49F]/[0.14]">
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="relative z-10">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D18A55]/35 bg-gradient-to-br from-[#A85F32]/30 to-[#6D3D27]/30 text-[#F3B47F] shadow-inner">
            <Icon size={21} strokeWidth={1.7} />
          </div>

          <h3 className="mb-2 text-lg font-semibold tracking-wide text-[#FFF1E5]">
            {item.title}
          </h3>

          <p className="text-sm leading-6 text-[#D7C0AE]">
            {item.description}
          </p>

          <div className="mt-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#C47743] to-[#F2C39F] transition-all duration-500 group-hover:w-16" />
        </div>
      </article>
    );
  })}
</div>


        {/* Bottom feature strip */}
        <div className="mt-16 overflow-hidden rounded-[26px] border border-white bg-gradient-to-r from-white/80 via-[#F7F1E5] to-white/80 p-7 shadow-[0_12px_40px_rgba(50,60,50,0.06)] sm:p-9">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-orange-50 text-amber-800 shadow-sm">
                <BadgeCheck size={27} />
              </div>

              <div>
                <h3 className="font-serif text-xl text-slate-900 sm:text-2xl">
                  Quality in Every Thread
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  A commitment woven into everything we create.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-3">
              <ShieldCheck size={17} className="text-emerald-700" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Quality Focused
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
