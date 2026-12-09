
"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";

const experiences = [
  {
    id: 1,
    period: "2010–2011",
    title: "St. Francis Institute",
    role: "Professor, Electronic Devices & Circuits",
    description:
      'My first full-time classroom. It taught me that "tough" subjects are usually just badly introduced.',
  },
  {
    id: 2,
    period: "2012–pres",
    title: "Shakti Academy, Bhayandar West",
    // role: "Founder",
    description:
      "Started in 2012 with Diploma and Degree Engineering students and exclusive batches for autonomous colleges. In 2026 we opened School, Science and Commerce sections too, so a student can now stay with us from Class 7 to their engineering degree.",
    featured: true,
  },
  {
    id: 3,
    period: "2012–2023",
    title: "Arihant Tutorials",
    role: "Science educator",
    description:
      "Eleven years with board and entrance-exam students, for a few of those years alongside Eureka at the same time.",
  },
  {
    id: 4,
    period: "2014–2022",
    title: "Eureka",
    role: "Science educator",
    description:
      "Seven to eight years teaching science, overlapping with Arihant for a stretch of that time.",
  },
  {
    id: 5,
    period: "2021–2025",
    title: "Clear Concepts",
    role: "Science & Engineering educator",
    description: "Four years teaching Science and Engineering students there.",
  },
];

