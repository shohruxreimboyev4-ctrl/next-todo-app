"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { FiHome, FiInfo, FiMail, FiArrowLeft } from "react-icons/fi";

const Header = () => {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#020617]/70 backdrop-blur-xl transition-all duration-300 supports-[backdrop-filter]:bg-[#020617]/50">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
        <nav className="flex items-center gap-1 sm:gap-2">
          {[
            { name: "Home", path: "/", icon: FiHome },
            { name: "About", path: "/about", icon: FiInfo },
            { name: "Contact", path: "/contact", icon: FiMail },
          ].map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`
                  group relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300
                  ${
                    active
                      ? "bg-blue-500/10 text-blue-400 shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] ring-1 ring-blue-500/20"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                <item.icon
                  className={`text-lg ${active ? "text-blue-400" : "text-slate-400 group-hover:text-white transition-colors"}`}
                />
                <span className="relative z-10">{item.name}</span>

                {active && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-blue-400/5 blur-md" />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={() => window.history.back()}
          type="button"
          className="group relative flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white hover:shadow-[0_0_15px_-3px_rgba(255,255,255,0.1)] active:scale-95"
        >
          <FiArrowLeft className="text-lg transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
