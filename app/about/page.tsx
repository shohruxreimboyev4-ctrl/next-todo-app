import Card from "@/components/card";
import Form from "@/components/form";
import { getTodos } from "@/service";
import React from "react";
import { FiClock, FiList, FiPlus, FiLayers } from "react-icons/fi";

const About = async () => {
  const data = await getTodos();

  return (
    <main className="relative min-h-screen w-full bg-[#020617] text-slate-200 selection:bg-blue-500/30">
      <div className="fixed inset-0 -z-10 h-full w-full pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#020617] via-[#0b1121] to-[#020617]" />
        <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 pb-20 pt-28">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-400 shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)] backdrop-blur-md">
            <FiClock className="text-sm" />
            <span>Real-time Sync • MockAPI</span>
          </div>

          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Task{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Manager
            </span>
          </h1>
          <p className="max-w-xl text-lg text-slate-400">
            Create, track, and complete your daily goals with a premium,
            high-performance interface.
          </p>
        </div>

        <div className="relative mx-auto mb-16 max-w-2xl overflow-hidden rounded-3xl border border-white/5 bg-white/[0.03] p-1 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05]">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/5 to-transparent opacity-50" />
          <div className="p-6 sm:p-8">
            <Form />
          </div>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-white/5 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <FiList className="text-xl" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Your Tasks</h2>
                <p className="text-xs text-slate-500">
                  Manage your active items
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
                <FiLayers className="text-slate-500" />
                {data.length} Total
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {data.length === 0 ? (
              <div className="col-span-full flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.01] py-20 text-center transition-all hover:bg-white/[0.02]">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/5 shadow-inner">
                  <FiPlus className="text-3xl text-slate-600" />
                </div>
                <h3 className="text-lg font-medium text-white">
                  No tasks found
                </h3>
                <p className="mt-1 text-slate-500">
                  Get started by adding a new task above.
                </p>
              </div>
            ) : (
              data.map((item) => (
                <div
                  key={item.id}
                  className="group relative transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="absolute -inset-0.5 -z-10 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-indigo-500/0 opacity-0 blur-lg transition-all duration-500 group-hover:from-blue-500/20 group-hover:via-indigo-500/20 group-hover:to-blue-500/20 group-hover:opacity-100" />

                  <Card {...item} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
