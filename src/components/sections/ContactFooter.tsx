"use client";

import { ArrowUpRight, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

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

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/keeyur.k88",
    icon: "instagram",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@ProfKeeyurKhatri",
    icon: "youtube",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/prof.keyurkhatri",
    icon: "facebook",
  },
  {
    name: "WhatsApp",
    href: whatsapp,
    icon: "whatsapp",
  },
  {
    name: "Telegram",
    href: "https://t.me/shaktiacademyengg",
    icon: "telegram",
  },
];

// CUSTOM SOCIAL SVG ICONS
function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case "youtube":
      return (
        <svg {...common}>
          <path d="M22 12s0-4-.5-5.5a2.8 2.8 0 0 0-2-2C17.7 4 12 4 12 4s-5.7 0-7.5.5a2.8 2.8 0 0 0-2 2C2 8 2 12 2 12s0 4 .5 5.5a2.8 2.8 0 0 0 2 2C6.3 20 12 20 12 20s5.7 0 7.5-.5a2.8 2.8 0 0 0 2-2C22 16 22 12 22 12Z" />
          <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
        </svg>
      );

    case "facebook":
      return (
        <svg {...common}>
          <path d="M15 21v-8h3l.5-4H15V7c0-1.2.4-2 2-2h1.5V1.4C17.8 1.2 16.7 1 15.5 1 12 1 10 3.1 10 6.8V9H7v4h3v8z" />
        </svg>
      );

    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
          <path d="M8 8.5c.5 3 3 5.5 6 6l1.2-1.3-2-1-1 1c-1.2-.5-2-1.3-2.5-2.5l1-1-1-2z" />
        </svg>
      );

    case "telegram":
      return (
        <svg {...common}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      );

    default:
      return null;
  }
}

export default function ContactFooter() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  
  return (
    <>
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
              <br />a good place to{" "}
              <span className="text-[#f07836]">start.</span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              Students, parents, schools, colleges: if you're unsure about
              anything, from a single chapter to a career choice, message me. I
              usually reply the same day.
            </p>
          </div>

          {/* CONTACT OPTIONS */}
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

          {/* DIRECT CONTACT DETAILS */}
          <div className="mt-16 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3">
            {/* WHATSAPP */}
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
                WhatsApp
              </p>

              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-lg font-semibold transition-colors hover:text-[#f49a67]"
              >
                <MessageCircle size={19} className="text-[#f07836]" />
                Message on WhatsApp
                <ArrowUpRight size={16} />
              </a>

              <a
                href="tel:+919867654274"
                className="mt-3 flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
              >
                <Phone size={16} />
                +91 9867654274
              </a>
            </div>

            {/* EMAIL */}
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
                Email
              </p>

              <a
                href="mailto:info@keeyurkhatri.com"
                className="inline-flex items-center gap-3 text-lg font-semibold transition-colors hover:text-[#f49a67]"
              >
                <Mail size={19} className="text-[#f07836]" />
                info@keeyurkhatri.com
                <ArrowUpRight size={16} />
              </a>
            </div>

            {/* LOCATION */}
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/40">
                Visit
              </p>

              <div className="flex items-center gap-3 text-lg font-semibold">
                <MapPin size={19} className="shrink-0 text-[#f07836]" />
                Shakti Academy, Bhayandar West
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          FOOTER
      ===================================== */}
      <footer className="bg-[#f8f7f2] text-[#193d2e]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-12 lg:flex-row">
            {/* BRAND */}
            <a href="#home" className="group flex max-w-sm items-center gap-4">
              <img
                src="/assets/shakti-academy-emblem.png"
                alt="Shakti Academy emblem"
                className="h-16 w-16 object-contain"
              />

              <div>
                <h3 className="text-xl font-bold tracking-tight">
                  Keeyur Khatri
                </h3>

                <p className="mt-1 text-xs tracking-wide text-[#7b877e]">
                  Educator · Founder, Shakti Academy
                </p>
              </div>
            </a>

            {/* SOCIAL LINKS */}
            <div className="flex flex-wrap items-start gap-x-5 gap-y-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="group flex items-center gap-2 text-sm font-medium text-[#68766c] transition-colors hover:text-[#f07836]"
                >
                  <SocialIcon name={social.icon} />
                  {social.name}
                </a>
              ))}

              <a
                href="https://www.shaktiacademy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-[#08734d] transition-colors hover:text-[#f07836]"
              >
                Shakti Academy website
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* WORDMARK */}
          <div className="mt-12 flex justify-center border-t border-[#193d2e]/10 pt-8">
            <img
              src="/assets/shakti-academy-logo.png"
              alt="Keeyur Khatri wordmark"
              className="max-h-12 max-w-[220px] object-contain opacity-70"
            />
          </div>

          {/* COPYRIGHT */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-xs text-[#89938a] sm:flex-row sm:text-left">
            <p>
              © {currentYear ?? 2026} Prof. Keeyur Khatri. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* =====================================
          FLOATING WHATSAPP BUTTON
      ===================================== */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Keeyur Khatri on WhatsApp"
        className="group fixed bottom-6 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#16805a] text-white shadow-[0_8px_30px_rgba(8,115,77,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[#08734d] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
      >
        <MessageCircle size={29} strokeWidth={2.2} />

        {/* Tooltip */}
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#193d2e] px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
          Chat with me
        </span>

        {/* Online indicator */}
        <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-[3px] border-[#f8f7f2] bg-[#f07836]" />
      </a>
    </>
  );
}
