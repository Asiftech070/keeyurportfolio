import Image from "next/image";
import { HeartHandshake } from "lucide-react";

export default function GivingBack() {
  return (
    <section
      id="giving-back"
      className="relative overflow-hidden bg-[#F5F7F6] pb-14 sm:pb-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#DCE2E1] bg-white px-4 py-2">
            <HeartHandshake size={17} className="text-[#A47C17]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#263238]">
              Giving back
            </span>
          </div>

          <h2 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#263238] sm:text-5xl lg:text-6xl">
            Learning shouldn&apos;t depend on what a family{" "}
            <span className="relative inline-block text-[#A47C17]">
              can afford.
              <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#F4D35E]/50" />
            </span>
          </h2>

          <div className="my-9 h-px w-20 bg-[#F4D35E]" />

          <p className="max-w-lg text-base leading-8 text-[#78858A] sm:text-lg">
            I&apos;m involved with the{" "}
            <span className="font-semibold text-[#263238]">
              Anmol Charitable Trust
            </span>
            , extending the same teaching to students and families who
            wouldn&apos;t otherwise have access to it.
          </p>

          <p className="mt-6 max-w-md text-sm leading-7 text-[#78858A]">
            Because every student deserves the opportunity to learn,
            grow and discover what they&apos;re capable of.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4D35E]/25">
              <HeartHandshake size={19} className="text-[#A47C17]" />
            </span>

            <span className="text-sm font-medium text-[#263238]">
              Education with purpose. Learning for everyone.
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#F4D35E]/20 blur-2xl" />

          <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] border-[8px] border-white shadow-[0_25px_70px_rgba(38,50,56,0.12)]">
            <Image
              src="https://prof-keeyur-khatri.netlify.app/assets/giving-back-anmol-trust-restored.jpg"
              alt="A volunteer helping a student during an Anmol Charitable Trust outreach session"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-6 -left-5 -z-0 h-24 w-24 rounded-bl-[28px] border-b-[5px] border-l-[5px] border-[#F4D35E]" />
        </div>
      </div>
    </section>
  );
}