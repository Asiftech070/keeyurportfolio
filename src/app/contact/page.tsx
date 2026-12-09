
"use client";

import {
  ArrowUpRight,
  Phone,
  MapPin,
  MessageCircle,
  GraduationCap,
  User,
  Send,
  BookOpen,
  Mail,
} from "lucide-react";
import type { FormEvent } from "react";

const whatsapp = "919326596764";
const phone = "+919867654274";

export default function ContactPage() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const email = form.get("email");
    const number = form.get("number");
    const education = form.get("education");
    const course = form.get("course");
    const subject = form.get("subject");
    const enquiry = form.get("enquiry");
    const message = form.get("message");

    const whatsappMessage = `
Hello Sir, I would like to make an enquiry.

Name: ${name}
Email: ${email}
Phone: ${number}

Education Level: ${education}
Class / Course: ${course || "Not specified"}
Subject: ${subject || "Not specified"}
Enquiry Type: ${enquiry}

Message:
${message}
    `;

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const inputClass =
    "w-full rounded-xl border border-[#193d2e]/10 bg-[#faf9f6] px-4 py-3.5 text-sm text-[#193d2e] outline-none transition-all placeholder:text-[#193d2e]/35 focus:border-[#f07836] focus:bg-white focus:ring-2 focus:ring-[#f07836]/10";

  const selectClass =
    "w-full rounded-xl border border-[#193d2e]/10 bg-[#faf9f6] px-4 py-3.5 text-sm text-[#193d2e] outline-none transition-all focus:border-[#f07836] focus:ring-2 focus:ring-[#f07836]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#193d2e]/80";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf9f6] text-[#193d2e]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#f07836]/[0.07] blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#193d2e]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

        {/* Heading */}
        <div className="mb-14 max-w-3xl sm:mb-16">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f07836]/20 bg-[#f07836]/[0.07] px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f07836]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c65b25]">
              Get in touch
            </p>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-[#193d2e] sm:text-6xl lg:text-7xl">
            Let's talk about
            <br />
            your <span className="text-[#f07836]">future.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#193d2e]/60 sm:text-lg">
            Whether you're a student looking for academic guidance, a parent
            exploring learning opportunities, or someone interested in
            collaborating, I'd love to hear from you.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_0.85fr] lg:gap-10">

          {/* Contact form */}
          <div className="rounded-3xl border border-[#193d2e]/[0.09] bg-white p-6 shadow-[0_12px_60px_rgba(25,61,46,0.045)] sm:p-9 lg:p-10">

            {/* Form heading */}
            <div className="mb-9">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f07836]/10 text-[#f07836]">
                <Send size={22} />
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-[#193d2e] sm:text-3xl">
                Send an enquiry
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#193d2e]/50">
                Tell me a little about yourself and how I can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Personal information */}
              <div>

                <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-[#193d2e]">
                  <User size={17} className="text-[#f07836]" />
                  Personal information
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Full name <span className="text-[#f07836]">*</span>
                    </label>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      required
                      autoComplete="name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Email address <span className="text-[#f07836]">*</span>
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      autoComplete="email"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Phone number <span className="text-[#f07836]">*</span>
                    </label>

                    <input
                      type="tel"
                      name="number"
                      placeholder="+91 98765 43210"
                      required
                      autoComplete="tel"
                      pattern="[+]?[0-9\s()-]{10,16}"
                      title="Please enter a valid phone number."
                      className={inputClass}
                    />
                  </div>

                </div>
              </div>

              <div className="h-px bg-[#193d2e]/[0.09]" />

              {/* Academic information */}
              <div>

                <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-[#193d2e]">
                  <GraduationCap size={19} className="text-[#f07836]" />
                  Academic information
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Currently studying in <span className="text-[#f07836]">*</span>
                    </label>

                    <select
                      name="education"
                      required
                      defaultValue=""
                      className={selectClass}
                    >
                      <option value="" disabled>
                        Select education level
                      </option>
                      <option value="School">School</option>
                      <option value="Junior College">Junior College</option>
                      <option value="Undergraduate / Degree College">
                        Undergraduate / Degree College
                      </option>
                      <option value="Postgraduate">Postgraduate</option>
                      <option value="Competitive Exam Aspirant">
                        Competitive Exam Aspirant
                      </option>
                      <option value="Working Professional">
                        Working Professional
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Class / Course
                    </label>

                    <input
                      type="text"
                      name="course"
                      placeholder="e.g. Class 12, B.Com, B.Sc."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Subject of interest
                    </label>

                    <input
                      type="text"
                      name="subject"
                      placeholder="e.g. Mathematics, Science"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Enquiry type <span className="text-[#f07836]">*</span>
                    </label>

                    <select
                      name="enquiry"
                      required
                      defaultValue=""
                      className={selectClass}
                    >
                      <option value="" disabled>
                        Select enquiry type
                      </option>
                      <option value="Academic Guidance">
                        Academic Guidance
                      </option>
                      <option value="Classes / Tuition">
                        Classes / Tuition
                      </option>
                      <option value="Career Guidance">
                        Career Guidance
                      </option>
                      <option value="Exam Preparation">
                        Exam Preparation
                      </option>
                      <option value="Parent Enquiry">
                        Parent Enquiry
                      </option>
                      <option value="Collaboration">
                        Collaboration
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                </div>
              </div>

              <div className="h-px bg-[#193d2e]/[0.09]" />

              {/* Message */}
              <div>

                <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-[#193d2e]">
                  <BookOpen size={17} className="text-[#f07836]" />
                  Your message
                </h3>

                <label className={labelClass}>
                  How can I help you? <span className="text-[#f07836]">*</span>
                </label>

                <textarea
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  placeholder="Tell me a little about what you're looking for, your questions or how I can help..."
                  className="w-full resize-y rounded-xl border border-[#193d2e]/10 bg-[#faf9f6] px-4 py-4 text-sm leading-7 text-[#193d2e] outline-none transition-all placeholder:text-[#193d2e]/35 focus:border-[#f07836] focus:bg-white focus:ring-2 focus:ring-[#f07836]/10"
                />

              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#f07836] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#f07836]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e96827] hover:shadow-xl hover:shadow-[#f07836]/20"
              >
                Submit enquiry

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs leading-6 text-[#193d2e]/40">
                You'll be redirected to WhatsApp to send your enquiry.
              </p>

            </form>
          </div>

          {/* Right side contact information */}
          <div className="flex flex-col gap-6">

            {/* Contact panel */}
            <div className="relative overflow-hidden rounded-3xl bg-[#193d2e] p-7 text-white sm:p-8">

              {/* Decorations */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#f07836]/15 blur-3xl" />

              <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#08734d]/40 blur-3xl" />

              <div className="relative">

                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#f07836]/15 text-[#f49a67]">
                  <MessageCircle size={21} />
                </div>

                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#f49a67]">
                  Other ways to connect
                </p>

                <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Prefer a different
                  <span className="text-[#f07836]"> way?</span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  You don't always need a form. Feel free to reach out directly
                  through any of these channels.
                </p>

                <div className="mt-9 space-y-3">

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#f07836]/50 hover:bg-white/[0.1]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f07836]/15 text-[#f49a67]">
                      <MessageCircle size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">WhatsApp</p>
                      <p className="mt-1 text-xs text-white/45">
                        Message me directly
                      </p>
                    </div>

                    <ArrowUpRight size={18} className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f49a67]" />
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${phone}`}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#f07836]/50 hover:bg-white/[0.1]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f07836]/15 text-[#f49a67]">
                      <Phone size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Call me</p>
                      <p className="mt-1 text-xs text-white/45">
                        +91 9867654274
                      </p>
                    </div>

                    <ArrowUpRight size={18} className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f49a67]" />
                  </a>

                  {/* Email placeholder */}
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f07836]/15 text-[#f49a67]">
                      <Mail size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Email</p>
                      <p className="mt-1 text-xs text-white/45">
                        Email address coming soon
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f07836]/15 text-[#f49a67]">
                      <MapPin size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Visit us</p>
                      <p className="mt-1 text-xs leading-5 text-white/45">
                        Shakti Academy, Bhayandar West
                      </p>
                    </div>
                  </div>

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/keeyur.k88"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#f07836]/50 hover:bg-white/[0.1]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f07836]/15 text-[#f49a67]">

                      <svg
                        viewBox="0 0 24 24"
                        width="21"
                        height="21"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.5"
                          cy="6.5"
                          r="0.8"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>

                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Instagram</p>
                      <p className="mt-1 text-xs text-white/45">
                        @keeyur.k88
                      </p>
                    </div>

                    <ArrowUpRight size={18} className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f49a67]" />
                  </a>

                </div>

              </div>
            </div>

            {/* Bottom message card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#f07836]/20 bg-[#f07836]/[0.07] p-7 sm:p-8">

              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#f07836]/10 blur-2xl" />

              <div className="relative">

                <div className="mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#f07836]" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c65b25]">
                    A little reminder
                  </p>
                </div>

                <h3 className="text-2xl font-semibold leading-tight tracking-tight text-[#193d2e]">
                  Every conversation
                  <br />
                  matters.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#193d2e]/60">
                  Whether it's a small question or a big decision, don't
                  hesitate to reach out. Let's figure it out together.
                </p>

              </div>
            </div>

          </div>
        </div>

        {/* Bottom footer note */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#193d2e]/10 pt-8 sm:flex-row">

          <p className="text-xs text-[#193d2e]/45">
            Shakti Academy · Learning, growing and moving forward.
          </p>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#193d2e]/60 transition-colors hover:text-[#f07836]"
          >
            Back to top
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

        </div>

      </div>
    </main>
  );
}
