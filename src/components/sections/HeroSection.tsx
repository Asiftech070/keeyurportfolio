
"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  GraduationCap,
  BookOpen,
  Atom,
  Calculator,
  School,
  Play,
  Sparkles,
} from "lucide-react";
import AnimatedCounter from "../effects/AnimatedCounter";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Class 5–10",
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
      className="relative overflow-hidden bg-[#F5F7F6] pt-24 sm:pt-28"
    >
      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="pointer-events-none absolute left-1/2 top-20 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#F4D35E]/[0.09] blur-[140px]" />

      <div className="pointer-events-none absolute right-0 top-52 h-[300px] w-[300px] rounded-full bg-[#263238]/[0.025] blur-[100px]" />


      <div className="relative z-10 mx-auto max-w-[1350px] px-5 sm:px-8">
        <div className="mx-auto mt-6 max-w-[1000px] text-center">
          <h1 className="animate-[fade-in_0.8s_ease-out_both] text-[clamp(3.2rem,7vw,6.8rem)] font-medium leading-[1.05] tracking-[-0.055em] text-[#263238]">
            I&apos;m Keeyur,
            <br />

            <span className="font-semibold tracking-[-0.045em] text-[#A47C17] [font-family:var(--font-outfit)]">
              Educator & Mentor.
            </span>
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-14 rounded-full bg-[#F4D35E]" />
        </div>

        {/* ================= CENTER PORTRAIT ================= */}

        <div className="relative mx-auto h-[470px] -mt-2 max-w-[1000px] sm:h-[550px] lg:h-[590px]">

          {/* Yellow circular backdrop */}

          <div className="absolute -bottom-20 left-1/2 h-[290px] w-[390px] -translate-x-1/2 rounded-full bg-[#F4D35E] shadow-[0_20px_80px_rgba(244,211,94,0.18)] sm:h-[490px] sm:w-[490px] lg:-bottom-60 lg:h-[640px] lg:w-[640px]" />

          {/* Inner decorative circle */}

          <div className="absolute bottom-0 left-1/2 h-[240px] w-[340px] -translate-x-1/2 rounded-full border border-white/50 sm:h-[430px] sm:w-[430px] lg:h-[570px] lg:w-[570px]" />

          {/* Decorative marks */}

          <div className="absolute left-[13%] top-[36%] hidden rotate-[-15deg] text-[#B18C32] sm:block">
            <Sparkles size={28} strokeWidth={1.5} />
          </div>

          <div className="absolute right-[13%] top-[20%] hidden rotate-12 text-[#B18C32] sm:block">
            <Sparkles size={21} strokeWidth={1.5} />
          </div>

          {/* Left information */}

          <div className="absolute left-0 top-[20%] z-20 hidden max-w-[175px] lg:block">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-[#F4D35E]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#A47C17]">
                My approach
              </span>
            </div>

            <p className="text-[13px] font-medium leading-6 text-[#526168]">
              Making complex concepts simple, practical and easy to understand.
            </p>
          </div>

          {/* Right information */}

          <div className="absolute right-0 top-[20%] z-20 hidden text-right lg:block">
            <div className="mb-2 flex items-center justify-end gap-1 text-[#B18C32]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Sparkles key={i} size={11} fill="currentColor" />
              ))}
            </div>

            <p className="text-[34px] font-bold leading-none text-[#263238]">
              18+
            </p>

            <p className="mt-2 text-[10px] font-medium text-[#78858A]">
              Years of teaching experience
            </p>
          </div>

          {/* Portrait image */}

          <div className="absolute inset-x-0 bottom-10 left-4 z-10 mx-auto h-full w-full max-w-[580px] md:left-10">
            <Image
              src="/assets/professor-keeyur-khatri-cutout.png"
              alt="Prof. Keeyur Khatri"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 570px"
              className="object-contain object-bottom transition-transform duration-700 hover:scale-[1.025]"
            />
          </div>

          {/* Mobile experience badge */}

          <div className="absolute left-0 top-[25%] z-20 rounded-xl border border-[#E8E5D7] bg-white/95 px-3 py-2.5 shadow-[0_8px_25px_rgba(38,50,56,0.08)] backdrop-blur sm:left-[5%] sm:px-4 sm:py-3 lg:hidden">
            <p className="text-[17px] font-bold leading-none text-[#263238]">
              18+
            </p>

            <p className="mt-1 text-[8px] text-[#78858A] sm:text-[9px]">
              Years teaching
            </p>
          </div>

          {/* Mobile academy badge */}

          <div className="absolute -right-2 -top-4 z-20 rounded-xl border border-[#E8E5D7] bg-white/95 px-3 py-2.5 shadow-[0_8px_25px_rgba(38,50,56,0.08)] backdrop-blur sm:right-[5%] sm:top-[40%] sm:px-4 sm:py-3 lg:hidden">
            <p className="text-[9px] font-bold text-[#263238] sm:text-[10px]">
              Shakti Academy
            </p>

            <p className="mt-1 text-[8px] text-[#78858A] sm:text-[9px]">
              Since 2012
            </p>
          </div>

          {/* Buttons over portrait */}

          <div className="absolute bottom-[70px] left-1/2 z-30 flex w-max -translate-x-1/2 items-center gap-1 rounded-full border border-white/70 bg-[#263238]/25 p-1.5 shadow-[0_10px_35px_rgba(38,50,56,0.16)] backdrop-blur-md sm:bottom-[95px]">

            <Link
              href="#picker"
              className="group flex items-center gap-2 rounded-full bg-[#F4D35E] px-5 py-3 text-[11px] font-bold text-[#263238] shadow-sm transition-all duration-300 hover:bg-[#EAC54B] hover:shadow-md"
            >
              Find your class

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="#lessons"
              className="flex items-center gap-2 rounded-full border border-transparent px-5 py-3 text-[11px] font-bold text-white transition-all duration-300 hover:bg-white/15"
            >
              <Play size={13} fill="currentColor" />
              Free lessons
            </Link>
          </div>
        </div>
      </div>

      {/* ================= SERVICES PANEL ================= */}

      <div className="relative z-40 -mt-10 overflow-hidden bg-[#263238] px-5 pb-10 pt-10 text-white shadow-[0_-20px_60px_rgba(38,50,56,0.10)] sm:px-8 sm:pt-12 lg:px-12">

        {/* Background decoration */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-[350px] w-[350px] rounded-full bg-[#F4D35E]/[0.09] blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-white/[0.025] blur-[100px]" />

        <div className="relative mx-auto max-w-[1250px]">

          {/* Services heading */}

          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F4D35E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4D35E]" />
                What I teach
              </p>

              <h2 className="text-[32px] font-semibold tracking-tight text-white sm:text-[42px]">
                Learning made simpler.
              </h2>
            </div>

            <p className="max-w-[370px] text-[12px] leading-6 text-white/55">
              From school fundamentals to engineering mathematics, Shakti
              Academy helps students learn with clarity at every stage.
            </p>
          </div>

          {/* Services cards */}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.number}
                  href={service.href}
                  className="group relative min-h-[180px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#34434A] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#F4D35E]/60 hover:bg-[#3A4B51] hover:shadow-[0_15px_35px_rgba(0,0,0,0.15)]"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-[10px] font-medium tracking-[0.2em] text-white/35">
                      {service.number}
                    </span>

                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-[#F4D35E]/15 bg-[#F4D35E]/10 text-[#F4D35E] transition-all duration-300 group-hover:border-[#F4D35E] group-hover:bg-[#F4D35E] group-hover:text-[#263238]">
                      <Icon size={20} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="text-[15px] font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-[10px] text-white/50">
                    {service.subtitle}
                  </p>

                  <div className="absolute bottom-5 right-5 grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/50 transition-all duration-300 group-hover:border-[#F4D35E] group-hover:bg-[#F4D35E] group-hover:text-[#263238]">
                    <ArrowUpRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* ================= ANIMATED STATISTICS ================= */}

          <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">

            <div className="relative">

              <div className="mb-9 text-center">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#F4D35E]">
                  Our journey in numbers
                </p>

                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Numbers that tell our story.
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-y-9 lg:grid-cols-4 lg:gap-y-0">

                {/* Students taught */}

                <div className="group flex flex-col items-center text-center lg:border-r lg:border-white/10">
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#F4D35E]/10 text-[#F4D35E] transition-transform duration-300 group-hover:-translate-y-1">
                    <GraduationCap size={21} />
                  </div>

                  <p className="text-[clamp(2rem,4vw,3rem)] font-bold leading-none text-white">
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
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#F4D35E]/10 text-[#F4D35E] transition-transform duration-300 group-hover:-translate-y-1">
                    <BookOpen size={21} />
                  </div>

                  <p className="text-[clamp(2rem,4vw,3rem)] font-bold leading-none text-white">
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
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#F4D35E]/10 text-[#F4D35E] transition-transform duration-300 group-hover:-translate-y-1">
                    <BookOpen size={21} />
                  </div>

                  <p className="text-[clamp(2rem,4vw,3rem)] font-bold leading-none text-white">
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

                {/* Learning stages */}

                <div className="group flex min-w-0 flex-col items-center text-center">
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#F4D35E]/10 text-[#F4D35E] transition-transform duration-300 group-hover:-translate-y-1">
                    <Atom size={21} />
                  </div>

                  <div className="flex min-h-[58px] flex-col items-center justify-center gap-0 sm:flex-row sm:gap-2">
                    <p className="text-[clamp(1.1rem,2vw,1.3rem)] font-bold leading-none tracking-tight text-white">
                      class 5
                    </p>

                    <span className="text-xs font-semibold text-[#F4D35E]">
                      —
                    </span>

                    <p className="text-[clamp(1.1rem,2vw,1.3rem)] font-bold leading-none tracking-tight text-white">
                      Engineering
                    </p>
                  </div>

                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45 sm:text-[11px]">
                    Every Learning Stage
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
