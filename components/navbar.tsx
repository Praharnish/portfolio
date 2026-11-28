"use client";

import {navigation} from "@/data/navigation";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="sticky top-0 z-50 mb-12 flex min-h-20 items-center justify-between gap-6 border-b border-[#deded7] bg-[#f5f4ef]/95 py-4 backdrop-blur-sm">
      <span
        className="shrink-0 text-sm font-semibold tracking-[0.08em] text-[#20231f] sm:text-base"
      >
        HARNISH PRAJAPATI
      </span>

      <nav
        aria-label="Main navigation"
        className="hidden items-center gap-5 text-xs text-[#656962] sm:flex sm:max-w-[65%] sm:gap-7 sm:text-sm"
      >
        {navigation.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="whitespace-nowrap transition hover:text-[#ad4f37] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ad4f37]"
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}