"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface NavbarProps {
  onOpenStudio?: () => void;
}

export default function Navbar({ onOpenStudio }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/#hero" },
    { name: "Design Studio", href: "/#studio" },
    { name: "My Designs", href: "/#my-designs" },
    { name: "About", href: "/#about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#040714]/85 backdrop-blur-md border-b border-violet-900/30 shadow-lg shadow-black/40 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/#hero"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg p-1"
            aria-label="FrameVision AI Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-800 p-0.5 shadow-md shadow-violet-950/50 group-hover:shadow-violet-600/40 transition-shadow">
              <div className="w-full h-full bg-[#070b1e] rounded-[10px] flex items-center justify-center">
                {/* Eyewear stylized icon */}
                <svg
                  className="w-6 h-6 text-violet-300 transition-transform duration-300 group-hover:scale-110"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="6" cy="12" r="4" />
                  <circle cx="18" cy="12" r="4" />
                  <path d="M10 12h4" />
                  <path d="M2 11.5L4 7" />
                  <path d="M22 11.5L20 7" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                FrameVision{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 text-sm px-1.5 py-0.5 rounded-md bg-violet-950/40 border border-violet-800/40 font-mono font-medium">
                  AI
                </span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-violet-300/70 font-medium">
                Sketch to Photoreal Eyewear
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0b1026]/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-violet-900/40 shadow-inner shadow-black/40" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 rounded-full hover:bg-violet-600/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/#studio"
              onClick={onOpenStudio}
              className="relative group overflow-hidden rounded-full p-px font-semibold text-xs tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-600 rounded-full group-hover:opacity-90 transition-opacity"></span>
              <span className="relative block px-5 py-2.5 rounded-full bg-[#090e24] group-hover:bg-opacity-0 text-white transition-all duration-300 flex items-center gap-2">
                <span>Start Designing</span>
                <svg
                  className="w-3.5 h-3.5 text-violet-300 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-violet-900/30 focus:outline-none focus:ring-2 focus:ring-violet-400 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070b1e]/95 backdrop-blur-xl border-b border-violet-900/40 px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:text-white hover:bg-violet-900/30 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-violet-900/30">
            <Link
              href="/#studio"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenStudio) onOpenStudio();
              }}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 text-white font-medium text-sm shadow-lg shadow-violet-950/60"
            >
              <span>Start Designing</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

