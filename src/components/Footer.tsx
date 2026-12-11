"use client";

import React from "react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#030612] border-t border-violet-900/30 text-slate-400 text-sm overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-violet-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 p-0.5 flex items-center justify-center shadow-md shadow-violet-950/60">
                <div className="w-full h-full bg-[#070b1e] rounded-[10px] flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-violet-300"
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
                  </svg>
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                FrameVision <span className="text-violet-400 font-mono text-sm">AI</span>
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              The generative AI engine for optical artisans and eyewear creators.
              Transforming hand-drawn concept sketches into photorealistic 4K renders with true material physics.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/40 text-[11px] text-violet-300 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Academic Capstone 2026 • GenAI Project
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white font-mono mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#hero" className="hover:text-violet-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#studio" className="hover:text-violet-300 transition-colors">
                  Design Studio
                </a>
              </li>
              <li>
                <a href="#my-designs" className="hover:text-violet-300 transition-colors">
                  My Designs
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-violet-300 transition-colors">
                  About Project
                </a>
              </li>
            </ul>
          </div>

          {/* Core Workflow */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white font-mono mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#how-it-works" className="hover:text-violet-300 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-violet-300 transition-colors">
                  AI-Powered Rendering
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-violet-300 transition-colors">
                  Material Customization
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-violet-300 transition-colors">
                  Design History Vault
                </a>
              </li>
            </ul>
          </div>

          {/* Project Details */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white font-mono mb-4">
              Engineering
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="text-slate-400">Next.js 16 (App Router)</li>
              <li className="text-slate-400">React 19 & TypeScript</li>
              <li className="text-slate-400">Tailwind CSS v4</li>
              <li className="text-slate-400">Diffusion Vectors (Phase 2)</li>
            </ul>
          </div>
        </div>

        {/* Bottom divider and sub-footer */}
        <div className="pt-8 border-t border-violet-900/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 FrameVision AI • College GenAI Project. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-violet-400 hover:text-violet-200 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

