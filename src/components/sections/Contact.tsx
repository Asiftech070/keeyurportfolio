"use client";

import { ArrowUpRight, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

const whatsapp = "https://wa.me/9867654274";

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
      className="relative overflow-hidden bg-[#263238] py-10 text-white sm:py-14"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F4D35E]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#34434A]/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-[#F4D35E]">
            Ready when you are
          </p>

          <h2 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            A question is
            <br />a good place to{" "}
            <span className="text-[#F4D35E]">start.</span>
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            Students, parents, schools, colleges: if you&apos;re unsure about
            anything, from a single chapter to a career choice, message me. I
            usually reply the same day.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {contactOptions.map((option, index) => (
            <Link
              key={option.title}
              href={`${whatsapp}?text=${encodeURIComponent(option.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#34434A]/65 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#F4D35E]/50 hover:bg-[#34434A]"
            >
              <div>
                <span className="mb-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4D35E]/15 text-sm font-semibold text-[#F4D35E]">
                  0{index + 1}
                </span>

                <h3 className="text-xl font-semibold text-white">
                  {option.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/60">
                  {option.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between text-sm font-semibold text-[#F4D35E]">
                Start a conversation

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              WhatsApp
            </p>

            <Link
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#F4D35E]"
            >
              <MessageCircle size={19} className="shrink-0 text-[#F4D35E]" />
              Message on WhatsApp
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Call
            </p>

            <Link
              href="tel:+919867654274"
              className="inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#F4D35E]"
            >
              <Phone size={17} className="shrink-0 text-[#F4D35E]" />
              +91 9867654274
            </Link>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Email
            </p>

            <Link
              href="mailto:info@keeyurkhatri.com"
              className="inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#F4D35E]"
            >
              <Mail size={19} className="shrink-0 text-[#F4D35E]" />
              info@keeyurkhatri.com
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Visit
            </p>

            <div className="flex items-center gap-3 text-sm font-semibold text-white">
              <MapPin size={19} className="shrink-0 text-[#F4D35E]" />
              Shakti Academy, Bhayandar West
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}