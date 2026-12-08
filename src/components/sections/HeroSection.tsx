"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  BookOpen,
  Atom,
  Calculator,
  School,
  Play,
  Sparkles,
} from "lucide-react";
import AnimatedCounter from "../effects/AnimatedCounter";

const services = [
  {
    number: "01",
    title: "Class 7–10",
    subtitle: "Foundation & Olympiad",
    icon: School,
    href: "#teach-stage-1",
  },
  {
    number: "02",
    title: "11–12 Science",
    subtitle: "JEE · NEET · MHT-CET",
    icon: Atom,
    href: "#teach-stage-2",
  },
  {
    number: "03",
    title: "Commerce",
    subtitle: "11th–12th Commerce",
    icon: Calculator,
    href: "#teach-stage-3",
  },
  {
    number: "04",
    title: "Diploma & Degree",
    subtitle: "Engineering Mathematics",
    icon: GraduationCap,
    href: "#teach-stage-4",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#fbfaf7] pt-28 sm:pt-32"
    >
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#f07836]/[0.045] blur-[120px]" />

      {/* ================= HERO INTRO ================= */}
      <div className="relative z-10 mx-auto max-w-[1350px] px-5 sm:px-8">
        {/* Greeting */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-[#e8e5dd] bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#f07836]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#365445] sm:text-[10px]">
              Educator · Mentor · Founder, Shakti Academy
            </span>
            <Sparkles size={12} className="text-[#f07836]" />
          </div>
        </div>

        {/* Main heading */}
        <div className="mx-auto mt-6 max-w-[900px] text-center">
          <h1 className="animate-[fade-in_0.8s_ease-out_both] text-[clamp(3.2rem,7.8vw,6.8rem)] font-semibold leading-[0.92] tracking-[-0.075em] text-[#191d1a]">
            I&apos;m Keeyur,
            <br />
            <span className="text-[#08734d]">Educator & Mentor.</span>
          </h1>

          {/* <p className="mx-auto mt-5 max-w-[530px] text-[13px] leading-6 text-[#747a73] sm:text-[14px]">
            I make tough ideas click. For over 18 years, I&apos;ve
            helped students turn difficult concepts into
            confidence and academic success.
          </p> */}
        </div>

        {/* ================= CENTER PORTRAIT ================= */}
        <div className="relative mx-auto mt-7 h-[470px] max-w-[1000px] sm:h-[550px] lg:h-[590px]">
          {/* Orange circular backdrop */}
          <div className="absolute -bottom-60 left-1/2 h-[290px] w-[390px] -translate-x-1/2 rounded-full bg-[#ffa96d] shadow-[0_0_80px_rgba(240,120,54,0.12)] sm:h-[390px] sm:w-[390px] lg:h-[640px] lg:w-[640px]" />
          {/* Small decorative marks */}
          <div className="absolute left-[13%] top-[36%] hidden rotate-[-15deg] text-[#f07836] sm:block">
            <Sparkles size={28} strokeWidth={1.5} />
          </div>

          <div className="absolute right-[13%] top-[20%] hidden rotate-12 text-[#f07836] sm:block">
            <Sparkles size={21} strokeWidth={1.5} />
          </div>

          {/* Left information */}
          <div className="absolute left-0 top-[20%] z-20 hidden max-w-[175px] lg:block">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-[#f07836]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#f07836]">
                My approach
              </span>
            </div>
            <p className="text-[13px] font-semibold leading-6 text-[#3e4941]">
              Making complex concepts simple, practical and easy to understand.
            </p>
          </div>

          {/* Right information */}
          <div className="absolute right-0 top-[20%] z-20 hidden text-right lg:block">
            <div className="mb-2 flex items-center justify-end gap-1 text-[#f07836]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Sparkles key={i} size={11} fill="currentColor" />
              ))}
            </div>
            <p className="text-[34px] font-bold leading-none tracking-[-0.06em] text-[#1d2921]">
              18+
            </p>
            <p className="mt-2 text-[10px] font-medium text-[#747a73]">
              Years of teaching experience
            </p>
          </div>

          {/* Portrait image */}
          <div className="absolute inset-x-0 bottom-10 left-10 z-10 mx-auto h-full w-full max-w-[580px]">
            <Image
              src="/assets/professor-keeyur-khatri-cutout.png"
              alt="Prof. Keeyur Khatri"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 570px"
              className="object-contain object-bottom transition-transform duration-700 hover:scale-[1.025]"
            />
          </div>

          {/* Mobile experience label */}
          <div className="absolute left-0 top-[25%] z-20 rounded-lg border border-white bg-white/90 px-3 py-2 shadow-lg backdrop-blur sm:left-[5%] lg:hidden">
            <p className="text-[17px] font-bold leading-none text-[#183d30]">
              18+
            </p>
            <p className="mt-1 text-[9px] text-[#78857c]">Years teaching</p>
          </div>

          {/* Mobile academy label */}
          <div className="absolute right-0 top-[40%] z-20 rounded-lg border border-white bg-white/90 px-3 py-2 shadow-lg backdrop-blur sm:right-[5%] lg:hidden">
            <p className="text-[10px] font-bold text-[#183d30]">
              Shakti Academy
            </p>
            <p className="mt-1 text-[9px] text-[#78857c]">Since 2012</p>
          </div>

          {/* Buttons over portrait */}

          <div className="absolute bottom-[70px] left-1/2 z-30 flex w-max -translate-x-1/2 items-center gap-1 rounded-full border border-white/90 bg-white/2 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-sm sm:bottom-[95px]">
            <a
              href="#picker"
              className="group flex items-center gap-2 rounded-full bg-[#f07836] px-5 py-3 text-[11px] font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#e66b2e]"
            >
              Find your class
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#lessons"
              className="flex items-center gap-2 rounded-full border border-transparent px-5 py-3 text-[11px] font-bold text-white transition-all duration-300 hover:bg-white/15"
            >
              <Play size={13} fill="currentColor" />
              Free lessons
            </a>
          </div>

          {/* Portrait name label */}
          {/* <div className="absolute bottom-20 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-4 py-2 text-[10px] font-semibold text-[#263c2e] shadow-md backdrop-blur-md">
            Prof. Keeyur Khatri
            <span className="ml-2 font-normal text-[#8b938b]">
              · Shakti Academy
            </span>
          </div> */}
        </div>
      </div>

      {/* ================= BLACK SERVICES PANEL ================= */}
      <div
        id="teaching"
        className="relative z-40 -mt-10 overflow-hidden bg-[#171917] px-5 pb-10 pt-10 text-white shadow-[0_-20px_60px_rgba(0,0,0,0.10)] sm:px-8 sm:pt-12 lg:px-12"
      >
        <div className="pointer-events-none absolute -right-32 -top-32 h-[350px] w-[350px] rounded-full bg-[#f07836]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-[1250px]">
          {/* Services heading */}
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#f07836]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f07836]" />
                What I teach
              </p>

              <h2 className="text-[32px] font-semibold tracking-[-0.05em] sm:text-[42px]">
                Learning made simpler.
              </h2>
            </div>

            <p className="max-w-[370px] text-[12px] leading-6 text-white/45">
              From school fundamentals to engineering mathematics, Shakti
              Academy helps students learn with clarity at every stage.
            </p>
          </div>

          {/* Services cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <a
                  key={service.number}
                  href={service.href}
                  className="group relative min-h-[180px] overflow-hidden rounded-2xl border border-white/10 bg-[#222522] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#f07836]/60 hover:bg-[#292c29]"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.2em] text-white/30">
                      {service.number}
                    </span>

                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#f07836]/10 text-[#f07836] transition-all duration-300 group-hover:bg-[#f07836] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="text-[15px] font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-[10px] text-white/45">
                    {service.subtitle}
                  </p>

                  <div className="absolute bottom-5 right-5 grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/50 transition-all duration-300 group-hover:border-[#f07836] group-hover:bg-[#f07836] group-hover:text-white">
                    <ArrowUpRight size={14} />
                  </div>
                </a>
              );
            })}
          </div>

          {/* ================= ANIMATED STATISTICS ================= */}
          <div className="relative mt-5 overflow-hidden p-2">
            {/* Background decoration */}
            {/* <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#f07836]/[0.08] blur-[80px]" /> */}

            <div className="relative">
              <div className="mb-8 text-center">
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Numbers that tell our story.
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-y-9 lg:grid-cols-4 lg:gap-y-0">
                {/* Students taught */}
                <div className="group flex flex-col items-center text-center lg:border-r lg:border-white/10">
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#f07836]/10 text-[#f07836] transition-transform duration-300 group-hover:-translate-y-1">
                    <GraduationCap size={21} />
                  </div>

                  <p className="text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.06em] text-white">
                    <AnimatedCounter
                      value={5000}
                      suffix="+"
                      className="tabular-nums"
                    />
                  </p>

                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45 sm:text-[11px]">
                    Students taught
                  </p>
                </div>

                {/* Years in classroom */}
                <div className="group flex flex-col items-center text-center lg:border-r lg:border-white/10">
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#08734d]/20 text-[#45b98a] transition-transform duration-300 group-hover:-translate-y-1">
                    <BookOpen size={21} />
                  </div>

                  <p className="text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.06em] text-white">
                    <AnimatedCounter
                      value={18}
                      suffix="+"
                      className="tabular-nums"
                    />
                  </p>

                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45 sm:text-[11px]">
                    Years in classroom
                  </p>
                </div>

                {/* Free YouTube lessons */}
                <div className="group flex flex-col items-center text-center lg:border-r lg:border-white/10">
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#f07836]/10 text-[#f07836] transition-transform duration-300 group-hover:-translate-y-1">
                    <BookOpen size={21} />
                  </div>

                  <p className="text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.06em] text-white">
                    <AnimatedCounter
                      value={934}
                      suffix="+"
                      className="tabular-nums"
                    />
                  </p>

                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45 sm:text-[11px]">
                    Free YouTube lessons
                  </p>
                </div>

                {/* Teaching range */}
                <div className="group flex flex-col items-center text-center">
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#08734d]/20 text-[#45b98a] transition-transform duration-300 group-hover:-translate-y-1">
                    <Atom size={21} />
                  </div>

                  <div className="flex items-center gap-1 mt-3">
                    <p className="text-[clamp(1.5rem,2vw,2.5rem)] font-bold leading-none tracking-[-0.06em] text-white">
                      Class 7
                    </p>

                    <p className="my-1 text-[11px] font-semibold text-[#f07836]">
                      _
                    </p>

                    <p className="text-[clamp(1.5rem,2vw,2.5rem)] font-bold leading-none tracking-[-0.06em] text-white">
                      Engineering
                    </p>
                  </div>

                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45 sm:text-[11px]">
                    Complete learning journey
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
