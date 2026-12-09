"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import MagneticButton from "../effects/MagneticButton";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Shakti Academy", href: "#academy" },
  { label: "What I teach", href: "#teaching" },
  { label: "Free lessons", href: "#lessons" },
  { label: "Students say", href: "#testimonials" },
  { label: "Giving back", href: "#giving-back" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Scroll progress
  useEffect(() => {
    let ticking = false;

    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(scrollTop > 25);

      setProgress(
        maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0,
      );

      if (scrollTop < 100) {
        setActive("");
      } else {
        const activationPoint = window.innerHeight * 0.35;

        let currentSection = "";

        navLinks.forEach(({ href }) => {
          const section = document.querySelector(href);

          if (!section) return;

          const rect = section.getBoundingClientRect();

          if (rect.top <= activationPoint && rect.bottom > activationPoint) {
            currentSection = href;
          }
        });

        if (currentSection) {
          setActive(currentSection);
        }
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
  }, []);

  // Active section observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      },
    );

    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Mobile menu handling
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const onResize = () => {
      if (window.innerWidth >= 1280) closeMenu();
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
        className={`fixed inset-0 z-[90] bg-[#20213b]/30 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-[100] px-3 transition-all duration-500 sm:px-5 lg:px-8 ${
          scrolled ? "pt-2" : "pt-3 sm:pt-4"
        }`}
      >
        <div
          className={`relative mx-auto transition-all duration-500 ${
            scrolled ? "max-w-[1320px]" : "max-w-[1480px]"
          }`}
        >
          <div
            className={`relative grid grid-cols-[1fr_auto] items-center rounded-full border px-3 transition-all duration-500 sm:px-5 lg:px-6 xl:grid-cols-[minmax(220px,1fr)_auto_minmax(150px,1fr)] xl:gap-4 ${
              scrolled
                ? "h-[58px] border-[#e9e8ed] bg-[#f8f9fc]/95 shadow-[0_8px_30px_rgba(30,35,55,0.08)] backdrop-blur-2xl"
                : "h-[68px] border-[#e9e8ed] bg-[#f8f9fc]/90 shadow-[0_4px_20px_rgba(30,35,55,0.04)] backdrop-blur-xl"
            }`}
          >
            {/* Brand */}
            <a
              href="/home"
              onClick={closeMenu}
              className="group flex min-w-0 items-center gap-3 justify-self-start"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[13px] bg-[#f2ffed] shadow-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 sm:h-11 sm:w-11">
                <Image
                  src="/assets/shakti-academy-emblem.png"
                  alt="Shakti Academy emblem"
                  width={44}
                  height={44}
                  priority
                  className="h-full w-full object-contain p-1"
                />
              </span>

              <span className="flex flex-col gap-[5px]">
                <span className="whitespace-nowrap font-serif text-[19px] font-bold leading-none tracking-[-0.5px] text-[#20213b] sm:text-[21px]">
                  <span className="text-[#f07836]">K</span>eeyur{" "}
                  <span className="text-[#f07836]">K</span>hatri
                </span>

                <span className="whitespace-nowrap text-[5px] font-semibold uppercase tracking-[0.10em] text-[#77798a] sm:text-[9px]">
                  EDUCATOR · FOUNDER · SHAKTI ACADEMY
                </span>
              </span>
            </a>

            {/* Desktop navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center justify-center xl:flex"
            >
              <div className="flex items-center gap-1 rounded-full bg-[#edeef3] p-[5px]">
                {navLinks.map((link) => {
                  const isActive = active === link.href;

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`whitespace-nowrap rounded-full px-3 py-[11px] text-[12px] font-medium leading-none transition-all duration-300 2xl:px-[15px] ${
                        isActive
                          ? "bg-white text-[#ed702f] shadow-sm"
                          : "text-[#55576b] hover:bg-white/80 hover:text-[#ed702f]"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </nav>

            {/* Desktop magnetic CTA */}
            <div className="hidden justify-self-end xl:block">
              <MagneticButton
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#f07836] py-[6px] pl-5 pr-[6px] text-[12px] font-bold leading-none text-white shadow-[0_5px_16px_rgba(240,120,54,0.24)] transition-colors duration-300 hover:bg-[#e96d2e] hover:shadow-[0_9px_24px_rgba(240,120,54,0.36)]"
              >
                <span>Let&apos;s talk</span>

                <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-white text-[#f07836] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={18} strokeWidth={2.2} />
                </span>
              </MagneticButton>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 shrink-0 place-items-center justify-self-end rounded-full bg-[#f07836]/10 text-[#ed702f] transition-all duration-300 hover:bg-[#f07836] hover:text-white active:scale-95 xl:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Scroll progress */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[1.5px] left-5 right-5 h-[2px] overflow-hidden rounded-full"
            >
              <span
                className="block h-full rounded-full bg-gradient-to-r from-[#f07836] to-[#65a36a] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Mobile navigation */}
          <div
            id="mobile-menu"
            className={`absolute inset-x-0 top-full mt-2 origin-top overflow-y-auto rounded-2xl border border-[#e9e8ed] bg-[#f8f9fc]/[0.98] shadow-[0_18px_45px_rgba(30,35,55,0.14)] backdrop-blur-2xl transition-all duration-300 xl:hidden ${
              menuOpen
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible -translate-y-2 scale-[0.98] opacity-0"
            }`}
            style={{ maxHeight: "calc(100dvh - 100px)" }}
          >
            <nav
              className="flex flex-col p-3 sm:p-4"
              aria-label="Mobile navigation"
            >
              <div className="grid gap-1 sm:grid-cols-2 sm:gap-2">
                {navLinks.map((link, index) => {
                  const isActive = active === link.href;

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors duration-200 ${
                        isActive
                          ? "bg-[#f07836]/10 text-[#ed702f]"
                          : "text-[#34354b] hover:bg-black/[0.03] hover:text-[#ed702f]"
                      }`}
                    >
                      <span className="text-[14px] font-semibold">
                        {link.label}
                      </span>

                      <span className="text-[11px] tracking-widest text-[#a4a1a0]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </a>
                  );
                })}
              </div>

              <a
                href="/contact"
                onClick={closeMenu}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#f07836] px-6 py-4 text-[15px] font-bold text-white shadow-lg shadow-[#f07836]/25 transition-all hover:bg-[#e96d2e] active:scale-[0.98]"
              >
                Let&apos;s talk
                <ArrowUpRight size={18} />
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
