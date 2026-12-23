"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeControls from "../Common/ThemeControls";

const Header = () => {
  const [stickyMenu, setStickyMenu] = useState(false);

  useEffect(() => {
    const handleStickyMenu = () => setStickyMenu(window.scrollY > 100);
    handleStickyMenu();
    window.addEventListener("scroll", handleStickyMenu);
    return () => window.removeEventListener("scroll", handleStickyMenu);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <div
        className={`inline-flex items-center rounded-full border border-white/10 bg-[#141414]/90 px-2 py-2 backdrop-blur-md transition-shadow ${
          stickyMenu ? "shadow-md shadow-black/30" : ""
        }`}
      >
        <Link
          href="/"
          aria-label="Pauline Nahavandi home"
          className="accent-gradient flex h-9 w-9 scale-100 items-center justify-center rounded-full p-px transition-transform hover:scale-110"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0a0a0a] font-serif text-[13px] italic text-white">
            PN
          </span>
        </Link>
        <span className="mx-1 hidden h-5 w-px bg-white/10 md:block" />
        <nav aria-label="Main navigation" className="flex">
          {[
            ["Home", "#home"],
            ["Work", "#work"],
            ["Resume", "#resume"],
          ].map(([title, href], index) => (
            <Link
              key={title}
              href={href}
              className={`rounded-full px-3 py-2 text-xs sm:px-4 sm:text-sm ${
                index === 0
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:bg-white/10 hover:text-white"
              }`}
            >
              {title}
            </Link>
          ))}
        </nav>
        <span className="mx-1 h-5 w-px bg-white/10" />
        <ThemeControls />
        <a
          href="mailto:prnahavandi@gmail.com"
          className="group ml-1 rounded-full text-xs text-white sm:text-sm"
        >
          <span className="block rounded-full bg-[#141414] px-3 py-2 transition group-hover:bg-white group-hover:text-black sm:px-4">
            Say hi ↗
          </span>
        </a>
      </div>
    </header>
  );
};

export default Header;
