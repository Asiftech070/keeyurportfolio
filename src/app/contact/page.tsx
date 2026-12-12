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
import Link from "next/link";
import type { FormEvent } from "react";

const whatsapp = "919326596764";
const phone = "+919867654274";
const email = "info@keeyurkhatri.com";

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.09.55 4.13 1.59 5.93L.12 24l6.36-1.67a11.88 11.88 0 0 0 5.62 1.43h.01c6.55 0 11.87-5.33 11.87-11.88 0-3.17-1.23-6.15-3.46-8.4ZM12.1 21.75a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.85 9.85 0 0 1-1.51-5.23c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.67-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  );
}

function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContactPage() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const emailAddress = form.get("email");
    const number = form.get("number");
    const education = form.get("education");
    const course = form.get("course");
    const subject = form.get("subject");
    const enquiry = form.get("enquiry");
    const message = form.get("message");

    const whatsappMessage = `
Hello Sir, I would like to make an enquiry.

Name: ${name}
Email: ${emailAddress}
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
      "noopener,noreferrer",
    );
  };

  const inputClass =
    "w-full rounded-xl border border-[#263238]/10 bg-[#F5F7F6] px-4 py-3.5 text-sm text-[#263238] outline-none transition-all placeholder:text-[#78858A] focus:border-[#F4D35E] focus:bg-white focus:ring-2 focus:ring-[#F4D35E]/20";

  const selectClass =
    "w-full rounded-xl border border-[#263238]/10 bg-[#F5F7F6] px-4 py-3.5 text-sm text-[#263238] outline-none transition-all focus:border-[#F4D35E] focus:ring-2 focus:ring-[#F4D35E]/20";

  const labelClass = "mb-2 block text-sm font-semibold text-[#263238]/80";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F5F7F6] text-[#263238]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#F4D35E]/[0.10] blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#263238]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        {/* Heading */}
        <div className="mt-14 max-w-3xl sm:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F4D35E]/30 bg-[#F4D35E]/10 px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A47C17]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A47C17]">
              Get in touch
            </p>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-[#263238] sm:text-6xl lg:text-7xl">
            Let's talk about
            <br />
            your <span className="text-[#A47C17]">future.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#78858A] sm:text-lg">
            Whether you're a student looking for academic guidance, a parent
            exploring learning opportunities, or someone interested in
            collaborating, I'd love to hear from you.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_0.85fr] lg:gap-10">
          {/* Contact form */}
          <div className="rounded-3xl border border-[#263238]/[0.08] bg-white p-6 shadow-[0_12px_60px_rgba(38,50,56,0.045)] sm:p-9 lg:p-10">
            <div className="mb-9">
              <div className="mb-5 flex items-center gap-3 justify-start rounded-xl text-[#A47C17]">
                <Send size={28} className="bg-[#F4D35E]/20 p-1 rounded-2xl" />
                <h2 className="text-2xl font-semibold tracking-tight text-[#263238] sm:text-3xl">
                  Send an enquiry
                </h2>
              </div>

              <p className="mt-3 text-sm leading-6 text-[#78858A]">
                Tell me a little about yourself and how I can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal information */}
              <div>
                <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-[#263238]">
                  <User size={17} className="text-[#A47C17]" />
                  Personal information
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Full name <span className="text-[#A47C17]">*</span>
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
                      Email address <span className="text-[#A47C17]">*</span>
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
                      Phone number <span className="text-[#A47C17]">*</span>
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

              <div className="h-px bg-[#263238]/[0.09]" />

              {/* Academic information */}
              <div>
                <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-[#263238]">
                  <GraduationCap size={19} className="text-[#A47C17]" />
                  Academic information
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Currently studying in{" "}
                      <span className="text-[#A47C17]">*</span>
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
                    <label className={labelClass}>Class / Course</label>

                    <input
                      type="text"
                      name="course"
                      placeholder="e.g. Class 12, B.Com, B.Sc."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Subject of interest</label>

                    <input
                      type="text"
                      name="subject"
                      placeholder="e.g. Mathematics, Science"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Enquiry type <span className="text-[#A47C17]">*</span>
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
                      <option value="Career Guidance">Career Guidance</option>
                      <option value="Exam Preparation">Exam Preparation</option>
                      <option value="Parent Enquiry">Parent Enquiry</option>
                      <option value="Collaboration">Collaboration</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="h-px bg-[#263238]/[0.09]" />

              {/* Message */}
              <div>
                <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-[#263238]">
                  <BookOpen size={17} className="text-[#A47C17]" />
                  Your message
                </h3>

                <label className={labelClass}>
                  How can I help you? <span className="text-[#A47C17]">*</span>
                </label>

                <textarea
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  placeholder="Tell me a little about what you're looking for, your questions or how I can help..."
                  className="w-full resize-y rounded-xl border border-[#263238]/10 bg-[#F5F7F6] px-4 py-4 text-sm leading-7 text-[#263238] outline-none transition-all placeholder:text-[#78858A] focus:border-[#F4D35E] focus:bg-white focus:ring-2 focus:ring-[#F4D35E]/20"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#F4D35E] px-6 py-4 text-sm font-bold text-[#263238] shadow-lg shadow-[#F4D35E]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAC54B] hover:shadow-xl hover:shadow-[#F4D35E]/20"
              >
                Submit enquiry
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs leading-6 text-[#78858A]">
                You'll be redirected to WhatsApp to send your enquiry.
              </p>
            </form>
          </div>

          {/* Right side contact information */}
          <div className="flex flex-col gap-6">
            {/* Contact panel */}
            <div className="relative overflow-hidden rounded-3xl bg-[#263238] p-7 text-white sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F4D35E]/15 blur-3xl" />

              <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#34434A]/70 blur-3xl" />

              <div className="relative">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4D35E]/15 text-[#F4D35E]">
                  <MessageCircle size={21} />
                </div>

                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F4D35E]">
                  Other ways to connect
                </p>

                <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Prefer a different
                  <span className="text-[#F4D35E]"> way?</span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  You don't always need a form. Feel free to reach out directly
                  through any of these channels.
                </p>

                <div className="mt-9 space-y-3">
                  {/* WhatsApp */}
                  <Link
                    href={`https://wa.me/${whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#25D366]/50 hover:bg-[#25D366]/[0.08]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366] transition-colors duration-300 group-hover:bg-[#25D366]/20">
                      <WhatsAppIcon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">WhatsApp</p>
                      <p className="mt-1 text-xs text-white/45">
                        Message me directly
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#25D366]"
                    />
                  </Link>

                  {/* Phone */}
                  <Link
                    href={`tel:${phone}`}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#34B7F1]/50 hover:bg-[#34B7F1]/[0.08]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#34B7F1]/15 text-[#34B7F1] transition-colors duration-300 group-hover:bg-[#34B7F1]/20">
                      <Phone size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Call me</p>
                      <p className="mt-1 text-xs text-white/45">
                        +91 9867654274
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#34B7F1]"
                    />
                  </Link>

                  {/* Email */}
                  <Link
                    href={`mailto:${email}`}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#EA4335]/50 hover:bg-[#EA4335]/[0.08]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EA4335]/15 text-[#EA4335] transition-colors duration-300 group-hover:bg-[#EA4335]/20">
                      <Mail size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Email</p>
                      <p className="mt-1 break-all text-xs text-white/45">
                        {email}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EA4335]"
                    />
                  </Link>

                  {/* Location */}
                  <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#F4D35E]/50 hover:bg-[#F4D35E]/[0.08]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4D35E]/15 text-[#F4D35E] transition-colors duration-300 group-hover:bg-[#F4D35E]/20">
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
                  <Link
                    href="https://www.instagram.com/keeyur.k88"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#E4405F]/50 hover:bg-[#E4405F]/[0.08]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E4405F]/15 text-[#E4405F] transition-colors duration-300 group-hover:bg-[#E4405F]/20">
                      <InstagramIcon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Instagram</p>
                      <p className="mt-1 text-xs text-white/45">@keeyur.k88</p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E4405F]"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom message card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#F4D35E]/30 bg-[#F4D35E]/[0.10] p-7 sm:p-8">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#F4D35E]/15 blur-2xl" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#A47C17]" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A47C17]">
                    A little reminder
                  </p>
                </div>

                <h3 className="text-2xl font-semibold leading-tight tracking-tight text-[#263238]">
                  Every conversation
                  <br />
                  matters.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#78858A]">
                  Whether it's a small question or a big decision, don't
                  hesitate to reach out. Let's figure it out together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
