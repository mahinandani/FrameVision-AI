"use client";

import React from "react";

interface HeroProps {
  onStartDesigning?: () => void;
}

export default function Hero({ onStartDesigning }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8"
    >
      {/* Background Gradients & Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[450px] bg-gradient-to-tr from-violet-600/20 via-indigo-600/15 to-purple-800/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-violet-900/15 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-fuchsia-900/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-20" />

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Project Tag / Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-950/60 border border-violet-800/40 backdrop-blur-md mb-8 animate-fade-in shadow-sm shadow-violet-950/50">
          <span className="flex h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
          <span className="text-xs font-semibold tracking-wide uppercase text-violet-300">
            College GenAI Project • Sketch-to-Photoreal Eyewear
          </span>
          <span className="hidden sm:inline text-violet-500 font-mono text-xs">•</span>
          <span className="hidden sm:inline text-[11px] text-slate-400 font-mono">v1.0 Preview</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
          Turn Your Sketch{" "}
          <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-violet-400 to-fuchsia-400 drop-shadow-[0_0_35px_rgba(139,92,246,0.35)]">
            Into Reality.
          </span>
        </h1>

        {/* Supporting Text */}
        <p className="max-w-2xl text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed mb-10 text-balance">
          Transform rough eyewear sketches and hand-drawn concepts into studio-grade,
          photorealistic designs using generative AI. Preserve your exact frame geometry, bridge curves,
          and hinge proportions in breathtaking 4K realism.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center mb-16">
          {/* Primary Button */}
          <a
            href="#studio"
            onClick={onStartDesigning}
            className="w-full sm:w-auto relative group overflow-hidden rounded-full p-px font-semibold text-sm tracking-wide shadow-xl shadow-violet-950/70 hover:shadow-violet-700/30 transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 rounded-full group-hover:scale-105 transition-transform duration-300" />
            <span className="relative flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 text-white font-semibold transition-all">
              <span>Start Designing</span>
              <svg
                className="w-4 h-4 text-violet-100 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </a>

          {/* Secondary Button */}
          <a
            href="#how-it-works"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0a0f26]/80 hover:bg-violet-950/40 text-slate-200 hover:text-white border border-violet-800/40 hover:border-violet-600/60 font-semibold text-sm tracking-wide backdrop-blur-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <svg
              className="w-4 h-4 text-violet-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Explore How It Works</span>
          </a>
        </div>

        {/* Feature Pills / Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl pt-4 border-t border-violet-900/20 text-left">
          <div className="flex items-center gap-2.5 p-2 rounded-lg bg-violet-950/20 border border-violet-900/20">
            <div className="w-7 h-7 rounded-md bg-violet-600/20 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">4K PBR Renders</p>
              <p className="text-[11px] text-slate-400">Raytraced optics</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-lg bg-violet-950/20 border border-violet-900/20">
            <div className="w-7 h-7 rounded-md bg-violet-600/20 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Curvature Match</p>
              <p className="text-[11px] text-slate-400">1:1 sketch fidelity</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-lg bg-violet-950/20 border border-violet-900/20">
            <div className="w-7 h-7 rounded-md bg-violet-600/20 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Luxury Materials</p>
              <p className="text-[11px] text-slate-400">Acetate & Titanium</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-lg bg-violet-950/20 border border-violet-900/20">
            <div className="w-7 h-7 rounded-md bg-violet-600/20 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Full Customization</p>
              <p className="text-[11px] text-slate-400">Tints, bevels, hinges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

