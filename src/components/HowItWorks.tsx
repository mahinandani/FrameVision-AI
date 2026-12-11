"use client";

import React, { useState } from "react";

export default function HowItWorks() {
  const [selectedMaterial, setSelectedMaterial] = useState<number>(0);

  const materials = [
    { name: "Havana Tortoise", color: "from-amber-700 via-amber-900 to-yellow-800" },
    { name: "Obsidian Titanium", color: "from-slate-800 via-zinc-900 to-black" },
    { name: "Crystal Emerald", color: "from-emerald-700 via-teal-900 to-green-950" },
    { name: "Rose Gold Alloy", color: "from-rose-400 via-pink-600 to-amber-700" },
  ];

  return (
    <section id="how-it-works" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/30 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          Seamless Workflow
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5">
          How FrameVision AI Works
        </h2>
        <p className="text-slate-300 text-base sm:text-lg">
          Three simple steps to transform raw hand-drawn creative intuition into photorealistic,
          production-ready optical eyewear imagery.
        </p>
      </div>

      {/* Three Step Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Step 1 */}
        <div className="relative group rounded-2xl p-6 sm:p-7 bg-[#080d24] border border-violet-900/30 hover:border-violet-600/50 transition-all duration-300 shadow-xl flex flex-col justify-between">
          <div>
            {/* Step Number & Icon */}
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-violet-950/70 border border-violet-800/50 flex items-center justify-center text-violet-300 font-mono font-bold text-lg shadow-inner">
                01
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-violet-400/80 px-2.5 py-1 rounded-md bg-violet-950/40 border border-violet-900/40">
                Input Phase
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
              Upload Your Sketch
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Drop in paper scans, napkin doodles, or digital tablet sketches. FrameVision AI’s neural edge detector
              extracts frame curves, bridge thickness, and hinge positions with sub-millimeter precision.
            </p>
          </div>

          {/* Interactive UI Mockup for Step 1 */}
          <div className="rounded-xl bg-[#050816] border border-violet-950 p-4 font-mono text-xs">
            <div className="border-2 border-dashed border-violet-800/40 rounded-lg p-4 flex flex-col items-center justify-center text-center bg-violet-950/15 group-hover:border-violet-600/50 transition-colors">
              <svg className="w-8 h-8 text-violet-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <p className="text-slate-200 font-medium text-xs">eyewear_concept_v1.png</p>
              <span className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Geometry Vectorized: 100%
              </span>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="relative group rounded-2xl p-6 sm:p-7 bg-[#080d24] border border-violet-900/30 hover:border-violet-600/50 transition-all duration-300 shadow-xl flex flex-col justify-between">
          <div>
            {/* Step Number & Icon */}
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-violet-950/70 border border-violet-800/50 flex items-center justify-center text-violet-300 font-mono font-bold text-lg shadow-inner">
                02
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-violet-400/80 px-2.5 py-1 rounded-md bg-violet-950/40 border border-violet-900/40">
                Customization
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
              Customize Your Frame
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Select authentic optical materials such as Italian Mazzucchelli acetate, brushed titanium, or horn.
              Fine-tune lens shades, anti-reflective coatings, gradient opacity, and custom hardware rivets.
            </p>
          </div>

          {/* Interactive UI Mockup for Step 2 */}
          <div className="rounded-xl bg-[#050816] border border-violet-950 p-4 font-mono text-xs">
            <p className="text-slate-400 text-[11px] mb-2 flex items-center justify-between">
              <span>Selected Material:</span>
              <strong className="text-violet-300">{materials[selectedMaterial].name}</strong>
            </p>
            <div className="grid grid-cols-4 gap-2">
              {materials.map((mat, idx) => (
                <button
                  key={mat.name}
                  onClick={() => setSelectedMaterial(idx)}
                  className={`h-9 rounded-lg bg-gradient-to-br ${mat.color} border transition-all cursor-pointer relative ${
                    selectedMaterial === idx
                      ? "border-white ring-2 ring-violet-500 scale-105"
                      : "border-slate-700/60 opacity-70 hover:opacity-100"
                  }`}
                  title={mat.name}
                  aria-label={`Select ${mat.name}`}
                >
                  {selectedMaterial === idx && (
                    <span className="absolute inset-0 flex items-center justify-center text-white">
                      <svg className="w-3.5 h-3.5 drop-shadow" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="relative group rounded-2xl p-6 sm:p-7 bg-[#080d24] border border-violet-900/30 hover:border-violet-600/50 transition-all duration-300 shadow-xl flex flex-col justify-between">
          <div>
            {/* Step Number & Icon */}
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-violet-950/70 border border-violet-800/50 flex items-center justify-center text-violet-300 font-mono font-bold text-lg shadow-inner">
                03
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-violet-400/80 px-2.5 py-1 rounded-md bg-violet-950/40 border border-violet-900/40">
                Render Engine
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
              Generate Your Design
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Synthesize 4K photorealistic product renders in seconds. The generative physics model computes
              Fresnel light reflections, subsurface material scatter, and multi-angle studio lighting.
            </p>
          </div>

          {/* Interactive UI Mockup for Step 3 */}
          <div className="rounded-xl bg-[#050816] border border-violet-950 p-4 font-mono text-xs">
            <div className="flex items-center justify-between text-[11px] mb-2">
              <span className="text-slate-400">Synthesis Engine</span>
              <span className="text-violet-300 bg-violet-950/80 px-2 py-0.5 rounded border border-violet-800/40">
                4K PBR Ready
              </span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden mb-2">
              <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 h-full w-full rounded-full" />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span className="text-emerald-400 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
                Render Ready
              </span>
              <span>Angles: Front • 45° • Profile</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