export default function Path() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [linePosition, setLinePosition] = useState({
    top: 0,
    height: 0,
  });

  const [lineProgress, setLineProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    experiences.map(() => false),
  );

  // SCROLL-BASED TIMELINE LINE ANIMATION
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    let animationFrame = 0;

    const updateTimeline = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const markers = markerRefs.current.filter(
          (marker): marker is HTMLDivElement => marker !== null,
        );

        if (markers.length < 2) return;

        const timelineRect = timeline.getBoundingClientRect();

        const firstRect = markers[0].getBoundingClientRect();
        const lastRect = markers[markers.length - 1].getBoundingClientRect();

        const start = firstRect.top - timelineRect.top + firstRect.height / 2;
        const end = lastRect.top - timelineRect.top + lastRect.height / 2;

        const height = end - start;

        setLinePosition({
          top: start,
          height,
        });

        const triggerPoint = window.innerHeight * 0.68;

        const startScreen = firstRect.top + firstRect.height / 2;
        const endScreen = lastRect.top + lastRect.height / 2;

        const distance = endScreen - startScreen;

        const progress =
          distance > 0
            ? Math.max(
                0,
                Math.min(1, (triggerPoint - startScreen) / distance),
              )
            : 0;

        setLineProgress(progress);
      });
    };

    updateTimeline();

    window.addEventListener("scroll", updateTimeline, {
      passive: true,
    });

    window.addEventListener("resize", updateTimeline);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateTimeline);
      window.removeEventListener("resize", updateTimeline);
    };
  }, []);

  // EXPERIENCE CARDS REVEAL ON SCROLL
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const index = Number(
            (entry.target as HTMLElement).dataset.index,
          );

          setVisibleItems((previous) => {
            if (previous[index]) return previous;

            const updated = [...previous];
            updated[index] = true;
            return updated;
          });

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px",
      },
    );

    itemRefs.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="journey"
      className="relative isolate overflow-hidden bg-[#eaf4ec] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#16805a]/[0.06] blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#f07836]/[0.05] blur-[110px]" />

      <div className="mx-auto grid max-w-[1250px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* LEFT CONTENT */}
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <div className="mb-6 flex items-center gap-2">
            <span className="h-[2px] w-3 bg-[#f07836]" />

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#08734d]">
              The path so far
            </p>
          </div>

          <h2 className="max-w-[500px] text-[clamp(2.7rem,5vw,4.5rem)] font-semibold leading-[0.98] text-[#193d2e]">
            Years in class.
            <br />
            Lessons for life.
          </h2>

          <p className="mt-6 max-w-[440px] text-[13px] leading-[1.9] text-[#53675b] sm:text-[14px]">
            I&apos;ve taught in coaching classes, an engineering college and my
            own academy. Each one taught me something I still use.
          </p>

          {/* Highlight note */}
          <div className="mt-8 max-w-[440px] border-l-2 border-[#f07836] bg-white/85 px-5 py-5 shadow-[0_8px_30px_rgba(25,61,46,0.035)] sm:px-6">
            <p className="text-[11px] leading-[1.9] text-[#52665a] sm:text-[12px]">
              Shakti Academy has been running continuously since 2012 — as
              founder, my own time there has gone mostly into building and
              training the team, not teaching every batch myself. Alongside
              that, I kept teaching elsewhere: Arihant and Eureka at once for a
              few years, and Clear Concepts later.
            </p>
          </div>

          {/* Bottom detail */}
          <div className="mt-8 hidden items-center gap-3 lg:flex">
            <div className="grid h-10 w-10 place-items-center rounded-full border border-[#cbded0] bg-white/70 text-[#16805a]">
              <GraduationCap size={19} />
            </div>

            <div>
              <p className="text-[10px] font-bold text-[#193d2e]">
                A journey built through teaching
              </p>

              <p className="mt-1 text-[9px] text-[#829087]">
                Classrooms · Students · Experience
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT TIMELINE */}
        <div ref={timelineRef} className="relative">
          {/* Background timeline line */}
          <div
            className="pointer-events-none absolute left-[77.5px] w-px bg-[#cbded0] sm:left-[100.5px]"
            style={{
              top: `${linePosition.top}px`,
              height: `${linePosition.height}px`,
            }}
          />

          {/* Animated green timeline line */}
          <div
            className="pointer-events-none absolute left-[77px] z-[1] w-[2px] origin-top bg-gradient-to-b from-[#08a66a] via-[#16805a] to-[#55b98a] sm:left-[100px]"
            style={{
              top: `${linePosition.top}px`,
              height: `${linePosition.height}px`,
              transform: `scaleY(${lineProgress})`,
              transition: "transform 80ms linear",
            }}
          />

          <div className="space-y-5 sm:space-y-6">
            {experiences.map((experience, index) => {
              const isVisible = visibleItems[index];

              const circleProgress = lineProgress * (experiences.length - 1);

              const isReached = circleProgress >= index;

              const isApproaching =
                circleProgress >= index - 0.25 && circleProgress < index;

              return (
                <div
                  key={experience.id}
                  ref={(element) => {
                    itemRefs.current[index] = element;
                  }}
                  data-index={index}
                  className="relative grid grid-cols-[58px_20px_minmax(0,1fr)] items-start gap-2 sm:grid-cols-[77px_23px_minmax(0,1fr)] sm:gap-3"
                >
                  {/* DATE */}
                  <div
                    className={`pt-2 text-center text-[8px] text-black transition-all duration-700 md:text-right sm:text-[10px] ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-3 opacity-0"
                    }`}
                  >
                    {experience.period}
                  </div>

                  {/* ANIMATED CIRCLE */}
                  <div
                    ref={(element) => {
                      markerRefs.current[index] = element;
                    }}
                    className="relative z-10 flex justify-center pt-[6px]"
                  >
                    <div
                      className={`relative grid h-[17px] w-[17px] place-items-center rounded-full border-2 transition-all duration-500 ${
                        isReached
                          ? "scale-110 border-[#08a66a] bg-[#08a66a] shadow-[0_0_0_5px_rgba(8,166,106,0.12)]"
                          : isApproaching
                            ? "scale-110 border-[#08a66a] bg-white"
                            : "scale-100 border-[#b9d1c0] bg-[#eaf4ec]"
                      }`}
                    >
                      <span
                        className={`h-[7px] w-[7px] rounded-full transition-all duration-500 ${
                          isReached
                            ? "scale-100 bg-white"
                            : "scale-75 bg-[#b9d1c0]"
                        }`}
                      />
                    </div>

                    {/* Circle glow */}
                    <span
                      className={`absolute left-1/2 top-[14px] -z-10 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#08a66a]/20 blur-md transition-opacity duration-500 ${
                        isReached ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>

                  {/* EXPERIENCE CARD */}
                  <article
                    className={`group relative overflow-hidden rounded-2xl border px-2 py-4 md:p-4 transition-all duration-500 sm:p-6 ${
                      experience.featured
                        ? "border-[#16805a]/40 bg-gradient-to-br from-[#193d2e] via-[#174b36] to-[#08734d] shadow-[0_15px_45px_rgba(8,115,77,0.20)] hover:shadow-[0_20px_55px_rgba(8,115,77,0.28)]"
                        : "border-[#dce8dd] bg-[#fffefa] shadow-[0_5px_20px_rgba(25,61,46,0.025)] hover:border-[#b8d5c0] hover:shadow-[0_10px_30px_rgba(25,61,46,0.07)]"
                    } ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                    }`}
                    style={{
                      transitionDelay: `${index * 80}ms`,
                    }}
                  >
                    {/* Hover accent */}
                    <div
                      className={`absolute inset-y-0 left-0 w-[3px] origin-bottom bg-[#f07836] transition-transform duration-700 ease-out ${
                        isReached ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    {/* Featured decorative glow */}
                    {experience.featured && (
                      <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#f07836]/10 blur-3xl" />
                    )}

                    {/* Card heading */}
                    <div className="relative flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-[15px] font-semibold sm:text-[17px] ${
                          experience.featured
                            ? "text-white"
                            : "text-[#193d2e]"
                        }`}
                      >
                        {experience.title}
                      </h3>

                      {experience.featured && (
                        <span className="inline-flex items-center rounded-full border border-[#f07836]/40 bg-[#f07836] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.14em] text-white shadow-sm">
                          <Sparkles size={10} className="mr-1" />
                          Founder
                        </span>
                      )}
                    </div>

                    {/* Role */}
                    <p
                      className={`relative mt-2 text-[10px] font-bold tracking-wide sm:text-[11px] ${
                        experience.featured
                          ? "text-[#a8e2c4]"
                          : "text-[#08734d]"
                      }`}
                    >
                      {experience.role}
                    </p>

                    {/* Description */}
                    <p
                      className={`relative mt-3 text-[11px] leading-[1.6] sm:text-[12px] sm:leading-[1.9] ${
                        experience.featured
                          ? "text-white/75"
                          : "text-[#68786d]"
                      }`}
                    >
                      {experience.description}
                    </p>

                    {/* Card bottom detail */}
                    <div className="relative mt-4 flex items-center justify-between">
                      <span
                        className={`text-[8px] font-medium uppercase tracking-[0.13em] ${
                          experience.featured
                            ? "text-[#a8e2c4]"
                            : "text-[#a0aca2]"
                        }`}
                      >
                        {experience.featured
                          ? "Building a learning community"
                          : "Part of the journey"}
                      </span>

                      <ArrowUpRight
                        size={14}
                        className={`transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                          experience.featured
                            ? "text-[#f5a16f]"
                            : "text-[#a2b2a5] group-hover:text-[#f07836]"
                        }`}
                      />
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Timeline ending */}
          <div className="ml-[87px] mt-7 flex items-center gap-2 sm:ml-[112px]">
            <Sparkles size={13} className="text-[#f07836]" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#718779]">
              And the journey continues
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
