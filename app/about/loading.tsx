import React from "react";

const Loading = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#020617] pt-16">
      <div className="relative flex flex-col items-center gap-6">
        <div className="absolute -inset-10 animate-pulse rounded-full bg-blue-600/10 blur-2xl" />

        <div className="relative h-16 w-16">
          <div className="absolute inset-0 animate-ping rounded-full border border-blue-500/30 opacity-75 duration-1000"></div>
          <div className="absolute inset-0 animate-[spin_3s_linear_infinite] rounded-full border-[3px] border-transparent border-t-blue-500 border-r-indigo-500/50"></div>
          <div className="absolute inset-2 animate-[spin_2s_linear_infinite_reverse] rounded-full border-[3px] border-transparent border-b-cyan-500 border-l-blue-400/50"></div>
        </div>

        <div className="z-10 flex flex-col items-center gap-1">
          <h3 className="animate-pulse text-lg font-medium text-white">
            Loading...
          </h3>
          <p className="text-xs text-slate-500">Fetching your data</p>
        </div>
      </div>
    </div>
  );
};

export default Loading;
