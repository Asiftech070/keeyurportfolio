"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const whatsapp = "https://whatsapp.com/channel/0029Va6gFOmD8SDrHqGnwX19";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Journey", href: "/#journey" },
  { name: "Shakti Academy", href: "/#academy" },
  { name: "Lessons", href: "/#lessons" },
  { name: "Contact", href: "/#contact" },
];

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/keeyur.k88",
    icon: "instagram",
    color: "#E4405F",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@ProfKeeyurKhatri",
    icon: "youtube",
    color: "#FF0000",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/prof.keyurkhatri",
    icon: "facebook",
    color: "#1877F2",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/keyurkhatri/",
    icon: "linkedin",
    color: "#0A66C2",
  },
  {
    name: "WhatsApp",
    href: whatsapp,
    icon: "whatsapp",
    color: "#25D366",
  },
  {
    name: "Telegram",
    href: "https://t.me/profkeyurkhatri",
    icon: "telegram",
    color: "#26A5E4",
  },
];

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

    case "linkedin":
      return (
        <svg {...common}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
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

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <>
      <footer className="relative overflow-hidden bg-[#F5F7F6] text-[#263238]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#F4D35E]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:gap-16">
            <div className="max-w-sm">
              <Link
                href="#home"
                aria-label="Keeyur Khatri - Back to home"
                className="group inline-block"
              >
                <h3 className="text-3xl font-bold tracking-tight">
                  <span className="text-[#A47C17]">Keeyur</span>{" "}
                  <span className="text-[#263238]">Khatri</span>
                </h3>

                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78858A]">
                  Educator · Founder · Shakti Academy
                </p>
              </Link>

              <p className="mt-7 text-sm leading-7 text-[#78858A]">
                Teaching with purpose. Building understanding. Helping students
                find confidence in what they learn and the paths they choose.
              </p>

              <Link
                href="https://www.shaktiacademy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#A47C17] transition-colors hover:text-[#263238]"
              >
                Visit Shakti Academy
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div>
              <h4 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-[#A0A9A8]">
                Explore
              </h4>

              <nav aria-label="Footer navigation">
                <ul className="grid grid-cols-2 gap-x-5 gap-y-4">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-[#59676B] transition-colors duration-200 hover:text-[#A47C17]"
                      >
                        {link.name}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <h4 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-[#A0A9A8]">
                Find me around
              </h4>

              <div className="grid grid-cols-2 gap-x-5 gap-y-5">
                {socials.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.name}`}
                    className="group inline-flex items-center gap-3 text-sm text-[#59676B] transition-colors duration-200 hover:text-[#263238]"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#263238]/10 bg-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md"
                      style={{ color: social.color }}
                    >
                      <SocialIcon name={social.icon} />
                    </span>

                    <span className="transition-colors group-hover:text-[#263238]">
                      {social.name}
                    </span>
              </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#263238]/10 py-7 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-[#78858A]">
              © {currentYear ?? 2026} Prof. Keeyur Khatri. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <Link
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Keeyur Khatri on WhatsApp"
        className="group fixed bottom-6 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.3)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[#1EBE5D] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.55 0 .23 5.31.23 11.83c0 2.09.55 4.13 1.6 5.93L.13 24l6.4-1.68a11.85 11.85 0 0 0 5.55 1.38h.01c6.52 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.41-8.38ZM12.09 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.8 1 1.01-3.7-.23-.38a9.82 9.82 0 0 1-1.51-5.21c0-5.45 4.44-9.89 9.9-9.89a9.83 9.83 0 0 1 7.01 2.91 9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>

        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#263238] px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
          Join My WhatsApp Channel
        </span>

        <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-[3px] border-[#F5F7F6] bg-[#F4D35E]" />
      </Link>
    </>
  );
}
