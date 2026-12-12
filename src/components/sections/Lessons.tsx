"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Play,
  BookOpen,
  GraduationCap,
  Sparkles,
  Search,
  Video,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const featuredVideo = {
  id: "4Y8weEFyv8o",
  title: "Meet Prof. Keeyur Khatri",
  description:
    "Get to know your teacher, his teaching philosophy, and how he makes difficult Physics concepts easier to understand.",
};

const stages = [
  "All lessons",
  "School Science",
  "11th–12th & JEE/NEET/CET",
  "Diploma",
  "Degree",
];

const lessons = [
  {
    id: "Ju90XHWgVP8",
    title: "Degree Engineering Lesson 1",
    series: "Degree Engineering",
    category: "Degree",
  },
  {
    id: "N4k5MEars48",
    title: "Degree Engineering Lesson 2",
    series: "Degree Engineering",
    category: "Degree",
  },
  {
    id: "tZVp0rs6ghI",
    title: "Degree Engineering Lesson 3",
    series: "Degree Engineering",
    category: "Degree",
  },
  {
    id: "EwNAOuV2oMc",
    title: "Diploma Engineering Lesson 1",
    series: "Diploma Engineering",
    category: "Diploma",
  },
  {
    id: "LCHR0W-vv-4",
    title: "Diploma Engineering Lesson 2",
    series: "Diploma Engineering",
    category: "Diploma",
  },
  {
    id: "j4h-6Q0Gsdk",
    title: "Diploma Engineering Lesson 3",
    series: "Diploma Engineering",
    category: "Diploma",
  },
  {
    id: "X1beOGmEVBU",
    title: "Internal Resistance and Terminal Voltage",
    series: "Current Electricity Series",
    category: "11th–12th & JEE/NEET/CET",
  },
  {
    id: "dwa16jNZVJk",
    title: "Basic Electrical Direct Method",
    series: "Current Electricity Series",
    category: "11th–12th & JEE/NEET/CET",
  },
  {
    id: "jLZiKswrYwA",
    title: "Basic Electrical Indirect Method",
    series: "Current Electricity Series",
    category: "11th–12th & JEE/NEET/CET",
  },
];

const stageInfo = [
  {
    title: "School Science",
    description: "Classes 7–10 · Foundation",
    icon: GraduationCap,
  },
  {
    title: "11th–12th & Entrance",
    description: "Science · JEE · NEET · MHT-CET",
    icon: Sparkles,
  },
  {
    title: "Diploma Engineering",
    description: "Engineering concepts made simpler",
    icon: BookOpen,
  },
  {
    title: "Degree Engineering",
    description: "University and autonomous syllabus",
    icon: GraduationCap,
  },
];

