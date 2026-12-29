import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/90 backdrop-blur-xl border-b border-champagne-500/15 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/images/logo.webp"
            alt="Shandilya Fabric Logo"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-champagne-500/40 transition-transform duration-500 group-hover:scale-105"
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-wide text-champagne-100">Shandilya Fabric</span>
            <span className="mt-1 text-[10px] uppercase tracking-widest2 text-champagne-500/70">
              Surat · Gujarat
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm font-medium tracking-wide text-neutral-300 transition-colors hover:text-champagne-200"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-champagne-400 to-champagne-200 transition-all duration-400 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-champagne-500/50 px-6 py-2 text-xs font-semibold uppercase tracking-widest2 text-champagne-200 transition-all duration-400 hover:bg-champagne-500 hover:text-ink-950 lg:inline-block"
        >
          Get Quote
        </a>

        <button
          aria-label="Toggle menu"
          className="text-champagne-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-champagne-500/10 bg-ink-950/98 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-white/5 py-3 font-serif text-lg text-neutral-200 transition-colors hover:text-champagne-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-champagne-500 px-6 py-3 text-center text-sm font-semibold uppercase tracking-widest2 text-ink-950"
            >
              Get Quote
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
