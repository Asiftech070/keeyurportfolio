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
  // DEGREE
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

  // DIPLOMA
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

  // 11TH / 12TH / JEE / NEET / CET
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
      className="relative overflow-hidden bg-[#f8f7f2] px-5 pb-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION INTRO */}
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#08734d]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#08734d]">
              <BookOpen size={14} />
              The learning library
            </div>

            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#193d2e] sm:text-5xl lg:text-6xl">
              A library I keep growing.
              <span className="block text-[#f07836]">
                Lessons you can come back to.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#66736b] lg:justify-self-end">
            Missed a class? Revising before an exam? Find a concept, revisit it,
            and learn at your own pace. These free lessons are here whenever you
            need them.
          </p>
        </div>

        {/* FEATURED VIDEO */}

        <div className="mb-20 grid w-full min-w-0 max-w-full grid-cols-1 overflow-hidden rounded-[28px] bg-[#193d2e] shadow-xl lg:grid-cols-[1.2fr_0.8fr]">
          {/* Featured video */}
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

          {/* Featured video content */}
          <div className="flex w-full min-w-0 max-w-full flex-col justify-center overflow-hidden px-5 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-14">
            {/* Start here badge */}
            <div className="mb-6 flex w-fit max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">
              <Play size={13} fill="currentColor" className="shrink-0" />
              Start here
            </div>

            {/* Eyebrow */}
            <p className="mb-3 break-words text-sm font-semibold uppercase tracking-[0.16em] text-[#f5a16f]">
              Your teacher, your learning journey
            </p>

            {/* Title */}
            <h3 className="mb-5 max-w-full break-words text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {featuredVideo.title}
            </h3>

            {/* Description */}
            <p className="mb-8 max-w-full break-words text-sm leading-7 text-white/70 sm:text-base">
              {featuredVideo.description}
            </p>

            {/* YouTube CTA */}
            <a
              href="https://www.youtube.com/@ProfKeeyurKhatri"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit max-w-full items-center gap-3 rounded-full bg-[#f07836] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e56727] hover:shadow-lg sm:px-6"
            >
              <span className="text-[12px] md:text-md">
                Explore my YouTube channel
              </span>
              <ArrowUpRight size={17} className="shrink-0" />
            </a>
          </div>
        </div>

        {/* LEARNING STAGES */}
        <div className="mb-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f07836]">
                Find your level
              </p>
              <h3 className="text-3xl font-semibold text-[#193d2e] sm:text-4xl">
                Learning, organised for you.
              </h3>
            </div>
            <span className="text-sm text-[#7b877e]">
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
                  className="group flex min-h-[170px] flex-col items-start rounded-2xl border border-[#e6e8df] bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#f07836]/50 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4ee] text-[#08734d] transition-colors group-hover:bg-[#f07836] group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <h4 className="mb-2 text-lg font-semibold text-[#193d2e]">
                    {stage.title}
                  </h4>

                  <p className="text-sm text-[#7b877e]">{stage.description}</p>

                  <ChevronRight
                    size={18}
                    className="mt-auto self-end text-[#f07836] transition-transform group-hover:translate-x-1"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* VIDEO ARCHIVE */}
        <div id="lesson-archive" className="scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f07836]">
                The video archive
              </p>
              <h3 className="text-3xl font-semibold text-[#193d2e] sm:text-4xl">
                Find the lesson you need.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#7b877e]">
                Browse by class or course. Select a video to watch it on
                YouTube.
              </p>
            </div>

            <a
              href="https://prof-keeyur-khatri.netlify.app/lessons"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#08734d] transition-colors hover:text-[#f07836]"
            >
              Search 282 lessons in the archive
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* FILTERS */}
          <div className="mb-7 flex flex-col gap-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {stages.map((stage) => (
                <button
                  key={stage}
                  onClick={() => setActiveStage(stage)}
                  className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                    activeStage === stage
                      ? "border-[#193d2e] bg-[#193d2e] text-white"
                      : "border-[#dfe4db] bg-white text-[#5f6e63] hover:border-[#08734d] hover:text-[#08734d]"
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>

            <div className="relative max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b968d]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search a lesson or topic..."
                className="w-full rounded-full border border-[#dfe4db] bg-white py-3.5 pl-11 pr-5 text-sm text-[#193d2e] outline-none transition-colors placeholder:text-[#a0a9a1] focus:border-[#08734d]"
              />
            </div>
          </div>

          {/* VIDEO CARDS */}
          {filteredLessons.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredLessons.map((lesson, index) => (
                <a
                  key={lesson.id}
                  href={`https://www.youtube.com/watch?v=${lesson.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl border border-[#e7e9e2] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#f07836]/40 hover:shadow-xl"
                >
                  <div className="relative aspect-video overflow-hidden bg-[#e8ece7]">
                    <Image
                      src={`https://img.youtube.com/vi/${lesson.id}/hqdefault.jpg`}
                      alt={lesson.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/30">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f07836] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play size={22} fill="currentColor" />
                      </div>
                    </div>

                    <span className="absolute bottom-3 left-3 rounded-full bg-[#193d2e]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {lesson.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#f07836]">
                      {lesson.series}
                    </p>

                    <h4 className="mb-4 min-h-[48px] text-lg font-semibold leading-snug text-[#193d2e] transition-colors group-hover:text-[#08734d]">
                      {lesson.title}
                    </h4>

                    <div className="flex items-center justify-between border-t border-[#edf0e9] pt-4 text-xs font-semibold text-[#77847a]">
                      <span className="inline-flex items-center gap-2">
                        <Video size={15} />
                        Watch on YouTube
                      </span>
                      <ArrowUpRight
                        size={17}
                        className="text-[#f07836] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : activeStage === "School Science" && !searchQuery ? (
            <div className="rounded-3xl border border-dashed border-[#d9dfd5] bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf4ee] text-[#08734d]">
                <GraduationCap size={30} />
              </div>
              <span className="mb-3 inline-flex rounded-full bg-[#fff0e7] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#e46f32]">
                Coming soon
              </span>
              <h4 className="mb-3 text-2xl font-semibold text-[#193d2e]">
                School lessons are on their way.
              </h4>
              <p className="mx-auto max-w-lg text-sm leading-7 text-[#7b877e]">
                We are building a collection of Science and Maths lessons for
                Classes 7–10. Check back soon for new videos.
              </p>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#d9dfd5] bg-white px-6 py-14 text-center">
              <Search size={30} className="mx-auto mb-4 text-[#a0aaa1]" />
              <h4 className="mb-2 text-xl font-semibold text-[#193d2e]">
                No lessons found.
              </h4>
              <p className="text-sm text-[#7b877e]">
                Try another category or search term.
              </p>
              <button
                onClick={() => {
                  setActiveStage("All lessons");
                  setSearchQuery("");
                }}
                className="mt-5 rounded-full bg-[#193d2e] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#08734d]"
              >
                Show all lessons
              </button>
            </div>
          )}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-20 flex flex-col justify-between gap-8 rounded-[28px] bg-[#fff0e7] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#e46f32]">
              <Sparkles size={15} />
              Keep learning
            </div>
            <h3 className="mb-3 text-2xl font-semibold text-[#193d2e] sm:text-3xl">
              934+ lessons. One place to begin.
            </h3>
            <p className="max-w-xl text-sm leading-7 text-[#718075]">
              Explore the complete collection of free lessons on Prof. Keeyur
              Khatri&apos;s YouTube channel.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@ProfKeeyurKhatri"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#f07836] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e56727] hover:shadow-lg"
          >
            <Play size={16} fill="currentColor" />
            See all 934+ lessons
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
