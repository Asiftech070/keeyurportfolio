
"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  GraduationCap,
  School,
  BookOpen,
  FlaskConical,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const programs = [
  {
    number: "01",
    title: "School",
    subtitle: "Class 7–10",
    description: "CBSE, ICSE and SSC. Strong basics before the board year.",
    icon: School,
    tag: "Build strong foundations",
  },
  {
    number: "02",
    title: "Foundation",
    subtitle: "Olympiad & Competitive",
    description:
      "Olympiad and competitive exam preparation for students who want to start early.",
    icon: Sparkles,
    tag: "Start ahead",
  },
  {
    number: "03",
    title: "Science",
    subtitle: "11th–12th",
    description: "JEE, NEET, MHT-CET preparation, or focused board learning.",
    icon: FlaskConical,
    tag: "Science with direction",
  },
  {
    number: "04",
    title: "Commerce",
    subtitle: "11th–12th",
    description:
      "Accounts, Economics, Secretarial Practice, IT, Organisation of Commerce and Maths.",
    icon: BriefcaseBusiness,
    tag: "Learn business fundamentals",
  },
  {
    number: "05",
    title: "Engineering",
    subtitle: "Diploma & Degree",
    description:
      "Semester-wise learning for Diploma and Degree Engineering students.",
    icon: Calculator,
    tag: "From concepts to careers",
  },
];

const teachingStandards = [
  "Every new teacher conducts a demo lecture.",
  "We identify teaching strengths and areas to improve.",
  "Detailed feedback is shared with the teacher.",
  "A second demo determines whether they continue.",
];

