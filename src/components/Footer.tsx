import { MapPin, Mail, Phone, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';
import { navLinks, productFooterLinks } from '@/data/site';

export default function Footer() {
  return (<footer className="relative overflow-hidden text-white border-t border-[#AFC6D9]/30 bg-gradient-to-br from-[#385875] via-[#263F58] to-[#172E45]">
    {/* Silver-blue ambient lighting */}
<div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-300/15 blur-[110px]" />

<div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-slate-200/15 blur-[110px]" />

<div className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#DCEAF5]/80 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.webp"
                alt="Shandilya Fabric Logo"
                className="h-12 w-12 rounded-full object-cover ring-1 ring-champagne-500/40"
              />
              <span className="font-serif text-lg text-champagne-100">Shandilya Fabric</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-neutral-400">
             ​Registered Office (Head Office): 104, Second Floor, Kailash Nagar, Bamroli, Surat, Gujarat – 394221, India<br></br><br></br>

<p>​Branch / Commercial Office: 120-121, Swati Chambers, Near Delhi Gate, Galemandi Main Road, Surat – 395003, Gujarat, India</p><br></br> 
<br></br>
​GSTIN: 24AGPPT8604G1Z1
​Importer-Exporter Code (IEC): AGPPT8604G.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-all duration-400 hover:border-champagne-500/40 hover:bg-champagne-500/10 hover:text-champagne-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-champagne-100">Quick Links</h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-champagne-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif text-lg text-champagne-100">Our Products</h4>
            <ul className="mt-5 space-y-3">
              {productFooterLinks.map((p) => (
                <li key={p}>
                  <a
                    href="#products"
                    className="text-sm text-neutral-400 transition-colors hover:text-champagne-300"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div>
            <h4 className="font-serif text-lg text-champagne-100">Stay Updated</h4>
            <p className="mt-5 text-sm text-neutral-400">
              Subscribe to get the latest updates on new fabric collections and exclusive offers.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex overflow-hidden rounded-full border border-white/10 bg-ink-900/60"
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full bg-transparent px-4 py-2.5 text-sm text-neutral-100 outline-none placeholder:text-neutral-600"
              />
              <button
                type="submit"
                className="bg-champagne-500 px-4 text-xs font-semibold uppercase tracking-wider text-ink-950 transition-colors hover:bg-champagne-400"
              >
                Join
              </button>
            </form>

            <ul className="mt-6 space-y-3 text-sm text-neutral-400">
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-champagne-500" /> Surat, Gujarat, India
              </li>
              
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-champagne-500" /> 8780586975, 9054996975
              </li>
              <li className="flex items-center gap-2">
                <Clock size={15} className="text-champagne-500" /> Mon — Sat: 9 AM – 7 PM
              </li>
               <li className="flex items-center gap-2">
  Website:
  <a
    href="https://www.shandilyafabrics.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-amber-300 transition-colors"
  >
    www.shandilyafabrics.com
  </a>
</li>

<li className="flex items-center gap-2">
  Email:
  <a
    href="mailto:info@shandilyafabric.com"
    className="hover:text-amber-300 transition-colors"
  >
    info@shandilyafabric.com
  </a>
</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/5 pt-6 text-center">
          <p className="text-sm text-neutral-500">
            &copy; 2024 Shandilya Fabric. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
