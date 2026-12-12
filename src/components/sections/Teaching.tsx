"use client";

import {
  ArrowUpRight,
  School,
  FlaskConical,
  BriefcaseBusiness,
  Cpu,
  GraduationCap,
  Atom,
  Calculator,
  BookOpen,
  Microscope,
  CircuitBoard,
  Binary,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const whatsappNumber = "9867654274";

const createWhatsAppLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const courses = [
  {
    number: "01",
    category: "SCHOOL EDUCATION",
    title: "class 5–10",
    subtitle: "& Foundation",
    description: "Strong fundamentals today. Greater confidence tomorrow.",
    for: "CBSE, ICSE, SSC students and Olympiad aspirants.",
    what: "Science and Maths taught concept-first, with regular tests and parent updates.",
    who: "Shakti School team, with special sessions by Keeyur Sir.",
    details: [
      "Science & Mathematics",
      "Olympiad preparation",
      "Foundation courses",
      "Maths tricks & techniques",
      "Science experiments",
    ],
    icon: School,
    theme: "light",
    message:
      "Hi Sir, my child is in Class __ (board: __). I'd like to know about batches.",
  },
  {
    number: "02",
    category: "SCIENCE STREAM",
    title: "11th–12th",
    subtitle: "Science",
    description: "Understand the concepts. Prepare for the exams that matter.",
    for: "Board students and JEE, NEET and MHT-CET aspirants.",
    what: "Physics with Keeyur Sir, from units and kinematics to electromagnetism and modern physics. Chemistry, Maths and Biology through Shakti faculty.",
    who: "Physics by Keeyur Sir, other subjects by Shakti faculty.",
    details: [
      "Physics",
      "Chemistry",
      "Mathematics",
      "Biology",
      "JEE · NEET · MHT-CET",
    ],
    icon: FlaskConical,
    theme: "dark",
    featured: true,
    message:
      "Hi Sir, I'm in 11th/12th Science and would like to know about Physics / JEE-NEET-CET batches.",
  },
  {
    number: "03",
    category: "COMMERCE STREAM",
    title: "11th–12th",
    subtitle: "Commerce",
    description: "Clear concepts, practical understanding and confidence.",
    for: "Commerce students who want clear concepts, not just guides.",
    what: "Accounts, Economics, Secretarial Practice, IT, Organisation of Commerce and Maths.",
    who: "Shakti Commerce team.",
    details: [
      "Bookkeeping & Accountancy",
      "Economics",
      "Secretarial Practice",
      "Information Technology",
      "Organisation of Commerce",
      "Mathematics",
    ],
    icon: BriefcaseBusiness,
    theme: "light",
    message:
      "Hi Sir, I'm a Commerce student and would like to know about batches.",
  },
  {
    number: "04",
    category: "TECHNICAL EDUCATION",
    title: "Diploma",
    subtitle: "Engineering ",
    description:
      "Semester-wise support for technical subjects and engineering fundamentals.",
    for: "MSBTE and Autonomous Diploma Engineering students.",
    what: "Focused teaching across core engineering subjects, with concept clarity and problem-solving.",
    who: "Shakti Academy's engineering faculty.",
    details: [
      "Mathematics — Algebra & Calculus",
      "Physics — Motion, Energy & Forces",
      "Digital Techniques",
      "Electronic Devices & Circuits",
      "Diodes, Transistors & Amplifiers",
    ],
    icon: Cpu,
    theme: "light",
    message:
      "Hi Sir, I'm a Diploma Engineering student and would like to know about MSBTE batches.",
  },
  {
    number: "05",
    category: "HIGHER EDUCATION",
    title: "Degree",
    subtitle: "Engineering",
    description:
      "A stronger grip on complex subjects, semester after semester.",
    for: "Mumbai University and autonomous college students.",
    what: "Exclusive batches for autonomous colleges such as Bhagubhai, with subject-focused teaching.",
    who: "Shakti Academy's engineering faculty.",
    details: [
      "Engineering Mathematics — Sem 1–4",
      "Differential Equations & Linear Algebra",
      "Basic Electrical Engineering",
      "Digital Communications",
      "Signals & Systems",
    ],
    icon: GraduationCap,
    theme: "light",
    message:
      "Hi Sir, I'm a Degree Engineering student and would like to know about batches.",
  },
];

const subjects = [
  { name: "Physics", icon: Atom },
  { name: "Mathematics", icon: Calculator },
  { name: "Science", icon: Microscope },
  { name: "Electronics", icon: CircuitBoard },
  { name: "Digital Techniques", icon: Binary },
  { name: "Commerce", icon: BookOpen },
];

function CourseCard({ course }: { course: (typeof courses)[number] }) {
  const Icon = course.icon;
  const isFeatured = course.featured;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border px-6 py-4 transition-all duration-500 sm:px-7 sm:py-5 ${
        isFeatured
          ? "border-[#F4D35E]/40 bg-gradient-to-br from-[#263238] via-[#34434A] to-[#263238] text-white shadow-[0_18px_55px_rgba(38,50,56,0.16)] hover:shadow-[0_22px_60px_rgba(38,50,56,0.23)]"
          : "border-[#E3E8E7] bg-white text-[#263238] shadow-[0_8px_30px_rgba(38,50,56,0.035)] hover:-translate-y-1 hover:border-[#E4D9B5] hover:shadow-[0_18px_45px_rgba(38,50,56,0.09)]"
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl ${
          isFeatured ? "bg-[#F4D35E]/15" : "bg-[#F4D35E]/[0.10]"
        }`}
      />

      <div className="relative flex items-center justify-between">
        <span
          className={`text-[10px] font-bold tracking-[0.2em] ${
            isFeatured ? "text-white/45" : "text-[#A0AAAD]"
          }`}
        >
          / {course.number}
        </span>

        <div
          className={`grid h-12 w-12 place-items-center rounded-2xl transition-all duration-300 ${
            isFeatured
              ? "bg-[#F4D35E] text-[#263238]"
              : "bg-[#F4D35E]/20 text-[#A47C17] group-hover:bg-[#F4D35E] group-hover:text-[#263238]"
          }`}
        >
          <Icon size={23} strokeWidth={1.7} />
        </div>
      </div>

      <div className="relative mt-7">
        <p
          className={`text-[10px] font-bold uppercase tracking-[0.19em] ${
            isFeatured ? "text-[#F4D35E]" : "text-[#A47C17]"
          }`}
        >
          {course.category}
        </p>

        <h3 className="mt-3 text-[31px] font-semibold leading-[0.98] sm:text-[37px]">
          {course.title}

          <span
            className={`mt-1 block text-[20px] font-medium ${
              isFeatured ? "text-[#F4D35E]" : "text-[#A47C17]"
            }`}
          >
            {course.subtitle}
          </span>
        </h3>

        <p
          className={`mt-5 text-[13px] leading-[1.8] ${
            isFeatured ? "text-white/65" : "text-[#78858A]"
          }`}
        >
          {course.description}
        </p>
      </div>

      <div
        className={`my-6 h-px ${
          isFeatured ? "bg-white/15" : "bg-[#E8ECEB]"
        }`}
      />

      <div className="relative space-y-4">
        <div>
          <p
            className={`mb-1.5 text-[10px] font-bold uppercase tracking-wide ${
              isFeatured ? "text-[#F4D35E]" : "text-[#A47C17]"
            }`}
          >
            Who is this for?
          </p>

          <p
            className={`text-[12px] leading-[1.8] ${
              isFeatured ? "text-white/75" : "text-[#647278]"
            }`}
          >
            {course.for}
          </p>
        </div>

        <div>
          <p
            className={`mb-1.5 text-[10px] font-bold uppercase tracking-wide ${
              isFeatured ? "text-[#F4D35E]" : "text-[#A47C17]"
            }`}
          >
            What you get
          </p>

          <p
            className={`text-[12px] leading-[1.8] ${
              isFeatured ? "text-white/75" : "text-[#647278]"
            }`}
          >
            {course.what}
          </p>
        </div>

        <div>
          <p
            className={`mb-1.5 text-[10px] font-bold uppercase tracking-wide ${
              isFeatured ? "text-[#F4D35E]" : "text-[#A47C17]"
            }`}
          >
            Teaching team
          </p>

          <p
            className={`text-[12px] leading-[1.8] ${
              isFeatured ? "text-white/75" : "text-[#647278]"
            }`}
          >
            {course.who}
          </p>
        </div>
      </div>

      <div className="relative mt-6">
        <p
          className={`mb-3 text-[10px] font-bold uppercase tracking-[0.15em] ${
            isFeatured ? "text-white/45" : "text-[#929DA1]"
          }`}
        >
          Subjects & focus areas
        </p>

        <div className="flex flex-wrap gap-2">
          {course.details.map((detail) => (
            <span
              key={detail}
              className={`rounded-lg border px-3 py-2 text-[10px] leading-[1.4] ${
                isFeatured
                  ? "border-white/15 bg-white/[0.06] text-white/80"
                  : "border-[#E3E8E7] bg-[#F5F7F6] text-[#526168]"
              }`}
            >
              {detail}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-auto pt-7">
        <Link
          href={createWhatsAppLink(course.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="group/button flex min-h-[48px] w-full items-center justify-between rounded-xl bg-[#F4D35E] px-5 text-[11px] font-bold text-[#263238] transition-all duration-300 hover:bg-[#FFE995]"
        >
          <span>Ask about this course</span>

          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#263238]/10 transition-transform duration-300 group-hover/button:rotate-45">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      </div>
    </article>
  );
}

export default function Teaching() {
  return (
    <section
      id="teaching"
      className="relative isolate overflow-hidden bg-[#F5F7F6] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12"
    >
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#F4D35E]/[0.08] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#263238]/[0.05] blur-[120px]" />

      <div className="mx-auto max-w-[1250px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-2">
              <span className="h-[2px] w-5 bg-[#F4D35E]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-[#A47C17]">
                What I teach
              </p>
            </div>

            <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-[0.94] text-[#263238]">
              Wherever you are,
              <br />
              there&apos;s a
              <br />
              <span className="text-[#A47C17]">place to start.</span>
            </h2>
          </div>

          <div className="border-l-2 border-[#F4D35E] pl-5 lg:mb-2">
            <p className="text-[12px] leading-[2] text-[#78858A] sm:text-[13px]">
              Pick your stage. Some of these I teach myself; some are taught
              by the Shakti team, with me setting the approach and staying
              close to the results.
            </p>

            <div className="mt-5 flex items-center gap-2 text-[10px] font-bold text-[#A47C17]">
              <CheckCircle2 size={15} />
              <span>Learning from class 5 to Engineering</span>
            </div>
          </div>
        </div>

        <div
          className="mt-10 flex flex-wrap gap-2 border-y border-[#E3E8E7] py-5"
          id="picker"
        >
          {subjects.map((subject) => {
            const Icon = subject.icon;

            return (
              <div
                key={subject.name}
                className="flex items-center gap-2 rounded-full border border-[#E3E8E7] bg-white px-4 py-2.5 text-[10px] font-semibold text-[#526168] transition-all duration-300 hover:border-[#E4D9B5] hover:bg-[#FFFDF5]"
              >
                <Icon size={14} className="text-[#A47C17]" />
                {subject.name}
              </div>
            );
          })}
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {courses.map((course, index) => (
            <div
              key={course.number}
              className={index < 3 ? "xl:col-span-2" : "xl:col-span-3"}
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[26px] bg-[#263238] px-7 py-9 text-white sm:px-10 sm:py-12 lg:px-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/[0.08]" />

          <div className="pointer-events-none absolute -right-8 -top-12 h-56 w-56 rounded-full border border-white/[0.08]" />

          <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#F4D35E]/[0.08] blur-[90px]" />

          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#F4D35E]" />

                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F4D35E]">
                  Beyond the syllabus
                </p>
              </div>

              <h3 className="max-w-[460px] text-[clamp(2.2rem,4vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.01em]">
                Some lessons
                <br />
                go <span className="text-[#F4D35E]">beyond</span>
                <br />
                the classroom.
              </h3>

              <p className="mt-6 max-w-[390px] text-[12px] leading-[2] text-white/60 sm:text-[13px]">
                Not every question has an answer in a textbook. Sometimes,
                students need someone to help them figure out what comes next.
              </p>

              <div className="mt-8 inline-flex items-center gap-2 text-[10px] font-semibold text-[#F4D35E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4D35E]" />
                PERSONAL GUIDANCE FROM KEEYUR SIR
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="space-y-0">
                <div className="group flex gap-5 border-b border-white/15 py-5 first:pt-0">
                  <span className="pt-1 text-[11px] font-semibold text-[#F4D35E]">
                    01
                  </span>

                  <div>
                    <h4 className="text-[15px] font-semibold tracking-tight text-white transition-colors group-hover:text-[#F4D35E]">
                      Stream & career guidance
                    </h4>

                    <p className="mt-2 text-[11px] leading-6 text-white/50">
                      Making the right choices after Class 10 and 12.
                    </p>
                  </div>

                  <ArrowUpRight
                    className="ml-auto mt-1 shrink-0 text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F4D35E]"
                    size={18}
                  />
                </div>

                <div className="group flex gap-5 border-b border-white/15 py-5">
                  <span className="pt-1 text-[11px] font-semibold text-[#F4D35E]">
                    02
                  </span>

                  <div>
                    <h4 className="text-[15px] font-semibold tracking-tight text-white transition-colors group-hover:text-[#F4D35E]">
                      Diploma to Degree guidance
                    </h4>

                    <p className="mt-2 text-[11px] leading-6 text-white/50">
                      Understanding the direct second-year admission path.
                    </p>
                  </div>

                  <ArrowUpRight
                    className="ml-auto mt-1 shrink-0 text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F4D35E]"
                    size={18}
                  />
                </div>

                <div className="group flex gap-5 border-b border-white/15 py-5">
                  <span className="pt-1 text-[11px] font-semibold text-[#F4D35E]">
                    03
                  </span>

                  <div>
                    <h4 className="text-[15px] font-semibold tracking-tight text-white transition-colors group-hover:text-[#F4D35E]">
                      Talks & workshops
                    </h4>

                    <p className="mt-2 text-[11px] leading-6 text-white/50">
                      Educational talks and workshops for schools and colleges.
                    </p>
                  </div>

                  <ArrowUpRight
                    className="ml-auto mt-1 shrink-0 text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F4D35E]"
                    size={18}
                  />
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6">
                <p className="max-w-[440px] text-[13px] leading-7 text-white/80">
                  Not sure which one fits? Message me your class and
                  what&apos;s troubling you. I&apos;ll tell you honestly, even
                  if the answer isn&apos;t Shakti.
                </p>

                <Link
                  href={createWhatsAppLink(
                    "Hi Keeyur Sir, I'd like some guidance. My class/current qualification is __ and I'm confused about __.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex items-center gap-4 rounded-full bg-[#F4D35E] py-2 pl-6 pr-2 text-[11px] font-bold text-[#263238] shadow-[0_8px_25px_rgba(38,50,56,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFE995] hover:shadow-[0_12px_30px_rgba(38,50,56,0.22)]"
                >
                  Message Keeyur Sir

                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#263238] text-[#F4D35E] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}