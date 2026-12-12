"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import MagneticButton from "../effects/MagneticButton";

export const navLinks = [
  { label: "Students says", href: "/#testimonials" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#journey" },
  { label: "Shakti Academy", href: "/#academy" },
  { label: "What I teach", href: "/#teaching" },
  { label: "Free lessons", href: "/#lessons" },
  { label: "Giving back", href: "/#giving-back" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(scrollTop > 25);

      setProgress(
        maxScroll > 0
          ? Math.min(100, (scrollTop / maxScroll) * 100)
          : 0
      );

      if (pathname !== "/") {
        setActive("");
        ticking = false;
        return;
      }

      if (scrollTop < 100) {
        setActive("");
      } else {
        const activationPoint = window.innerHeight * 0.35;
        let currentSection = "";

        navLinks.forEach(({ href }) => {
          const sectionId = href.split("#")[1];
          const section = document.getElementById(sectionId);

          if (!section) return;

          const rect = section.getBoundingClientRect();

          if (
            rect.top <= activationPoint &&
            rect.bottom > activationPoint
          ) {
            currentSection = href;
          }
        });

        if (currentSection) setActive(currentSection);
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActive("");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`/#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      }
    );

    navLinks.forEach(({ href }) => {
      const sectionId = href.split("#")[1];
      const section = document.getElementById(sectionId);

      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-[90] bg-[#172126]/55 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-[100] px-3 transition-all duration-500 sm:px-5 lg:px-5 xl:px-8 ${
          scrolled ? "pt-2" : "pt-3 sm:pt-4"
        }`}
      >
        <div
          className={`relative mx-auto transition-all duration-500 ${
            scrolled ? "max-w-[1340px]" : "max-w-[1480px]"
          }`}
        >
          <div
            className={`relative grid grid-cols-[minmax(0,1fr)_auto] items-center overflow-hidden rounded-full border px-3 transition-all duration-500 sm:px-5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-3 lg:px-5 xl:gap-5 xl:px-6 ${
              scrolled
                ? "h-[65px] border-[#68777C]/35 bg-[#263238]/80 shadow-[0_12px_40px_rgba(20,29,33,0.16)] backdrop-blur-2xl"
                : "h-[70px] border-[#68777C]/30 bg-[#263238]/72 shadow-[0_8px_35px_rgba(20,29,33,0.12)] backdrop-blur-2xl"
            }`}
          >
            {/* Glass highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.035] via-transparent to-[#F4D35E]/[0.045]"
            />

            {/* Brand */}
            <Link
              href="/"
              onClick={closeMenu}
              className="group relative flex min-w-0 items-center justify-self-start lg:col-start-1"
            >
              <span className="flex flex-col gap-[5px] text-center">
                <span className="whitespace-nowrap font-serif text-[21px] font-bold leading-none tracking-[-0.7px] sm:text-[23px]">
                  <span className="text-[#F4D35E] transition-colors duration-300 group-hover:text-[#FFE995]">
                    Keeyur
                  </span>{" "}
                  <span className="text-white transition-colors duration-300 group-hover:text-[#F4D35E]">
                    Khatri
                  </span>
                </span>

                <span className="whitespace-nowrap text-[7px] font-semibold uppercase tracking-[0.1em] text-[#B5C0C1] sm:text-[9px]">
                  EDUCATOR · FOUNDER · SHAKTI ACADEMY
                </span>
              </span>
            </Link>

            {/* Desktop navigation - lg and above */}
            <nav
              aria-label="Main navigation"
              className="relative hidden min-w-0 items-center justify-center lg:flex lg:col-start-2"
            >
              <div className="flex min-w-0 items-center gap-0.5 rounded-full border border-white/[0.09] bg-[#172126]/35 px-1 py-[5px] shadow-inner shadow-black/10 xl:gap-1 xl:px-[7px]">
                {navLinks.map((link) => {
                  const isActive = active === link.href;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`group relative overflow-hidden whitespace-nowrap rounded-full px-2 py-[11px] text-[10px] font-semibold leading-none transition-all duration-300 xl:px-2.5 xl:text-[11px] 2xl:px-3 2xl:text-[12px] ${
                        isActive
                          ? "bg-gradient-to-b from-[#FFE995] via-[#F4D35E] to-[#EBC348] text-[#263238] shadow-[0_3px_14px_rgba(244,211,94,0.22)]"
                          : "text-[#D2DADB] hover:bg-white/[0.09] hover:text-[#F4D35E]"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-gradient-to-b from-white/25 to-transparent"
                        />
                      )}

                      <span className="relative z-10 flex items-center px-0.5">
                        {link.label}

                        {isActive && (
                          <span className="ml-[4px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#263238]" />
                        )}
                      </span>

                      {!isActive && (
                        <span className="absolute bottom-[5px] left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#F4D35E] transition-all duration-300 group-hover:w-4/5" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Let's talk CTA - lg and above */}
            <div className="relative hidden justify-self-end lg:block lg:col-start-3">
              <MagneticButton
                href="/contact"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#F4D35E]/70 bg-[#F4D35E] py-[6px] pl-3 pr-[5px] text-[11px] font-bold leading-none text-[#263238] shadow-[0_5px_18px_rgba(244,211,94,0.16)] transition-all duration-300 hover:border-[#FFE995] hover:bg-[#FFE995] hover:shadow-[0_8px_25px_rgba(244,211,94,0.25)] xl:gap-2 xl:pl-4 xl:pr-[6px] xl:text-[12px]"
              >
                <span>Let&apos;s talk</span>

                <span className="grid h-[32px] w-[32px] shrink-0 place-items-center rounded-full bg-[#263238] text-[#F4D35E] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#34434A] xl:h-[35px] xl:w-[35px]">
                  <ArrowUpRight size={18} strokeWidth={2.2} />
                </span>
              </MagneticButton>
            </div>

            {/* Menu icon - below lg only */}
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={
                menuOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="relative grid h-10 w-10 shrink-0 place-items-center justify-self-end rounded-full border border-white/15 bg-white/[0.07] text-[#F4D35E] transition-all duration-300 hover:border-[#F4D35E] hover:bg-[#F4D35E] hover:text-[#263238] active:scale-95 lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Scroll progress */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-6 right-6 h-[2px] overflow-hidden rounded-full bg-white/[0.08]"
            >
              <span
                className="block h-full rounded-full bg-gradient-to-r from-[#EAC54B] via-[#F4D35E] to-[#FFE99C] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Mobile navigation - below lg only */}
          <div
            id="mobile-menu"
            className={`absolute inset-x-0 top-full mt-3 origin-top overflow-y-auto rounded-[24px] border border-[#46545A] bg-[#263238]/[0.98] shadow-[0_22px_60px_rgba(15,24,28,0.35)] backdrop-blur-2xl transition-all duration-300 lg:hidden ${
              menuOpen
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible -translate-y-2 scale-[0.98] opacity-0"
            }`}
            style={{ maxHeight: "calc(100dvh - 105px)" }}
          >
            <nav
              className="flex flex-col p-3 sm:p-4"
              aria-label="Mobile navigation"
            >
              <div className="mb-3 flex items-center justify-between px-3 pt-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4D35E]">
                    Navigation
                  </span>
                  <span className="text-[11px] text-[#AEBABB]">
                    Explore the website
                  </span>
                </div>

                <span className="h-[1px] w-12 bg-gradient-to-r from-[#F4D35E] to-transparent" />
              </div>

              <div className="grid gap-1 sm:grid-cols-2 sm:gap-2">
                {navLinks.map((link, index) => {
                  const isActive = active === link.href;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 transition-all duration-300 ${
                        isActive
                          ? "border-[#F4D35E]/35 bg-gradient-to-r from-[#F4D35E]/20 to-[#F4D35E]/[0.06] text-[#FFE58A] shadow-[inset_3px_0_0_#F4D35E]"
                          : "border-transparent text-[#E0E6E5] hover:border-white/[0.08] hover:bg-white/[0.06] hover:text-[#F4D35E]"
                      }`}
                    >
                      <span className="text-[14px] font-semibold">
                        {link.label}
                      </span>

                      <span
                        className={`text-[10px] font-bold tracking-widest transition-colors duration-300 ${
                          isActive
                            ? "text-[#F4D35E]"
                            : "text-[#829094] group-hover:text-[#F4D35E]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/contact"
                onClick={closeMenu}
                className="group mt-4 flex items-center justify-between rounded-full border border-[#F4D35E]/60 bg-[#F4D35E] py-2 pl-6 pr-2 text-[14px] font-bold text-[#263238] transition-all duration-300 hover:bg-[#FFE995] active:scale-[0.98]"
              >
                <span>Let&apos;s talk</span>

                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#263238] text-[#F4D35E] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              <div className="mt-4 flex items-center justify-center gap-2 border-t border-white/[0.08] pt-4">
                <span className="text-[10px] font-semibold tracking-wide text-[#F4D35E]">
                  KEEYUR KHATRI
                </span>
                <span className="h-[3px] w-[3px] rounded-full bg-[#78858A]" />
                <span className="text-[10px] tracking-wide text-[#AEBABB]">
                  SHAKTI ACADEMY
                </span>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}