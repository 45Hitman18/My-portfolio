"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", target: "about" },
  { label: "Skills", target: "skills" },
  { label: "Projects", target: "projects" },
  { label: "Certifications", target: "certifications" },
  { label: "Contact", target: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (target: string) => {
    const element = document.getElementById(target);

    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[rgba(0,245,196,0.1)] bg-[rgba(10,10,15,0.8)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          className="flex items-center gap-3 text-left"
        >
          <span className="font-mono text-xl font-bold tracking-tight text-accent-cyan">
            PT
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-sm text-white/80">Parikshit Thakar</span>
            <span className="mt-1 flex items-center gap-2 text-[11px] text-[#4ade80]">
              <span className="h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_12px_rgba(74,222,128,0.8)] motion-safe:animate-pulse" />
              Available
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => scrollToSection(link.target)}
              className="group relative font-mono text-[13px] tracking-[0.18em] text-text-dim transition hover:text-accent-cyan"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 h-px w-full origin-center scale-x-0 bg-accent-cyan opacity-0 shadow-[0_0_12px_rgba(0,245,196,0.7)] transition-all duration-300 group-hover:scale-x-100 group-hover:opacity-100" />
              <span className="absolute -bottom-2 left-1/2 h-px w-3/4 -translate-x-1/2 scale-x-0 bg-accent-cyan/40 opacity-0 transition-all duration-300 group-hover:animate-[underline-glow_1.2s_ease-in-out_infinite] group-hover:opacity-100" />
            </button>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-accent-cyan/30 hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-b border-transparent bg-[rgba(10,10,15,0.92)] backdrop-blur-md transition-all duration-300 lg:hidden ${
          mobileOpen ? "max-h-96 border-[rgba(0,245,196,0.1)] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 pb-5 sm:px-10 lg:px-16">
          {links.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => scrollToSection(link.target)}
              className="rounded-2xl px-4 py-3 text-left font-mono text-[13px] tracking-[0.18em] text-text-dim transition hover:bg-white/5 hover:text-accent-cyan"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}