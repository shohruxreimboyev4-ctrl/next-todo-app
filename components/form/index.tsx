"use client";

import React, { useRef } from "react";
import { FiPlus, FiType, FiAlignLeft } from "react-icons/fi";
import { addTodo } from "@/service";

const Form = () => {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await addTodo(formData);
        formRef.current?.reset();
      }}
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="group relative">
          <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-400">
            <FiType className="text-lg" />
          </div>
          <input
            type="text"
            name="title"
            placeholder="What needs to be done?"
            required
            className="w-full rounded-2xl border border-white/10 bg-black/20 py-4 pl-12 pr-4 text-white placeholder-slate-500 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-black/30 focus:border-blue-500/50 focus:bg-blue-500/5 focus:outline-none focus:ring-4 focus:ring-blue-500/10"
          />
        </div>

        <div className="group relative">
          <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-400">
            <FiAlignLeft className="text-lg" />
          </div>
          <input
            type="text"
            name="note"
            placeholder="Add some details (optional)"
            className="w-full rounded-2xl border border-white/10 bg-black/20 py-4 pl-12 pr-4 text-white placeholder-slate-500 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-black/30 focus:border-indigo-500/50 focus:bg-indigo-500/5 focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
          />
        </div>
      </div>

      <button
        type="submit"
        className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-blue-500/40 active:scale-[0.98]"
      >
        <span className="relative z-10 flex items-center gap-2">
          <FiPlus className="text-xl transition-transform duration-300 group-hover:rotate-90" />
          Add Task
        </span>

        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:animate-[shimmer_1.5s_infinite]" />
      </button>
    </form>
  );
};

export default Form;
