"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { id: 1, image: "/assets/testim1.jpg" },
  { id: 2, image: "/assets/testim2.jpg" },
  { id: 3, image: "/assets/testim3.jpg" },
  { id: 4, image: "/assets/testim4.jpg" },
  { id: 5, image: "/assets/testim5.jpg" },
  { id: 6, image: "/assets/testim6.jpg" },
  { id: 7, image: "/assets/testim7.jpg" },
  { id: 8, image: "/assets/testim8.jpg" },
];

// Rendered 4 times so the loop stays seamless even on very wide screens
const COPIES = [0, 1, 2, 3];
// Auto-scroll speed in pixels per second
const SPEED = 45;

export default function StudentNotes() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const hoverRef = useRef(false);
  const touchRef = useRef(false);
  const lightboxRef = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeLightbox = () => setSelectedIndex(null);

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null
        ? 0
        : (current - 1 + testimonials.length) % testimonials.length
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? 0 : (current + 1) % testimonials.length
    );
  };

  // keep a ref in sync so the animation loop can read it
  useEffect(() => {
    lightboxRef.current = selectedIndex !== null;
  }, [selectedIndex]);

  /* Auto-scrolling carousel (JS-driven, loops seamlessly) */
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const setWidth = () => el.scrollWidth / COPIES.length;

    // start on the 2nd copy so we can loop in both directions
    posRef.current = setWidth();
    el.scrollLeft = posRef.current;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      const paused =
        hoverRef.current || touchRef.current || lightboxRef.current;

      if (!paused) {
        const w = setWidth();
        let next = posRef.current + SPEED * dt;
        if (next >= w * 2) next -= w;
        posRef.current = next;
        el.scrollLeft = next;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    // user scrolled manually (swipe / trackpad / wheel) -> sync + wrap
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - posRef.current) < 2) return;
      const w = setWidth();
      let pos = el.scrollLeft;
      if (pos >= w * 2) pos -= w;
      else if (pos < w) pos += w;
      if (pos !== el.scrollLeft) el.scrollLeft = pos;
      posRef.current = pos;
    };

    el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, []);

  const handleTouchStart = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    touchRef.current = true;
  };

  const handleTouchEnd = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    // brief delay so momentum scrolling can finish before auto-scroll resumes
    resumeTimer.current = setTimeout(() => {
      touchRef.current = false;
    }, 1500);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <>
      <style>{`.sn-scroller::-webkit-scrollbar{display:none}`}</style>

      <section
        id="testimonials"
        className="overflow-hidden bg-[#f8f7f2] pb-16 sm:pb-24"
      >
        <div className="mx-auto mb-8 max-w-7xl px-5 sm:mb-12 sm:px-8 lg:px-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#f07836] sm:mb-4">
            Student notes
          </p>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-5">
            <h2 className="text-3xl font-semibold tracking-tight text-[#193d2e] sm:text-5xl">
              In their own words.
            </h2>

            <p className="text-sm text-[#7b877e]">
              A glimpse of what students have shared.
            </p>
          </div>
        </div>

        {/* INFINITE CAROUSEL */}
        <div className="relative w-full">
          <div
            ref={scrollerRef}
            className="sn-scroller flex w-full overflow-x-auto overflow-y-hidden py-3"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            onMouseEnter={() => (hoverRef.current = true)}
            onMouseLeave={() => (hoverRef.current = false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            {COPIES.map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
                aria-hidden={copy !== 1}
              >
                {testimonials.map((item, index) => (
                  <button
                    key={`${copy}-${item.id}`}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    tabIndex={copy === 1 ? 0 : -1}
                    className="group/card relative h-[300px] w-[220px] shrink-0 overflow-hidden rounded-[18px] border border-[#e5e8df] bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:h-[370px] sm:w-[270px]"
                    aria-label={`Open testimonial image ${index + 1}`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#eeeee8]">
                      <Image
                        src={item.image}
                        alt={`Student handwritten testimonial ${index + 1}`}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 220px, 270px"
                        className="object-contain transition-transform duration-500 group-hover/card:scale-[1.03]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* SIDE FADE */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f8f7f2] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f8f7f2] to-transparent sm:w-24" />
        </div>
      </section>

      {/* FULL-SCREEN IMAGE VIEW */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10251c]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Student testimonial image"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:rotate-90 hover:bg-[#f07836] sm:right-5 sm:top-5 sm:h-12 sm:w-12"
            aria-label="Close image"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#f07836] sm:left-8 sm:h-14 sm:w-14"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className="relative h-[78dvh] w-full max-w-3xl sm:h-[82dvh]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={testimonials[selectedIndex].id}
              src={testimonials[selectedIndex].image}
              alt="Handwritten student testimonial"
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#f07836] sm:right-8 sm:h-14 sm:w-14"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/80">
            {selectedIndex + 1} / {testimonials.length}
          </div>
        </div>
      )}
    </>
  );
}