export default function Academy() {
  return (
    <section
      id="academy"
      className="relative isolate overflow-hidden bg-[#f4f7f0] px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#16805a]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#f07836]/[0.07] blur-[110px]" />

      <div className="mx-auto max-w-[1250px]">

        {/* ====================================== */}
        {/* SECTION INTRO */}
        {/* ====================================== */}

        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-2">
              <span className="h-[2px] w-5 bg-[#f07836]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#08734d]">
                The academy I built
              </p>
            </div>

            <h2 className="max-w-[700px] text-[clamp(2.8rem,6vw,5.7rem)] font-semibold leading-[0.94] tracking-[-0.075em] text-[#193d2e]">
              What I built.
              <br />
              <span className="text-[#16805a]">What we became.</span>
            </h2>
          </div>

          <div className="max-w-[330px]">
            <p className="text-[13px] leading-7 text-[#65766a]">
              One classroom became an academy. Today, students can
              learn with us from Class 7 all the way to Engineering.
            </p>
          </div>
        </div>

        {/* ====================================== */}
        {/* MAIN STORY + IMAGE */}
        {/* ====================================== */}

        <div className="grid overflow-hidden rounded-[28px] border border-[#dce7dc] bg-white shadow-[0_20px_70px_rgba(25,61,46,0.06)] lg:grid-cols-[1fr_1.05fr]">

          {/* LEFT STORY */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">

            <div>
              <div className="mb-8 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#fff0e7] text-[#f07836]">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#16805a]">
                    Since 2012
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#193d2e]">
                    Shakti Academy · Bhayandar West
                  </p>
                </div>
              </div>

              <h3 className="max-w-[520px] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-[#193d2e]">
                It started with a problem.
                <span className="text-[#f07836]">
                  {" "}We built the solution.
                </span>
              </h3>

              <p className="mt-7 text-[12px] leading-[2] text-[#66766a] sm:text-[13px]">
                Shakti began with a problem I&apos;d faced myself.
                During my own engineering years there was no good
                coaching in Bhayandar — we had to travel all the
                way to Borivali or Dadar for it. So we started one,
                right here in Bhayandar.
              </p>

              <p className="mt-4 text-[12px] leading-[2] text-[#66766a] sm:text-[13px]">
                For 14 years we focused on Diploma and Degree
                Engineering, with exclusive batches for autonomous
                college students, aligned to MSBTE, Mumbai University
                and autonomous syllabi.
              </p>

              <p className="mt-4 text-[12px] leading-[2] text-[#66766a] sm:text-[13px]">
                In 2026 we opened School, Science and Commerce
                sections. I don&apos;t teach every class at Shakti,
                and that&apos;s deliberate. We believe quality teaching
                should be a standard across every classroom.
              </p>
            </div>

            <a
              href="https://www.shaktiacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex w-fit items-center gap-4 rounded-full bg-[#f07836] py-2 pl-6 pr-2 text-[11px] font-bold text-white shadow-[0_8px_25px_rgba(240,120,54,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e66b2d] hover:shadow-[0_14px_30px_rgba(240,120,54,0.3)]"
            >
              Visit shaktiacademy

              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#f07836] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative min-h-[370px] overflow-hidden bg-[#dcebe0] sm:min-h-[500px] lg:min-h-[650px]">

            {/* Replace this image path with your actual academy image */}
            <Image
              src="/assets/shakti-academy.jpg"
              alt="Shakti Academy campus and learning environment"
              fill
              sizes="(max-width: 1024px) 98vw, 48vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />

            {/* Image overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#102c20]/75 via-transparent to-[#102c20]/10" />

            <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-black/25 px-4 py-2 backdrop-blur-xl sm:left-8 sm:top-8">
              <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#f07836]" />
                Learning since 2012
              </p>
            </div>

            {/* Image bottom caption */}
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.22em] text-[#ffb17f]">
                One academy. Many possibilities.
              </p>

              <h3 className="max-w-[420px] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-white">
                A place to learn.
                <br />
                A place to grow.
              </h3>

              <div className="mt-6 flex items-center gap-3">
                <div className="h-[2px] w-10 bg-[#f07836]" />
                <p className="text-[10px] font-medium tracking-wide text-white/75">
                  Shakti Academy · Bhayandar West
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ====================================== */}
        {/* QUALITY / TEACHING APPROACH */}
        {/* ====================================== */}

        <div className="mt-5 grid gap-5 rounded-[24px] border border-[#dce7dc] bg-[#e8f1e9] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-10">

          <div>
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#f07836]">
              What matters most
            </p>

            <h3 className="max-w-[390px] text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#193d2e]">
              Good teaching isn&apos;t left to chance.
            </h3>

            <p className="mt-4 max-w-[360px] text-[11px] leading-6 text-[#66766a]">
              Every new teacher goes through a process designed
              to help us maintain the quality students deserve.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {teachingStandards.map((item, index) => (
              <div
                key={item}
                className="group flex items-start gap-3 rounded-xl border border-[#d7e5d9] bg-white/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#16805a]/40 hover:shadow-[0_10px_25px_rgba(25,61,46,0.06)]"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e5f3e9] text-[#16805a] transition-colors duration-300 group-hover:bg-[#16805a] group-hover:text-white">
                  <CheckCircle2 size={15} />
                </span>

                <div>
                  <span className="mb-1 block text-[8px] font-bold tracking-[0.15em] text-[#f07836]">
                    STEP 0{index + 1}
                  </span>

                  <p className="text-[10px] font-medium leading-[1.7] text-[#405a49] sm:text-[11px]">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ====================================== */}
        {/* PROGRAMS */}
        {/* ====================================== */}

        <div className="mt-20 sm:mt-24">

          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#16805a]">
                Find your learning path
              </p>

              <h3 className="text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.07em] text-[#193d2e]">
                One roof. Every stage.
              </h3>
            </div>

            <p className="max-w-[300px] text-[11px] leading-6 text-[#7a897e]">
              From the first school concepts to advanced engineering
              subjects, there&apos;s a path for every learner.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {programs.map((program) => {
              const Icon = program.icon;

              return (
                <a
                  key={program.number}
                  href="#contact"
                  className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border border-[#dce7dc] bg-white p-5 transition-all duration-500 hover:-translate-y-2 hover:border-[#16805a]/40 hover:shadow-[0_20px_45px_rgba(25,61,46,0.09)]"
                >
                  {/* Hover background */}
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#16805a]/[0.06] transition-transform duration-700 group-hover:scale-[2.2]" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.15em] text-[#a0aea3]">
                      {program.number}
                    </span>

                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf4ec] text-[#16805a] transition-all duration-300 group-hover:bg-[#16805a] group-hover:text-white group-hover:rotate-6">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>
                  </div>

                  <div className="relative mt-8">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#f07836]">
                      {program.subtitle}
                    </p>

                    <h4 className="mt-2 text-[21px] font-semibold tracking-[-0.05em] text-[#193d2e]">
                      {program.title}
                    </h4>

                    <p className="mt-3 text-[10px] leading-[1.8] text-[#7b897e]">
                      {program.description}
                    </p>
                  </div>

                  <div className="relative mt-auto flex items-center justify-between border-t border-[#edf1ec] pt-4">
                    <span className="text-[8px] font-semibold text-[#849387]">
                      {program.tag}
                    </span>

                    <span className="grid h-7 w-7 place-items-center rounded-full border border-[#dce7dc] text-[#16805a] transition-all duration-300 group-hover:border-[#f07836] group-hover:bg-[#f07836] group-hover:text-white">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* ====================================== */}
        {/* BOTTOM CTA */}
        {/* ====================================== */}

        <div className="relative mt-16 overflow-hidden rounded-[24px] bg-[#193d2e] px-7 py-9 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-12 -top-28 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-20 h-56 w-56 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#ffad78]">
                Your next chapter starts here
              </p>

              <h3 className="max-w-[550px] text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.06em] text-white">
                Let&apos;s find the right class for you.
              </h3>

              <p className="mt-3 text-[11px] leading-6 text-white/55">
                Explore the programs at Shakti Academy.
              </p>
            </div>

            <a
              href="https://www.shaktiacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#f07836] py-2 pl-6 pr-2 text-[11px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e66b2e]"
            >
              Explore the academy

              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#f07836] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
