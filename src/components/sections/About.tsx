
"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Users,
  Sparkles,
} from "lucide-react";

import AnimatedCounter from "../effects/AnimatedCounter";
import Link from "next/link";

const subjects = [
  "11th / 12th Science",
  "Physics",
  "Mathematics",
  "Electronics & Circuits",
  "Digital Techniques",
  "Bifocal Subjects",
  "Diploma Engineering",
  "Degree Engineering",
];

const visualCards = [
  {
    number: "01",
    title: "The Educator",
    subtitle: "18+ years of teaching with purpose.",
    description:
      "Turning complicated concepts into simple, meaningful learning experiences.",
    image: "/assets/keeyur-educator.jpg",
    label: "TEACHING WITH CLARITY",
    position: "object-top",
  },
  {
    number: "02",
    title: "The Mentor",
    subtitle: "Guiding students beyond the classroom.",
    description:
      "Helping students make confident decisions about studies, careers and their future.",
    image: "/assets/keeyur-mentor.jpg",
    label: "GUIDANCE THAT MATTERS",
    position: "object-top",
  },
  {
    number: "03",
    title: "The Founder",
    subtitle: "The vision behind Shakti Academy.",
    description:
      "Building a learning space where students at every stage can grow with confidence.",
    image: "/assets/keeyur-founder.jpg",
    label: "A VISION FOR EDUCATION",
    position: "object-top",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F5F7F6] px-5 pb-10 pt-10 sm:px-8 sm:pt-10 lg:px-12 lg:pb-14 lg:pt-14"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#F4D35E]/[0.10] blur-[110px]" />

      <div className="pointer-events-none absolute -left-40 bottom-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#34434A]/[0.05] blur-[110px]" />

      <div className="relative mx-auto max-w-[1250px]">

        {/* ABOUT INTRO + STATISTICS */}

        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">

          {/* LEFT CONTENT */}

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F4D35E]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-[#A47C17]">
                A little about me
              </span>

              <span className="h-px w-10 bg-[#D9D8CB]" />
            </div>

            <h2 className="max-w-[570px] text-[clamp(2.8rem,5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#263238]">
              Start with the why.
              <br />

              <span className="font-serif font-medium italic text-[#A47C17]">
                Build from there.
              </span>
            </h2>

            <div className="mt-8 max-w-[560px] space-y-5 text-[13px] leading-[1.9] text-[#68767B] sm:text-[14px]">
              <p>
                Most students who come to me aren&apos;t weak.
                They were taught the formula before anyone told
                them why it exists. So that&apos;s where I start,
                with the why. Then we practise until the method
                stops feeling like a trick and starts feeling obvious.
              </p>

              <p>
                I&apos;ve used the same approach with a Class 8
                student learning what a force is and a third-year
                engineer revising signals. The level changes.
                The way the idea lands doesn&apos;t.
              </p>

              <p>
                Outside the syllabus, a lot of my time goes to
                conversations that aren&apos;t about marks: which
                stream after 10th, JEE or CET, Diploma or 12th,
                what to do after a bad semester. I&apos;ve had
                these with students and with parents, often more
                than once.
              </p>
            </div>

            {/* Subjects */}

            <div className="mt-8">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A47C17]">
                Areas I teach
              </p>

              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-[#DDE3E1] bg-white px-3.5 py-2 text-[10px] font-semibold text-[#34434A] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4D35E] hover:bg-[#263238] hover:text-[#F4D35E]"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            {/* Journey link */}

            <Link
              href="#journey"
              className="group mt-8 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#A47C17]"
            >
              See where I&apos;ve taught

              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#D9D8CB] bg-white text-[#263238] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#F4D35E] group-hover:bg-[#F4D35E]">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          {/* RIGHT STATISTICS */}

          <div className="relative">
            <div className="grid grid-cols-2 gap-3">

              {/* Experience */}

              <div className="group min-h-[150px] rounded-2xl border border-[#E2E7E5] bg-white p-5 shadow-[0_8px_35px_rgba(38,50,56,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E8D99B] hover:shadow-[0_14px_35px_rgba(38,50,56,0.08)] sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#899397]">
                    Experience
                  </span>

                  <GraduationCap
                    size={19}
                    className="text-[#A47C17]"
                  />
                </div>

                <p className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-none tracking-tight text-[#263238]">
                  <AnimatedCounter value={18} suffix="+" />
                </p>

                <p className="mt-2 text-[10px] font-medium text-[#899397]">
                  Years in the classroom
                </p>
              </div>

              {/* Students */}

              <div className="group min-h-[150px] rounded-2xl border border-[#E2E7E5] bg-white p-5 shadow-[0_8px_35px_rgba(38,50,56,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E8D99B] hover:shadow-[0_14px_35px_rgba(38,50,56,0.08)] sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#899397]">
                    Students
                  </span>

                  <Users size={19} className="text-[#A47C17]" />
                </div>

                <p className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-none tracking-tight text-[#263238]">
                  <AnimatedCounter value={5000} suffix="+" />
                </p>

                <p className="mt-2 text-[10px] font-medium text-[#899397]">
                  Students taught
                </p>
              </div>

              {/* YouTube lessons */}

              <div className="group col-span-2 overflow-hidden rounded-2xl bg-[#263238] p-6 text-white shadow-[0_12px_35px_rgba(38,50,56,0.12)] transition-all duration-300 hover:shadow-[0_18px_45px_rgba(38,50,56,0.18)] sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#F4D35E]">
                      Free learning for everyone
                    </p>

                    <p className="mt-3 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none tracking-[-0.02em] text-white">
                      <AnimatedCounter value={934} suffix="+" />
                    </p>

                    <p className="mt-2 text-[11px] font-medium text-[#D2DADB]">
                      Free lessons on YouTube
                    </p>
                  </div>

                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#F4D35E]/30 bg-[#F4D35E]/10 text-[#F4D35E] transition-transform duration-500 group-hover:rotate-12">
                    <BookOpen size={22} />
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                  <span className="text-[10px] font-semibold text-[#D2DADB]">
                    Knowledge should be accessible.
                  </span>

                  <Link
                    href="#lessons"
                    className="inline-flex items-center gap-2 text-[10px] font-bold text-[#F4D35E] transition-all hover:gap-3"
                  >
                    Explore lessons
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Teaching range */}

            <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#E2E7E5] bg-white px-5 py-4 shadow-[0_8px_35px_rgba(38,50,56,0.035)]">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#899397]">
                  Teaching range
                </p>

                <p className="mt-1 text-[15px] font-bold text-[#263238]">
                  Class 5 to Engineering
                </p>
              </div>

              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#F4D35E]/20 text-[#A47C17]">
                <Sparkles size={19} />
              </div>
            </div>
          </div>
        </div>

        {/* THREE IMAGE CARDS */}

        <div className="mt-16 lg:mt-20">

          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A47C17]">
                The person behind the teaching
              </p>

              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#263238] sm:text-3xl">
                More than just a teacher.
              </h3>
            </div>

            <p className="max-w-[340px] text-[11px] leading-6 text-[#78858A]">
              An educator, a mentor and a vision to make
              learning meaningful for every student.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {visualCards.map((card) => (
              <div
                key={card.number}
                className="group relative isolate h-[390px] overflow-hidden rounded-2xl bg-[#34434A] shadow-[0_10px_35px_rgba(38,50,56,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(38,50,56,0.18)] sm:h-[430px]"
              >
                {/* Portrait */}

                <Image
                  src={card.image}
                  alt={`Keeyur Khatri - ${card.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover ${card.position} transition-transform duration-700 group-hover:scale-105`}
                />

                {/* Image overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-[#182328] via-[#182328]/35 to-[#182328]/5" />

                {/* Top label */}

                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#263238]/60 px-3 py-2 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F4D35E]" />

                  <span className="text-[8px] font-bold uppercase tracking-[0.15em] text-white">
                    {card.label}
                  </span>
                </div>

                {/* Number */}

                <span className="absolute right-5 top-5 text-sm font-semibold text-white/80">
                  {card.number}
                </span>

                {/* Bottom content */}

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h4 className="text-2xl font-semibold tracking-tight text-white">
                    {card.title}
                  </h4>

                  <p className="mt-2 text-[12px] font-semibold text-[#F4D35E]">
                    {card.subtitle}
                  </p>

                  <p className="mt-2 max-w-[290px] text-[11px] leading-6 text-white/70">
                    {card.description}
                  </p>

                  <div className="mt-4 h-px w-full bg-white/20 transition-all duration-500 group-hover:bg-[#F4D35E]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* THINGS STUDENTS KNOW */}

        <div className="mt-16 grid gap-6 rounded-2xl border border-[#E2E7E5] bg-white p-6 shadow-[0_8px_35px_rgba(38,50,56,0.025)] sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4D35E]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A47C17]">
                Things my students know about me
              </p>
            </div>

            <h3 className="text-2xl font-semibold leading-tight tracking-tight text-[#263238] sm:text-3xl">
              It&apos;s not just about finishing the syllabus.
            </h3>
          </div>

          <div className="space-y-5">

            <div className="flex gap-4">
              <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F4D35E]/20 text-[#A47C17]">
                <Lightbulb size={16} />
              </span>

              <p className="text-[12px] leading-7 text-[#68767B] sm:text-[13px]">
                When I bring in a real-life example or a small
                experiment, students tell me the concept finally
                clicks.
              </p>
            </div>

            <div className="flex gap-4">
              <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#263238]/[0.07] text-[#34434A]">
                <Sparkles size={16} />
              </span>

              <p className="text-[12px] leading-7 text-[#68767B] sm:text-[13px]">
                Ask me my favourite chapter and I&apos;ll dodge it:
                one topic or one subject can&apos;t be the favourite.
                Every chapter has its own story.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
