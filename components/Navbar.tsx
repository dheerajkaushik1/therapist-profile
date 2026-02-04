"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <nav className="w-full px-6 lg:px-12 py-3 font-mono z-50 sticky top-0 bg-(--bg-main)">
      <div className="w-full lg:max-w-7xl flex items-center justify-between z-50">
        <button
          className="lg:hidden text-3xl text-(--text-main) z-50"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className="text-[16px] lg:text-3xl font-bold lg:font-semibold text-[#223614] cursor-pointer font-mono leading-[1.2em] lg:mx-0">
          <a href="#" className="tracking-tight">Dr.Maya Reynolds</a>
        </div>

        <div className="hidden lg:flex gap-10 text-xl text-[#223614]">
          <a href="#" className="hover:opacity-70 transition cursor-pointer">Blog</a>
          <a href="#" className="hover:opacity-70 transition cursor-pointer">Contact</a>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 bg-[#FCF5EF] flex flex-col justify-center items-center gap-6 text-[#223614] text-[32px] font-mono z-40 lg:hidden">
          <a href="#" className="hover:opacity-70 transition">Blog</a>
          <a href="#" className="hover:opacity-70 transition">Contact</a>
        </div>
      )}
    </nav>
  );
}
