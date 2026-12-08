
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

const highlights = [
  {
    title: "Learning by understanding",
    description:
      "Real-life examples and small experiments help students connect difficult concepts with the world around them.",
    icon: Lightbulb,
    color: "bg-[#fff0e5]",
    iconColor: "text-[#ef7838]",
  },
  {
    title: "Every student is different",
    description:
      "From a Class 8 student discovering force to an engineering student revising signals, the approach adapts to the learner.",
    icon: Users,
    color: "bg-[#e9f3e9]",
    iconColor: "text-[#16805a]",
  },
  {
    title: "Guidance beyond marks",
    description:
      "Honest conversations about streams, JEE, CET, Diploma, higher education and what comes next.",
    icon: GraduationCap,
    color: "bg-[#f0eee8]",
    iconColor: "text-[#7a806a]",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#f5f7f1] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#f07836]/[0.07] blur-[110px]" />

      <div className="pointer-events-none absolute -left-40 bottom-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#16805a]/[0.06] blur-[110px]" />

      <div className="relative mx-auto max-w-[1250px]">

        {/* ===================================== */}
        {/* ABOUT INTRO + STATISTICS */}
        {/* ===================================== */}

        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">

          {/* LEFT CONTENT */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#f07836]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-[#16805a]">
                A little about me
              </span>
            </div>

            <h2 className="max-w-[570px] text-[clamp(2.8rem,5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.07em] text-[#193d2e]">
              Start with the why.
              <br />

              <span className="font-serif italic font-medium text-[#e97836]">
                Build from there.
              </span>
            </h2>

            <div className="mt-8 max-w-[560px] space-y-5 text-[13px] leading-[1.9] text-[#65736a] sm:text-[14px]">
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
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#16805a]">
                Areas I teach
              </p>

              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-[#dce5d9] bg-white/80 px-3.5 py-2 text-[10px] font-semibold text-[#496252] transition-all duration-300 hover:-translate-y-1 hover:border-[#16805a] hover:bg-[#16805a] hover:text-white"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            {/* Journey link */}
            <a
              href="#journey"
              className="group mt-8 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#e97836]"
            >
              See where I&apos;ve taught

              <span className="grid h-8 w-8 place-items-center rounded-full border border-[#f07836]/30 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#f07836] group-hover:text-white">
                <ArrowUpRight size={15} />
              </span>
            </a>
          </div>

          {/* RIGHT STATISTICS */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">

              {/* Experience */}
              <div className="group min-h-[150px] rounded-2xl border border-[#e7e9e1] bg-white p-5 shadow-[0_8px_35px_rgba(30,65,45,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#89958a]">
                    Experience
                  </span>

                  <GraduationCap
                    size={19}
                    className="text-[#16805a]"
                  />
                </div>

                <p className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-none tracking-[-0.07em] text-[#193d2e]">
                  <AnimatedCounter value={18} suffix="+" />
                </p>

                <p className="mt-2 text-[10px] font-medium text-[#89958a]">
                  Years in the classroom
                </p>
              </div>

              {/* Students */}
              <div className="group min-h-[150px] rounded-2xl border border-[#e7e9e1] bg-white p-5 shadow-[0_8px_35px_rgba(30,65,45,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#89958a]">
                    Students
                  </span>

                  <Users size={19} className="text-[#e97836]" />
                </div>

                <p className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-none tracking-[-0.07em] text-[#193d2e]">
                  <AnimatedCounter value={5000} suffix="+" />
                </p>

                <p className="mt-2 text-[10px] font-medium text-[#89958a]">
                  Students taught
                </p>
              </div>

              {/* YouTube lessons */}
              <div className="group col-span-2 overflow-hidden rounded-2xl bg-[#f07836] p-6 text-white shadow-[0_12px_35px_rgba(240,120,54,0.17)] transition-all duration-300 hover:shadow-[0_18px_45px_rgba(240,120,54,0.25)] sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/75">
                      Free learning for everyone
                    </p>

                    <p className="mt-3 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none tracking-[-0.07em]">
                      <AnimatedCounter value={934} suffix="+" />
                    </p>

                    <p className="mt-2 text-[11px] font-medium text-white/80">
                      Free lessons on YouTube
                    </p>
                  </div>

                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 transition-transform duration-500 group-hover:rotate-12">
                    <BookOpen size={22} />
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/25 pt-4">
                  <span className="text-[10px] font-semibold text-white/80">
                    Knowledge should be accessible.
                  </span>

                  <a
                    href="#lessons"
                    className="inline-flex items-center gap-2 text-[10px] font-bold text-white transition-all hover:gap-3"
                  >
                    Explore lessons
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Teaching range */}
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#e7e9e1] bg-white px-5 py-4 shadow-[0_8px_35px_rgba(30,65,45,0.035)]">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#89958a]">
                  Teaching range
                </p>

                <p className="mt-1 text-[15px] font-bold text-[#193d2e]">
                  Class 7 to Engineering
                </p>
              </div>

              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#e9f3e9] text-[#16805a]">
                <Sparkles size={19} />
              </div>
            </div>
          </div>
        </div>

        {/* ===================================== */}
        {/* THREE Keeyur SIR IMAGE CARDS */}
        {/* ===================================== */}

        <div className="mt-10">

          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e97836]">
                The person behind the teaching
              </p>

              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-[#193d2e] sm:text-3xl">
                More than just a teacher.
              </h3>
            </div>

            <p className="max-w-[340px] text-[11px] leading-6 text-[#89958a]">
              An educator, a mentor and a vision to make
              learning meaningful for every student.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {visualCards.map((card) => (
              <div
                key={card.number}
                className="group relative isolate h-[390px] overflow-hidden rounded-2xl bg-[#dfe8df] shadow-[0_10px_35px_rgba(25,61,46,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(25,61,46,0.15)] sm:h-[430px]"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#102d21] via-[#102d21]/25 to-transparent" />

                {/* Number */}
                <span className="absolute right-5 top-5 text-sm font-semibold text-white/80">
                  {card.number}
                </span>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h4 className="text-2xl font-semibold tracking-tight text-white">
                    {card.title}
                  </h4>

                  <p className="mt-2 text-[12px] font-semibold text-white/90">
                    {card.subtitle}
                  </p>

                  <p className="mt-2 max-w-[290px] text-[11px] leading-6 text-white/65">
                    {card.description}
                  </p>

                  <div className="mt-4 h-px w-full bg-white/20 transition-all duration-500 group-hover:bg-[#f07836]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===================================== */}
        {/* THINGS STUDENTS KNOW */}
        {/* ===================================== */}

        <div className="mt-16 grid gap-6 rounded-2xl border border-[#e5e9df] bg-white/80 p-6 sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e97836]">
              Things my students know about me
            </p>

            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.05em] text-[#193d2e] sm:text-3xl">
              It&apos;s not just about finishing the syllabus.
            </h3>
          </div>

          <div className="space-y-5">

            <div className="flex gap-4">
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fff0e5] text-[#e97836]">
                <Lightbulb size={16} />
              </span>

              <p className="text-[12px] leading-7 text-[#000000] sm:text-[13px]">
                When I bring in a real-life example or a small
                experiment, students tell me the concept finally
                clicks.
              </p>
            </div>

            <div className="flex gap-4">
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e9f3e9] text-[#16805a]">
                <Sparkles size={16} />
              </span>

              <p className="text-[12px] leading-7 text-[#000000] sm:text-[13px]">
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
