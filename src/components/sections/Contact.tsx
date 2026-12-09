"use client";

import { ArrowUpRight, Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const whatsapp = "https://wa.me/+919326596764";

const contactOptions = [
  {
    title: "I'm a student",
    description: "Tell me your class and what you need help with.",
    message: "Hi Sir, I'm in ___ and I need help with ___.",
  },
  {
    title: "I'm a parent",
    description: "Let's discuss your child's learning and progress.",
    message: "Hi Sir, my child is in ___. I'd like some guidance.",
  },
  {
    title: "School, college or collaboration",
    description: "For workshops, talks and other collaborations.",
    message: "Hi Sir, I'm from ___ and would like to invite you for ___.",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#193d2e] py-14 text-white sm:py-12"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#f07836]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#08734d]/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-16 max-w-3xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-[#f49a67]">
            Ready when you are
          </p>

          <h2 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            A question is
            <br />a good place to <span className="text-[#f07836]">start.</span>
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            Students, parents, schools, colleges: if you&apos;re unsure about
            anything, from a single chapter to a career choice, message me. I
            usually reply the same day.
          </p>
        </div>

        {/* Contact options */}
        <div className="grid gap-4 md:grid-cols-3">
          {contactOptions.map((option, index) => (
            <a
              key={option.title}
              href={`${whatsapp}?text=${encodeURIComponent(option.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#f07836]/60 hover:bg-white/[0.09]"
            >
              <div>
                <span className="mb-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#f07836]/15 text-sm font-semibold text-[#f49a67]">
                  0{index + 1}
                </span>

                <h3 className="text-xl font-semibold">{option.title}</h3>

                <p className="mt-3 text-sm leading-6 text-white/55">
                  {option.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between text-sm font-semibold text-[#f49a67]">
                Start a conversation
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </a>
          ))}
        </div>

        {/* Direct contact details */}
        <div className="mt-16 grid gap-6 border-t border-white/15 pt-10 md:grid-cols-4">
          {/* WhatsApp */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              WhatsApp
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-md font-semibold transition-colors hover:text-[#f49a67]"
            >
              <MessageCircle size={19} className="text-[#f07836]" />
              Message on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Call */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Call
            </p>
            <a
              href="tel:+919867654274"
              className="inline-flex items-center gap-3 text-md font-semibold transition-colors hover:text-[#f49a67]"
            >
              <Phone size={16} className="text-[#f07836]" />
              +91 9867654274
            </a>
          </div>

          {/* Email */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Email
            </p>

            <a
              href="mailto:info@keeyurkhatri.com"
              className="inline-flex items-center gap-3 text-md font-semibold transition-colors hover:text-[#f49a67]"
            >
              <Mail size={19} className="text-[#f07836]" />
              info@keeyurkhatri.com
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Location */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Visit
            </p>

            <div className="flex items-center gap-3 text-md font-semibold">
              <MapPin size={19} className="shrink-0 text-[#f07836]" />
              Shakti Academy, Bhayandar West
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
