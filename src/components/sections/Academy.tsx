"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  GraduationCap,
  School,
  FlaskConical,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const programs = [
  {
    number: "01",
    title: "School",
    subtitle: "class 5–10",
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
      className="relative isolate overflow-hidden bg-[#F5F7F6] px-5 pb-10 sm:px-8 sm:pb-8 lg:px-12"
    >
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#F4D35E]/[0.10] blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#263238]/[0.06] blur-[110px]" />

      <div className="mx-auto max-w-[1250px]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-2">
              <span className="h-[2px] w-5 bg-[#F4D35E]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#A47C17]">
                The academy I built
              </p>
            </div>

            <h2 className="max-w-[700px] text-[clamp(2.8rem,6vw,5.7rem)] font-semibold leading-[0.94] text-[#263238]">
              What I built.
              <br />
              <span className="text-[#A47C17]">What we became.</span>
            </h2>
          </div>

          <div className="max-w-[330px]">
            <p className="text-[13px] leading-7 text-[#78858A]">
              One classroom became an academy. Today, students can learn with
              us from class 5 all the way to Engineering.
            </p>
          </div>
        </div>

        <div className="grid overflow-hidden rounded-[28px] border border-[#E3E8E7] shadow-[0_20px_70px_rgba(38,50,56,0.06)] lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col justify-between p-7 sm:p-9 lg:p-10">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#F4D35E]/20 text-[#A47C17]">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#A47C17]">
                    Since 2012
                  </p>

                  <p className="mt-1 text-[11px] font-semibold text-[#263238]">
                    Shakti Academy · Bhayandar West
                  </p>
                </div>
              </div>

              <h3 className="max-w-[520px] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.02] text-[#263238]">
                It started with a problem.
                <span className="text-[#A47C17]">
                  {" "}We built the solution.
                </span>
              </h3>

              <p className="mt-7 text-[12px] leading-[2] text-[#78858A] sm:text-[13px]">
                Shakti began with a problem I&apos;d faced myself. During my
                own engineering years there was no good coaching in Bhayandar
                — we had to travel all the way to Borivali or Dadar for it. So
                we started one, right here in Bhayandar.
              </p>

              <p className="mt-4 text-[12px] leading-[2] text-[#78858A] sm:text-[13px]">
                For 14 years we focused on Diploma and Degree Engineering,
                with exclusive batches for autonomous college students,
                aligned to MSBTE, Mumbai University and autonomous syllabi.
              </p>

              <p className="mt-4 text-[12px] leading-[2] text-[#78858A] sm:text-[13px]">
                In 2026 we opened School, Science and Commerce sections. I
                don&apos;t teach every class at Shakti, and that&apos;s
                deliberate. We believe quality teaching should be a standard
                across every classroom.
              </p>
            </div>

            <Link
              href="https://www.shaktiacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex w-fit items-center gap-4 rounded-full bg-[#F4D35E] py-2 pl-6 pr-2 text-[11px] font-bold text-[#263238] shadow-[0_8px_25px_rgba(38,50,56,0.10)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFE995] hover:shadow-[0_14px_30px_rgba(38,50,56,0.14)]"
            >
              Visit shaktiacademy

              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#263238] text-[#F4D35E] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </div>

          <div className="relative  overflow-hidden bg-[#34434A]">
            <Image
              src="/assets/shakti-academy.jpg"
              alt="Shakti Academy campus and learning environment"
              fill
              sizes="(max-width: 1024px) 98vw, 48vw"
              className="object-fit transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#263238]/85 via-[#263238]/10 to-[#263238]/05" />

            <div className="absolute left-6 top-6 rounded-full border border-white/15 bg-[#263238]/50 px-4 py-2 backdrop-blur-xl sm:left-8 sm:top-8">
              <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#F4D35E]" />
                Learning since 2012
              </p>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.22em] text-[#F4D35E]">
                One academy. Many possibilities.
              </p>

              <h3 className="max-w-[420px] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[0.98] text-white">
                A place to learn.
                <br />
                A place to grow.
              </h3>

              <div className="mt-6 flex items-center gap-3">
                <div className="h-[2px] w-10 bg-[#F4D35E]" />

                <p className="text-[10px] font-medium tracking-wide text-white/75">
                  Shakti Academy · Bhayandar West
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-5 rounded-[24px] border border-[#E3E8E7] bg-[#EDF1EF] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-10">
          <div>
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#A47C17]">
              What matters most
            </p>

            <h3 className="max-w-[390px] text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-[1.02] text-[#263238]">
              Good teaching isn&apos;t left to chance.
            </h3>

            <p className="mt-4 max-w-[360px] text-[11px] leading-6 text-[#78858A]">
              Every new teacher goes through a process designed to help us
              maintain the quality students deserve.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {teachingStandards.map((item, index) => (
              <div
                key={item}
                className="group flex items-start gap-3 rounded-xl border border-[#E3E8E7] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#E4D9B5] hover:shadow-[0_10px_25px_rgba(38,50,56,0.06)]"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F4D35E]/20 text-[#A47C17] transition-colors duration-300 group-hover:bg-[#F4D35E] group-hover:text-[#263238]">
                  <CheckCircle2 size={15} />
                </span>

                <div>
                  <span className="mb-1 block text-[8px] font-bold tracking-[0.15em] text-[#A47C17]">
                    STEP 0{index + 1}
                  </span>

                  <p className="text-[10px] font-medium leading-[1.7] text-[#526168] sm:text-[11px]">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 sm:mt-24">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#A47C17]">
                Find your learning path
              </p>

              <h3 className="text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-none text-[#263238]">
                One roof. Every stage.
              </h3>
            </div>

            <p className="max-w-[300px] text-[11px] leading-6 text-[#78858A]">
              From the first school concepts to advanced engineering subjects,
              there&apos;s a path for every learner.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {programs.map((program) => {
              const Icon = program.icon;

              return (
                <Link
                  key={program.number}
                  href="#contact"
                  className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border border-[#E3E8E7] bg-white p-5 transition-all duration-500 hover:-translate-y-2 hover:border-[#E4D9B5] hover:shadow-[0_20px_45px_rgba(38,50,56,0.09)]"
                >
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#F4D35E]/[0.12] transition-transform duration-700 group-hover:scale-[2.2]" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.15em] text-[#A0AAAD]">
                      {program.number}
                    </span>

                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#F4D35E]/20 text-[#A47C17] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#F4D35E] group-hover:text-[#263238]">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>
                  </div>

                  <div className="relative mt-8">
                    <p className="text-[9px] font-bold uppercase tracking-[0.01em] text-[#A47C17]">
                      {program.subtitle}
                    </p>

                    <h4 className="mt-2 text-[21px] font-semibold text-[#263238]">
                      {program.title}
                    </h4>

                    <p className="mt-3 text-[10px] leading-[1.8] text-[#78858A]">
                      {program.description}
                    </p>
                  </div>

                  <div className="relative mt-auto flex items-center justify-between border-t border-[#EDF0EF] pt-4">
                    <span className="text-[8px] font-semibold text-[#78858A]">
                      {program.tag}
                    </span>

                    <span className="grid h-7 w-7 place-items-center rounded-full border border-[#E3E8E7] text-[#A47C17] transition-all duration-300 group-hover:border-[#F4D35E] group-hover:bg-[#F4D35E] group-hover:text-[#263238]">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-[24px] bg-[#263238] px-7 py-9 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-12 -top-28 h-72 w-72 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-4 -top-20 h-56 w-56 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -left-20 -bottom-32 h-64 w-64 rounded-full bg-[#F4D35E]/[0.07] blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#F4D35E]">
                Your next chapter starts here
              </p>

              <h3 className="max-w-[550px] text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.05] text-white">
                Let&apos;s find the right class for you.
              </h3>

              <p className="mt-3 text-[11px] leading-6 text-white/60">
                Explore the programs at Shakti Academy.
              </p>
            </div>

            <Link
              href="https://www.shaktiacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#F4D35E] py-2 pl-6 pr-2 text-[11px] font-bold text-[#263238] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFE995]"
            >
              Explore the academy

              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#263238] text-[#F4D35E] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}