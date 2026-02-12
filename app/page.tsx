import React from "react";
import {
  FiArrowRight,
  FiCheckCircle,
  FiMail,
  FiZap,
  FiDatabase,
  FiLayout,
} from "react-icons/fi";

const Home = () => {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#020617] text-white selection:bg-blue-500/30">
      <div className="absolute inset-0 -z-10 h-full w-full pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#020617] via-[#0b1121] to-[#020617]" />

        <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="absolute -left-[10%] -top-[10%] h-[500px] w-[500px] animate-pulse rounded-full bg-blue-600/20 blur-[120px] duration-[4000ms]" />
        <div className="absolute -bottom-[10%] -right-[10%] h-[600px] w-[600px] animate-pulse rounded-full bg-indigo-600/15 blur-[120px] duration-[5000ms]" />
        <div className="absolute left-[50%] top-[50%] h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[100px]" />

        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#020617] via-[#020617]/80 to-transparent" />
      </div>

      <div className="container relative mx-auto px-4 py-16 md:py-24 z-10">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-white/5 bg-white/[0.02] p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-white/10 md:p-14">
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-50" />

          <div className="flex flex-col items-center text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300 shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] transition-transform hover:scale-105 cursor-default">
              <FiCheckCircle className="text-blue-400" />
              <span>Next.js 16 • Turbopack • TypeScript</span>
            </div>

            <h1 className="max-w-4xl text-5xl font-extrabold tracking-tighter text-white sm:text-6xl md:text-7xl lg:leading-[1.1]">
              Build a{" "}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                Premium Todo
              </span>{" "}
              Experience
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
              MockAPI va Next.js yordamida yaratilgan zamonaviy CRUD tizimi.
              Vazifalaringizni chiroyli animatsiyalar va tezkor interfeys orqali
              boshqaring.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="/about"
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-[0_0_20px_-5px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-1 hover:bg-blue-500 hover:shadow-[0_0_30px_-5px_rgba(37,99,235,0.6)] active:translate-y-0"
              >
                Appga kirish
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-1 hover:bg-white/10 hover:border-white/20 active:translate-y-0"
              >
                <FiMail className="text-slate-400 transition-colors group-hover:text-white" />
                <span>Aloqa</span>
              </a>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-blue-500/5 hover:shadow-lg hover:shadow-blue-500/10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                <FiZap className="text-xl" />
              </div>
              <h3 className="text-lg font-bold text-white">Juda Tez</h3>
              <p className="mt-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                Turbopack va Next.js 16 yordamida sahifalar bir zumda yuklanadi.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:shadow-lg hover:shadow-indigo-500/10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                <FiDatabase className="text-xl" />
              </div>
              <h3 className="text-lg font-bold text-white">Real-time API</h3>
              <p className="mt-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                Ma'lumotlarni qo'shish, o'chirish va tahrirlash real vaqt
                rejimida ishlaydi.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/30 hover:bg-cyan-500/5 hover:shadow-lg hover:shadow-cyan-500/10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300">
                <FiLayout className="text-xl" />
              </div>
              <h3 className="text-lg font-bold text-white">Premium UI</h3>
              <p className="mt-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                Glassmorphism uslubi va silliq animatsiyalar bilan mukammal
                dizayn.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
