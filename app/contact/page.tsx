import React from "react";
import Link from "next/link";
import {
  FiMail,
  FiMessageSquare,
  FiArrowLeft,
  FiMapPin,
  FiGithub,
  FiGlobe,
} from "react-icons/fi";

const Contact = () => {
  return (
    <main className="relative min-h-screen w-full bg-[#020617] text-slate-200 selection:bg-indigo-500/30 overflow-hidden">
      <div className="fixed inset-0 -z-10 h-full w-full pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0b1121] to-[#0f172a]" />
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute right-[-10%] top-[-5%] h-[600px] w-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 pb-20 pt-32">
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-400 shadow-[0_0_15px_-3px_rgba(99,102,241,0.3)] backdrop-blur-md">
            <FiMessageSquare className="text-sm" />
            <span>24/7 Support</span>
          </div>

          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-slate-400">
            Have a question, feedback, or just want to say hi?{" "}
            <br className="hidden sm:block" />
            We are always open to discuss your ideas and help you grow.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          <a
            href="mailto:example@mail.com"
            className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-blue-900/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-10 flex flex-col items-start gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 shadow-inner transition-colors duration-300 group-hover:bg-blue-500 group-hover:text-white">
                <FiMail className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Email Us</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Drop us a line anytime.
                </p>
                <p className="mt-3 font-mono text-lg font-medium text-blue-200 group-hover:text-blue-100">
                  example@mail.com
                </p>
              </div>
            </div>
          </a>

          <a
            href="https://t.me/username"
            target="_blank"
            className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-cyan-900/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-10 flex flex-col items-start gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 shadow-inner transition-colors duration-300 group-hover:bg-cyan-500 group-hover:text-white">
                <FiMessageSquare className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Telegram</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Direct chat support.
                </p>
                <p className="mt-3 font-mono text-lg font-medium text-cyan-200 group-hover:text-cyan-100">
                  @username
                </p>
              </div>
            </div>
          </a>

          <div className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
            <div className="group flex items-center gap-4 rounded-3xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.05]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500 group-hover:text-white">
                <FiGithub className="text-lg" />
              </div>
              <div>
                <h4 className="font-bold text-white">Open Source</h4>
                <p className="text-xs text-slate-400">Check out the repo</p>
              </div>
            </div>

            <div className="group flex items-center gap-4 rounded-3xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.05]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                <FiGlobe className="text-lg" />
              </div>
              <div>
                <h4 className="font-bold text-white">Website</h4>
                <p className="text-xs text-slate-400">Visit our main site</p>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.03] p-8 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05] sm:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 shadow-inner transition-colors duration-300 group-hover:bg-indigo-500 group-hover:text-white">
                <FiMapPin className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Our Headquarters
                </h3>
                <p className="mt-1 text-slate-400">
                  123 Innovation Street, Tech City, Digital Valley, CA 94043
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/about"
            className="group relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-white/20 hover:shadow-indigo-500/20"
          >
            <FiArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Tasks
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Contact;