export default function Lessons() {
  const [activeStage, setActiveStage] = useState("All lessons");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesStage =
        activeStage === "All lessons" || lesson.category === activeStage;

      const matchesSearch =
        lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lesson.series.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStage && matchesSearch;
    });
  }, [activeStage, searchQuery]);

  return (
    <section
      id="lessons"
      className="relative overflow-hidden bg-[#F5F7F6] px-5 pb-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A47C17]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A47C17]">
              <BookOpen size={14} />
              The learning library
            </div>

            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#263238] sm:text-5xl lg:text-6xl">
              A library I keep growing.
              <span className="block text-[#A47C17]">
                Lessons you can come back to.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#78858A] lg:justify-self-end">
            Missed a class? Revising before an exam? Find a concept, revisit it,
            and learn at your own pace. These free lessons are here whenever you
            need them.
          </p>
        </div>

        <div className="mb-20 grid w-full min-w-0 max-w-full grid-cols-1 overflow-hidden rounded-[28px] bg-[#263238] shadow-xl lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative aspect-video min-h-[260px] w-full min-w-0 max-w-full bg-black lg:aspect-auto lg:min-h-[440px]">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${featuredVideo.id}?rel=0`}
              title={featuredVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="flex w-full min-w-0 max-w-full flex-col justify-center overflow-hidden px-5 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-14">
            <div className="mb-6 flex w-fit max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">
              <Play size={13} fill="currentColor" className="shrink-0" />
              Start here
            </div>

            <p className="mb-3 break-words text-sm font-semibold uppercase tracking-[0.16em] text-[#F4D35E]">
              Your teacher, your learning journey
            </p>

            <h3 className="mb-5 max-w-full break-words text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {featuredVideo.title}
            </h3>

            <p className="mb-8 max-w-full break-words text-sm leading-7 text-white/70 sm:text-base">
              {featuredVideo.description}
            </p>

            <Link
              href="https://www.youtube.com/@ProfKeeyurKhatri"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit max-w-full items-center gap-3 rounded-full bg-[#F4D35E] px-5 py-3.5 text-sm font-bold text-[#263238] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFE995] hover:shadow-lg sm:px-6"
            >
              <span className="text-[12px] md:text-sm">
                Explore my YouTube channel
              </span>
              <ArrowUpRight size={17} className="shrink-0" />
            </Link>
          </div>
        </div>

        <div className="mb-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A47C17]">
                Find your level
              </p>
              <h3 className="text-3xl font-semibold text-[#263238] sm:text-4xl">
                Learning, organised for you.
              </h3>
            </div>

            <span className="text-sm text-[#78858A]">
              Choose your learning stage below
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stageInfo.map((stage) => {
              const Icon = stage.icon;

              return (
                <button
                  key={stage.title}
                  onClick={() => {
                    const category =
                      stage.title === "11th–12th & Entrance"
                        ? "11th–12th & JEE/NEET/CET"
                        : stage.title;

                    setActiveStage(category);

                    document
                      .getElementById("lesson-archive")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex min-h-[170px] flex-col items-start rounded-2xl border border-[#DCE2E1] bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#EAC54B] hover:shadow-lg"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F7F6] text-[#A47C17] transition-colors group-hover:bg-[#F4D35E] group-hover:text-[#263238]">
                    <Icon size={21} />
                  </div>

                  <h4 className="mb-2 text-lg font-semibold text-[#263238]">
                    {stage.title}
                  </h4>

                  <p className="text-sm text-[#78858A]">
                    {stage.description}
                  </p>

                  <ChevronRight
                    size={18}
                    className="mt-auto self-end text-[#A47C17] transition-transform group-hover:translate-x-1"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div id="lesson-archive" className="scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A47C17]">
                The video archive
              </p>

              <h3 className="text-3xl font-semibold text-[#263238] sm:text-4xl">
                Find the lesson you need.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#78858A]">
                Browse by class or course. Select a video to watch it on
                YouTube.
              </p>
            </div>

            <Link
              href="https://prof-keeyur-khatri.netlify.app/lessons"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#A47C17] transition-colors hover:text-[#263238]"
            >
              Search 282 lessons in the archive
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mb-7 flex flex-col gap-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {stages.map((stage) => (
                <button
                  key={stage}
                  onClick={() => setActiveStage(stage)}
                  className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                    activeStage === stage
                      ? "border-[#263238] bg-[#263238] text-[#F4D35E]"
                      : "border-[#DCE2E1] bg-white text-[#78858A] hover:border-[#EAC54B] hover:text-[#263238]"
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>

            <div className="relative max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78858A]"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search a lesson or topic..."
                className="w-full rounded-full border border-[#DCE2E1] bg-white py-3.5 pl-11 pr-5 text-sm text-[#263238] outline-none transition-colors placeholder:text-[#A0AAAD] focus:border-[#A47C17]"
              />
            </div>
          </div>

          {filteredLessons.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredLessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`https://www.youtube.com/watch?v=${lesson.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl border border-[#DCE2E1] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#EAC54B] hover:shadow-xl"
                >
                  <div className="relative aspect-video overflow-hidden bg-[#E8ECEB]">
                    <Image
                      src={`https://img.youtube.com/vi/${lesson.id}/hqdefault.jpg`}
                      alt={lesson.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/30">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4D35E] text-[#263238] shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play size={22} fill="currentColor" />
                      </div>
                    </div>

                    <span className="absolute bottom-3 left-3 rounded-full bg-[#263238]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {lesson.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A47C17]">
                      {lesson.series}
                    </p>

                    <h4 className="mb-4 min-h-[48px] text-lg font-semibold leading-snug text-[#263238] transition-colors group-hover:text-[#A47C17]">
                      {lesson.title}
                    </h4>

                    <div className="flex items-center justify-between border-t border-[#EDF0EF] pt-4 text-xs font-semibold text-[#78858A]">
                      <span className="inline-flex items-center gap-2">
                        <Video size={15} />
                        Watch on YouTube
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="text-[#A47C17] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : activeStage === "School Science" && !searchQuery ? (
            <div className="rounded-3xl border border-dashed border-[#DCE2E1] bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F7F6] text-[#A47C17]">
                <GraduationCap size={30} />
              </div>

              <span className="mb-3 inline-flex rounded-full bg-[#F9F1D9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#8D6B13]">
                Coming soon
              </span>

              <h4 className="mb-3 text-2xl font-semibold text-[#263238]">
                School lessons are on their way.
              </h4>

              <p className="mx-auto max-w-lg text-sm leading-7 text-[#78858A]">
                We are building a collection of Science and Maths lessons for
                Classes 7–10. Check back soon for new videos.
              </p>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#DCE2E1] bg-white px-6 py-14 text-center">
              <Search size={30} className="mx-auto mb-4 text-[#A0AAAD]" />

              <h4 className="mb-2 text-xl font-semibold text-[#263238]">
                No lessons found.
              </h4>

              <p className="text-sm text-[#78858A]">
                Try another category or search term.
              </p>

              <button
                onClick={() => {
                  setActiveStage("All lessons");
                  setSearchQuery("");
                }}
                className="mt-5 rounded-full bg-[#263238] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#34434A]"
              >
                Show all lessons
              </button>
            </div>
          )}
        </div>

        <div className="mt-20 flex flex-col justify-between gap-8 rounded-[28px] bg-[#263238] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F4D35E]">
              <Sparkles size={15} />
              Keep learning
            </div>

            <h3 className="mb-3 text-2xl font-semibold text-white sm:text-3xl">
              934+ lessons. One place to begin.
            </h3>

            <p className="max-w-xl text-sm leading-7 text-white/65">
              Explore the complete collection of free lessons on Prof. Keeyur
              Khatri&apos;s YouTube channel.
            </p>
          </div>

          <Link
            href="https://www.youtube.com/@ProfKeeyurKhatri"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#F4D35E] px-6 py-3 text-sm font-semibold text-[#263238] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFE995] hover:shadow-lg"
          >
            <Play size={16} fill="currentColor" />
            See all 934+ lessons
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}