
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f7f2] px-6 py-20 text-[#193d2e]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F4C95D]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#08734d]/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">

        {/* Brand */}
        <Link
          href="/"
          className="mb-16 inline-flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#193d2e] text-white">
            <BookOpen size={20} />
          </div>
          <span className="text-sm font-bold tracking-wide">
            PROF. KEEYUR KHATRI
          </span>
        </Link>

        {/* 404 */}
        <div className="relative">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#F4C95D]">
            Lost your way?
          </p>

          <h1 className="text-[clamp(110px,25vw,230px)] font-black leading-[0.85] tracking-[-0.09em] text-[#193d2e]">
            404<span className="text-[#F4C95D]">.</span>
          </h1>

          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-[#F4C95D]" />
        </div>

        {/* Message */}
        <h2 className="mt-9 text-3xl font-semibold tracking-tight sm:text-5xl">
          This page missed the lesson.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-[#193d2e]/65 sm:text-lg">
          Looks like the page you&apos;re searching for doesn&apos;t exist,
          has moved, or the link might be incorrect.
          Don&apos;t worry. Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full bg-[#193d2e] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#08734d] hover:shadow-xl"
          >
            <ArrowLeft size={17} />
            Back to homepage
          </Link>

          <Link
            href="/#lessons"
            className="group inline-flex items-center gap-2 rounded-full border border-[#193d2e]/20 px-8 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-[#F4C95D] hover:text-[#F4C95D]"
          >
            Explore free lessons
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-20 border-t border-[#193d2e]/10 pt-6">
          <p className="text-xs tracking-wide text-[#193d2e]/45">
            KEEP LEARNING. KEEP GROWING.
          </p>
          <p className="mt-2 text-xs text-[#193d2e]/45">
            © Prof. Keeyur Khatri · Educator · Mentor · Founder, Shakti Academy
          </p>
        </div>

      </div>
    </main>
  );
}
