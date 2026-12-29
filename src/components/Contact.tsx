
import { useState, type FormEvent } from 'react';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';

const contactInfo = [
  {
    label: 'Our Location',
    value: 'Surat, Gujarat, India',
    icon: MapPin,
  },
  {
    label: 'Email Us',
    value: 'info@shandilyafabric.com',
    icon: Mail,
    href: 'mailto:info@shandilyafabric.com',
  },
  {
    label: 'Call Us',
    value: '+91 8780586975, 9054996975',
    icon: Phone,
  },
  {
    label: 'Business Hours',
    value: 'Mon — Sat: 9:00 AM – 7:00 PM',
    icon: Clock,
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C16A35]">
            Get In Touch
          </p>

          <h2 className="font-serif text-4xl text-white sm:text-5xl">
            Let's Connect
          </h2>

          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#D68A53] to-transparent" />

          <p className="mt-6 text-[#827365]">
            Have a fabric requirement? Reach out to us and we'll help you find the perfect
            textile solution.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="space-y-5 lg:col-span-2">
            {contactInfo.map((info) => {
              const Icon = info.icon;

              const content = (
                <div className="group flex items-start gap-4 rounded-2xl border border-[#EADBCB] bg-white/80 p-6 shadow-[0_8px_25px_rgba(100,65,35,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D99A6C] hover:shadow-[0_15px_30px_rgba(140,85,45,0.09)]">

                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#E9C7A9] bg-[#FFF0E3] transition-colors group-hover:bg-[#FCE1CA]">
                    <Icon className="text-[#C16A35]" size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B4774F]">
                      {info.label}
                    </p>

                    <p className="mt-2 text-sm font-medium text-[#49372A]">
                      {info.value}
                    </p>
                  </div>
                </div>
              );

              return info.href ? (
                <a key={info.label} href={info.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={info.label}>{content}</div>
              );
            })}
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-3xl border border-[#E9D5C1] bg-gradient-to-br from-[#FFFAF4] via-[#FFF5EA] to-[#FCEBDD] p-7 shadow-[0_15px_50px_rgba(110,70,35,0.09)] sm:p-9 lg:col-span-3"
          >

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#E8A36F]/10 blur-3xl" />

            <div className="relative z-10">

              <div className="mb-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C16A35]">
                  We'd Love To Hear From You
                </p>

                <h3 className="font-serif text-2xl font-semibold text-[#38291F] sm:text-3xl">
                  Send us a Message
                </h3>

                <p className="mt-2 text-sm text-[#8B7969]">
                  Share your requirements and our team will get back to you.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Name */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#594334]">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#E8D7C7] bg-white/90 px-4 py-3.5 text-sm text-[#38291F] outline-none transition-all placeholder:text-[#B4A092] focus:border-[#D97736] focus:ring-2 focus:ring-[#D97736]/15"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#594334]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-[#E8D7C7] bg-white/90 px-4 py-3.5 text-sm text-[#38291F] outline-none transition-all placeholder:text-[#B4A092] focus:border-[#D97736] focus:ring-2 focus:ring-[#D97736]/15"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#594334]">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 ..."
                    className="w-full rounded-xl border border-[#E8D7C7] bg-white/90 px-4 py-3.5 text-sm text-[#38291F] outline-none transition-all placeholder:text-[#B4A092] focus:border-[#D97736] focus:ring-2 focus:ring-[#D97736]/15"
                  />
                </div>

                {/* Fabric Type */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#594334]">
                    Fabric Type
                  </label>
                  <select
                    className="w-full rounded-xl border border-[#E8D7C7] bg-white/90 px-4 py-3.5 text-sm text-[#49372A] outline-none transition-all focus:border-[#D97736] focus:ring-2 focus:ring-[#D97736]/15"
                    defaultValue=""
                  >
                    <option value="" disabled>Select fabric</option>
                    <option value="rayon">Rayon Fabric</option>
                    <option value="satin">Satin Fabric</option>
                    <option value="taffeta">Taffeta Fabric</option>
                    <option value="roto">Roto Print Fabric</option>
                    <option value="polyester">Polyester Fabric</option>
                    <option value="grey">Grey Fabric</option>
                    <option value="micro">Micro Fabric</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#594334]">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your fabric requirement..."
                    className="w-full resize-none rounded-xl border border-[#E8D7C7] bg-white/90 px-4 py-3.5 text-sm text-[#38291F] outline-none transition-all placeholder:text-[#B4A092] focus:border-[#D97736] focus:ring-2 focus:ring-[#D97736]/15"
                  />
                </div>

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D97736] to-[#B85C25] px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-[0_8px_22px_rgba(185,92,37,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(185,92,37,0.3)]"
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={19} />
                    Message Sent
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={17} className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs text-[#9B8978]">
                We appreciate your interest in Shandilya Fabric.
              </p>

            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
