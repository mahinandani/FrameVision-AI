"use client";

import React, { useState } from "react";

type EyewearStyle = "wayfarer" | "aviator" | "geometric";

interface StyleConfig {
  id: EyewearStyle;
  name: string;
  type: string;
  material: string;
  lens: string;
  dimensions: { lens: number; bridge: number; temple: number };
  accentColor: string;
}

const styles: StyleConfig[] = [
  {
    id: "wayfarer",
    name: "The Aethelgard Bold",
    type: "Classic Square Wayfarer",
    material: "Italian Mazzucchelli Amber Tortoise Acetate",
    lens: "Polarized Forest Green with Anti-Reflective Coating",
    dimensions: { lens: 52, bridge: 20, temple: 145 },
    accentColor: "from-amber-500/20 to-violet-500/20",
  },
  {
    id: "aviator",
    name: "The Meridian Dual-Bridge",
    type: "Aerospace Titanium Navigator",
    material: "Micro-Brushed Aerospace Grade-5 Titanium",
    lens: "Gradient Midnight Blue 100% UV400 Protection",
    dimensions: { lens: 56, bridge: 17, temple: 142 },
    accentColor: "from-cyan-500/20 to-violet-500/20",
  },
  {
    id: "geometric",
    name: "The Hexa-Minimalist",
    type: "Modern Architectural Octagon",
    material: "Black Obsidian PVD Coated Stainless Steel",
    lens: "Liquid Silver Mirror with Oleophobic Treatment",
    dimensions: { lens: 50, bridge: 21, temple: 140 },
    accentColor: "from-fuchsia-500/20 to-violet-500/20",
  },
];

export default function Showcase() {
  const [activeStyle, setActiveStyle] = useState<EyewearStyle>("wayfarer");
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [viewMode, setViewMode] = useState<"slider" | "split">("slider");

  const current = styles.find((s) => s.id === activeStyle) || styles[0];

  return (
    <section className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-violet-900/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/30 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <svg className="w-3.5 h-3.5 text-violet-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Interactive Visual Showcase
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          From Concept Draft to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
            Studio-Grade Reality
          </span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg">
          Drag the interactive slider below to inspect how FrameVision AI translates raw pencil strokes
          and CAD outlines into physical material reflections, subsurface light, and manufactured textures.
        </p>
      </div>

      {/* Frame Selection Tabs & View Toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        {/* Style Selector */}
        <div className="flex items-center p-1 rounded-xl bg-[#090d22] border border-violet-900/40 w-full sm:w-auto overflow-x-auto">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => setActiveStyle(style.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                activeStyle === style.id
                  ? "bg-violet-600 text-white shadow-md shadow-violet-950"
                  : "text-slate-400 hover:text-slate-200 hover:bg-violet-900/20"
              }`}
            >
              {style.name}
            </button>
          ))}
        </div>

        {/* View mode toggle */}
        <div className="flex items-center gap-2 bg-[#090d22] border border-violet-900/40 p-1 rounded-xl text-xs">
          <button
            onClick={() => setViewMode("slider")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              viewMode === "slider"
                ? "bg-violet-700/80 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Interactive Split Slider
          </button>
          <button
            onClick={() => setViewMode("split")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              viewMode === "split"
                ? "bg-violet-700/80 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Side by Side
          </button>
        </div>
      </div>

      {/* Showcase Visual Area */}
      {viewMode === "slider" ? (
        /* Interactive Split Slider Container */
        <div className="relative rounded-2xl border border-violet-800/40 bg-[#070b1e] overflow-hidden shadow-2xl shadow-black/80">
          {/* Top Info Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-violet-900/30 bg-[#090e28]/70 backdrop-blur-md text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-slate-300 font-semibold">{current.name}</span>
              <span className="text-violet-400 hidden sm:inline">•</span>
              <span className="text-slate-400 hidden sm:inline">{current.type}</span>
            </div>

            <div className="flex items-center gap-4 text-slate-400 font-mono text-[11px]">
              <span className="hidden md:inline">
                Lens: <strong className="text-slate-200">{current.dimensions.lens}mm</strong>
              </span>
              <span className="hidden md:inline">
                Bridge: <strong className="text-slate-200">{current.dimensions.bridge}mm</strong>
              </span>
              <span className="hidden md:inline">
                Temple: <strong className="text-slate-200">{current.dimensions.temple}mm</strong>
              </span>
              <span className="bg-violet-950/80 text-violet-300 px-2.5 py-0.5 rounded border border-violet-800/40">
                PBR 4K
              </span>
            </div>
          </div>

          {/* Interactive Comparison Canvas */}
          <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] select-none overflow-hidden bg-[#050816]">
            {/* Background Studio Lighting & Floor Reflection Grid */}
            <div className="absolute inset-0 bg-radial-gradient opacity-60" />
            <div className="absolute inset-0 bg-grid-pattern opacity-25" />

            {/* Right Side: Photoreal AI Render (Full width behind clip) */}
            <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
              <EyewearRenderView styleId={activeStyle} isPhotoreal={true} />
              
              {/* Overlay Badge for Photoreal */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-950/85 border border-violet-500/40 text-violet-200 text-xs font-semibold shadow-lg backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-violet-400" />
                  Photoreal AI Render
                </span>
              </div>
            </div>

            {/* Left Side: Hand Sketch (Clipped by slider position) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-0 w-full min-w-[700px] lg:min-w-[1000px] h-full flex items-center justify-center p-4 sm:p-8 bg-[#070b1e]/95 border-r-2 border-violet-400 shadow-2xl">
                {/* Architectural / Drafting grid lines background for sketch */}
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(139, 92, 246, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.15) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                <EyewearRenderView styleId={activeStyle} isPhotoreal={false} />

                {/* Overlay Badge for Sketch */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/60 text-slate-300 text-xs font-semibold shadow-lg backdrop-blur-md font-mono">
                    <span className="w-2 h-2 rounded-full bg-slate-400" />
                    Hand-Drawn Sketch & CAD
                  </span>
                </div>
              </div>
            </div>

            {/* Slider Handle Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-300 via-fuchsia-400 to-indigo-400 cursor-ew-resize z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 border-2 border-white shadow-lg shadow-violet-950 flex items-center justify-center text-white">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
                </svg>
              </div>
            </div>

            {/* Invisible native range input for accessible slider drag control */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              aria-label="Compare sketch and photoreal render"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />
          </div>

          {/* Bottom Specs & Material Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4 sm:px-6 py-4 bg-[#080d26] border-t border-violet-900/30 text-xs">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-violet-950/60 border border-violet-800/40 text-violet-400 shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-slate-200">Material Specification</p>
                <p className="text-slate-400 mt-0.5">{current.material}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-violet-950/60 border border-violet-800/40 text-violet-400 shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-slate-200">Optical Prescription Lens</p>
                <p className="text-slate-400 mt-0.5">{current.lens}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:col-span-2 lg:col-span-1">
              <div className="p-2 rounded-lg bg-violet-950/60 border border-violet-800/40 text-violet-400 shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-slate-200">Neural Precision Engine</p>
                <p className="text-slate-400 mt-0.5">1:1 sketch contour preservation with sub-millimeter beveling</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Side by Side View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sketch Card */}
          <div className="rounded-2xl border border-violet-900/40 bg-[#070b1e] overflow-hidden flex flex-col shadow-xl">
            <div className="px-5 py-3 border-b border-violet-900/30 bg-[#090e28]/70 flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-slate-300">
                INPUT: Sketch Blueprint & CAD Vector
              </span>
              <span className="text-[11px] font-mono text-slate-400">Layer #01 Raw</span>
            </div>
            <div className="relative h-[340px] sm:h-[400px] flex items-center justify-center p-6 bg-[#060919]">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(139, 92, 246, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.15) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <EyewearRenderView styleId={activeStyle} isPhotoreal={false} />
            </div>
            <div className="p-4 bg-[#080d26] border-t border-violet-900/30 text-xs text-slate-300">
              <p className="font-medium text-white mb-1">Raw Sketch Extraction</p>
              <p className="text-slate-400 text-[11px]">
                Detects bridge thickness, rim apex coordinates, hinge rivets, and temple tapers from pencil drawings.
              </p>
            </div>
          </div>

          {/* Photoreal Card */}
          <div className="rounded-2xl border border-violet-600/40 bg-[#070b1e] overflow-hidden flex flex-col shadow-2xl shadow-violet-950/40">
            <div className="px-5 py-3 border-b border-violet-900/30 bg-[#090e28]/70 flex items-center justify-between">
              <span className="text-xs font-semibold text-violet-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-violet-400" />
                OUTPUT: 4K Neural Photoreal Render
              </span>
              <span className="text-[11px] font-mono bg-violet-950 text-violet-300 px-2 py-0.5 rounded border border-violet-800/40">
                Raytraced PBR
              </span>
            </div>
            <div className="relative h-[340px] sm:h-[400px] flex items-center justify-center p-6 bg-[#040714]">
              <div className="absolute inset-0 bg-radial-gradient opacity-80" />
              <EyewearRenderView styleId={activeStyle} isPhotoreal={true} />
            </div>
            <div className="p-4 bg-[#080d26] border-t border-violet-900/30 text-xs text-slate-300">
              <p className="font-medium text-violet-200 mb-1">Synthesized Optical Material</p>
              <p className="text-slate-400 text-[11px]">
                Features authentic Fresnel reflections, diffuse subsurface scattering, and micro-brushed hardware.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Helper Hint */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
        <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>
          Tip: Slide horizontally across the frame to inspect how pencil lines seamlessly morph into rich acetate & metal surfaces.
        </span>
      </div>
    </section>
  );
}

// Custom High-End Eyewear SVG Graphics Component
function EyewearRenderView({
  styleId,
  isPhotoreal,
}: {
  styleId: EyewearStyle;
  isPhotoreal: boolean;
}) {
  if (styleId === "wayfarer") {
    // Bold Classic Square Acetate Frame
    return (
      <div className="relative w-full max-w-[540px] h-auto flex items-center justify-center transition-all duration-300">
        <svg
          viewBox="0 0 540 260"
          className="w-full h-auto drop-shadow-2xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Acetate Tortoise Gradients */}
            <linearGradient id="tortoiseBase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="25%" stopColor="#78350f" />
              <stop offset="45%" stopColor="#291004" />
              <stop offset="70%" stopColor="#b45309" />
              <stop offset="90%" stopColor="#3f1906" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            <linearGradient id="acetateSheen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="25%" stopColor="#ffffff" stopOpacity="0.05" />
              <stop offset="70%" stopColor="#000000" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
            </linearGradient>

            {/* Lens Gradient */}
            <linearGradient id="wayfarerLens" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#064e3b" stopOpacity="0.88" />
              <stop offset="60%" stopColor="#022c22" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#011b15" stopOpacity="0.97" />
            </linearGradient>

            {/* Lens Reflection Flare */}
            <linearGradient id="lensReflection" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="35%" stopColor="#a7f3d0" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
            </linearGradient>

            {/* Gold Hardware Pin */}
            <linearGradient id="goldHinge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>

            {/* Drop Shadow Filter */}
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="16" stdDeviation="20" floodColor="#000000" floodOpacity="0.75" />
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#8b5cf6" floodOpacity="0.25" />
            </filter>
          </defs>

          {isPhotoreal ? (
            /* Photoreal AI Render Output */
            <g filter="url(#softGlow)">
              {/* Temples (Folded / Extending backward) */}
              <path
                d="M 50 85 C 30 75 18 68 8 60 L 5 66 C 16 75 30 82 48 90 Z"
                fill="url(#tortoiseBase)"
              />
              <path
                d="M 490 85 C 510 75 522 68 532 60 L 535 66 C 524 75 510 82 492 90 Z"
                fill="url(#tortoiseBase)"
              />

              {/* Left Lens */}
              <path
                d="M 85 86 C 85 80 100 78 145 78 C 190 78 215 80 220 86 C 228 100 225 155 210 185 C 195 210 165 215 140 215 C 105 215 82 195 78 160 C 76 135 80 98 85 86 Z"
                fill="url(#wayfarerLens)"
              />
              {/* Left Lens Reflection */}
              <path
                d="M 95 86 C 120 85 160 85 185 92 L 145 190 C 125 185 105 165 95 140 Z"
                fill="url(#lensReflection)"
              />

              {/* Right Lens */}
              <path
                d="M 320 86 C 325 80 350 78 395 78 C 440 78 455 80 455 86 C 460 98 464 135 462 160 C 458 195 435 215 400 215 C 375 215 345 210 330 185 C 315 155 312 100 320 86 Z"
                fill="url(#wayfarerLens)"
              />
              {/* Right Lens Reflection */}
              <path
                d="M 330 86 C 355 85 395 85 420 92 L 380 190 C 360 185 340 165 330 140 Z"
                fill="url(#lensReflection)"
              />

              {/* Main Acetate Rim Frame */}
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M 45 80 C 45 72 55 64 85 62 C 145 58 200 62 230 68 C 248 72 260 76 270 76 C 280 76 292 72 310 68 C 340 62 395 58 455 62 C 485 64 495 72 495 80 C 495 95 485 105 480 115 C 476 148 470 192 445 218 C 418 244 375 242 340 236 C 318 232 300 215 292 195 C 285 178 280 165 270 165 C 260 165 255 178 248 195 C 240 215 222 232 200 236 C 165 242 122 244 95 218 C 70 192 64 148 60 115 C 55 105 45 95 45 80 Z
                   M 85 86 C 80 98 76 135 78 160 C 82 195 105 215 140 215 C 165 215 195 210 210 185 C 225 155 228 100 220 86 C 215 80 190 78 145 78 C 100 78 85 80 85 86 Z
                   M 320 86 C 312 100 315 155 330 185 C 345 210 375 215 400 215 C 435 215 458 195 462 160 C 464 135 460 98 455 86 C 455 80 440 78 395 78 C 350 78 325 80 320 86 Z"
                fill="url(#tortoiseBase)"
              />

              {/* Glossy Bevel Sheen */}
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M 45 80 C 45 72 55 64 85 62 C 145 58 200 62 230 68 C 248 72 260 76 270 76 C 280 76 292 72 310 68 C 340 62 395 58 455 62 C 485 64 495 72 495 80 C 495 95 485 105 480 115 C 476 148 470 192 445 218 C 418 244 375 242 340 236 C 318 232 300 215 292 195 C 285 178 280 165 270 165 C 260 165 255 178 248 195 C 240 215 222 232 200 236 C 165 242 122 244 95 218 C 70 192 64 148 60 115 C 55 105 45 95 45 80 Z
                   M 85 86 C 80 98 76 135 78 160 C 82 195 105 215 140 215 C 165 215 195 210 210 185 C 225 155 228 100 220 86 C 215 80 190 78 145 78 C 100 78 85 80 85 86 Z
                   M 320 86 C 312 100 315 155 330 185 C 345 210 375 215 400 215 C 435 215 458 195 462 160 C 464 135 460 98 455 86 C 455 80 440 78 395 78 C 350 78 325 80 320 86 Z"
                fill="url(#acetateSheen)"
              />

              {/* Browline Highlight Reflection */}
              <path
                d="M 60 69 C 100 65 180 66 225 72"
                stroke="#fde68a"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.6"
              />
              <path
                d="M 315 72 C 360 66 440 65 480 69"
                stroke="#fde68a"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.6"
              />

              {/* Signature Luxury Rivets / Pins (Hinge details) */}
              <ellipse cx="60" cy="84" rx="4" ry="2" fill="url(#goldHinge)" />
              <ellipse cx="68" cy="85" rx="3.5" ry="1.8" fill="url(#goldHinge)" />

              <ellipse cx="480" cy="84" rx="4" ry="2" fill="url(#goldHinge)" />
              <ellipse cx="472" cy="85" rx="3.5" ry="1.8" fill="url(#goldHinge)" />

              {/* Subtle Bridge Keyhole Highlight */}
              <path
                d="M 252 170 C 260 156 280 156 288 170"
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.4"
              />
            </g>
          ) : (
            /* Hand-Drawn Sketch & CAD Vectors */
            <g>
              {/* Construction & Projection Lines */}
              <line x1="20" y1="62" x2="520" y2="62" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />
              <line x1="20" y1="236" x2="520" y2="236" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />
              <line x1="270" y1="30" x2="270" y2="250" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4 2" opacity="0.7" />

              {/* Dimension Callout Arrows */}
              <g opacity="0.75" className="text-[10px] font-mono fill-violet-300">
                <line x1="85" y1="46" x2="220" y2="46" stroke="#c084fc" strokeWidth="1" />
                <path d="M 85 43 L 80 46 L 85 49 M 220 43 L 225 46 L 220 49" stroke="#c084fc" strokeWidth="1" fill="none" />
                <text x="135" y="42" textAnchor="middle" fill="#c084fc" fontSize="10">52 mm</text>

                <line x1="225" y1="46" x2="315" y2="46" stroke="#a855f7" strokeWidth="1" />
                <text x="270" y="42" textAnchor="middle" fill="#e9d5ff" fontSize="10">20 mm</text>
              </g>

              {/* Hand-drawn pencil hatching / contour lines */}
              <path
                d="M 60 76 L 75 95 M 65 74 L 80 93 M 70 72 L 85 91 M 75 70 L 90 89"
                stroke="#818cf8"
                strokeWidth="1"
                opacity="0.4"
              />
              <path
                d="M 480 76 L 465 95 M 475 74 L 460 93 M 470 72 L 455 91 M 465 70 L 450 89"
                stroke="#818cf8"
                strokeWidth="1"
                opacity="0.4"
              />

              {/* Main Sketch Outline - Primary Stroke */}
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M 45 80 C 45 72 55 64 85 62 C 145 58 200 62 230 68 C 248 72 260 76 270 76 C 280 76 292 72 310 68 C 340 62 395 58 455 62 C 485 64 495 72 495 80 C 495 95 485 105 480 115 C 476 148 470 192 445 218 C 418 244 375 242 340 236 C 318 232 300 215 292 195 C 285 178 280 165 270 165 C 260 165 255 178 248 195 C 240 215 222 232 200 236 C 165 242 122 244 95 218 C 70 192 64 148 60 115 C 55 105 45 95 45 80 Z"
                stroke="#e2e8f0"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* Inner Lens Cutouts Stroke */}
              <path
                d="M 85 86 C 80 98 76 135 78 160 C 82 195 105 215 140 215 C 165 215 195 210 210 185 C 225 155 228 100 220 86 C 215 80 190 78 145 78 C 100 78 85 80 85 86 Z"
                stroke="#c7d2fe"
                strokeWidth="2"
                strokeDasharray="6 2"
                fill="none"
              />
              <path
                d="M 320 86 C 312 100 315 155 330 185 C 345 210 375 215 400 215 C 435 215 458 195 462 160 C 464 135 460 98 455 86 C 455 80 440 78 395 78 C 350 78 325 80 320 86 Z"
                stroke="#c7d2fe"
                strokeWidth="2"
                strokeDasharray="6 2"
                fill="none"
              />

              {/* Sketch Temple Arms */}
              <path
                d="M 45 80 L 15 65 L 10 70 L 45 86"
                stroke="#a5b4fc"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M 495 80 L 525 65 L 530 70 L 495 86"
                stroke="#a5b4fc"
                strokeWidth="1.5"
                fill="none"
              />

              {/* Hinge Pin Crosshairs */}
              <circle cx="64" cy="85" r="5" stroke="#f43f5e" strokeWidth="1" fill="none" />
              <line x1="59" y1="85" x2="69" y2="85" stroke="#f43f5e" strokeWidth="1" />
              <line x1="64" y1="80" x2="64" y2="90" stroke="#f43f5e" strokeWidth="1" />

              <circle cx="476" cy="85" r="5" stroke="#f43f5e" strokeWidth="1" fill="none" />
              <line x1="471" y1="85" x2="481" y2="85" stroke="#f43f5e" strokeWidth="1" />
              <line x1="476" y1="80" x2="476" y2="90" stroke="#f43f5e" strokeWidth="1" />

              {/* Annotation labels */}
              <text x="64" y="105" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                PIN 01
              </text>
              <text x="270" y="195" textAnchor="middle" fill="#a78bfa" fontSize="9" fontFamily="monospace">
                KEYHOLE BRIDGE R=8.5
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  } else if (styleId === "aviator") {
    // Aerospace Titanium Dual-Bridge Aviator Frame
    return (
      <div className="relative w-full max-w-[540px] h-auto flex items-center justify-center transition-all duration-300">
        <svg
          viewBox="0 0 540 260"
          className="w-full h-auto drop-shadow-2xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="titaniumMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="25%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="75%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#f8fafc" />
            </linearGradient>

            <linearGradient id="aviatorLensGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#0284c7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
            </linearGradient>

            <linearGradient id="lensGlassSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="40%" stopColor="#60a5fa" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {isPhotoreal ? (
            <g>
              {/* Aviator Left Lens */}
              <path
                d="M 95 85 C 95 75 140 70 195 72 C 220 73 232 82 232 100 C 232 145 220 200 175 218 C 135 230 95 210 85 175 C 75 140 80 95 95 85 Z"
                fill="url(#aviatorLensGrad)"
              />
              <path
                d="M 105 85 C 130 80 180 82 205 92 L 165 210 C 130 200 100 170 95 135 Z"
                fill="url(#lensGlassSheen)"
              />

              {/* Aviator Right Lens */}
              <path
                d="M 308 100 C 308 82 320 73 345 72 C 400 70 445 75 445 85 C 460 95 465 140 455 175 C 445 210 405 230 365 218 C 320 200 308 145 308 100 Z"
                fill="url(#aviatorLensGrad)"
              />
              <path
                d="M 335 92 C 360 82 410 80 435 85 L 445 135 C 440 170 410 200 375 210 Z"
                fill="url(#lensGlassSheen)"
              />

              {/* Dual Titanium Bridge */}
              <path
                d="M 195 70 C 235 68 265 68 305 70"
                stroke="url(#titaniumMetal)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 215 95 C 245 92 255 92 285 95"
                stroke="url(#titaniumMetal)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Thin Wire Titanium Rims */}
              <path
                d="M 95 85 C 95 75 140 70 195 72 C 220 73 232 82 232 100 C 232 145 220 200 175 218 C 135 230 95 210 85 175 C 75 140 80 95 95 85 Z"
                stroke="url(#titaniumMetal)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 308 100 C 308 82 320 73 345 72 C 400 70 445 75 445 85 C 460 95 465 140 455 175 C 445 210 405 230 365 218 C 320 200 308 145 308 100 Z"
                stroke="url(#titaniumMetal)"
                strokeWidth="3.5"
                fill="none"
              />

              {/* Temples & Hinges */}
              <path d="M 80 95 L 35 85 L 20 80" stroke="url(#titaniumMetal)" strokeWidth="3" strokeLinecap="round" />
              <path d="M 460 95 L 505 85 L 520 80" stroke="url(#titaniumMetal)" strokeWidth="3" strokeLinecap="round" />
              <circle cx="80" cy="95" r="3" fill="#ffffff" />
              <circle cx="460" cy="95" r="3" fill="#ffffff" />
            </g>
          ) : (
            <g>
              {/* Sketch version of aviator */}
              <line x1="30" y1="70" x2="510" y2="70" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />
              <line x1="270" y1="40" x2="270" y2="240" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4 2" opacity="0.7" />

              <path
                d="M 195 70 C 235 68 265 68 305 70"
                stroke="#c7d2fe"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 215 95 C 245 92 255 92 285 95"
                stroke="#c7d2fe"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              <path
                d="M 95 85 C 95 75 140 70 195 72 C 220 73 232 82 232 100 C 232 145 220 200 175 218 C 135 230 95 210 85 175 C 75 140 80 95 95 85 Z"
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="4 2"
                fill="none"
              />
              <path
                d="M 308 100 C 308 82 320 73 345 72 C 400 70 445 75 445 85 C 460 95 465 140 455 175 C 445 210 405 230 365 218 C 320 200 308 145 308 100 Z"
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="4 2"
                fill="none"
              />

              <text x="270" y="58" textAnchor="middle" fill="#c084fc" fontSize="9" fontFamily="monospace">
                TOP BROW BAR • TITANIUM GRADE 5
              </text>
              <text x="270" y="115" textAnchor="middle" fill="#93c5fd" fontSize="8" fontFamily="monospace">
                NOSE BRIDGE: 17MM
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  } else {
    // Modern Hexagonal / Architectural Frame
    return (
      <div className="relative w-full max-w-[540px] h-auto flex items-center justify-center transition-all duration-300">
        <svg
          viewBox="0 0 540 260"
          className="w-full h-auto drop-shadow-2xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="obsidianMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id="hexLens" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#581c87" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#3b0764" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#090514" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {isPhotoreal ? (
            <g>
              {/* Left Octagon Lens */}
              <polygon
                points="110,75 180,75 220,115 205,185 145,210 90,175 80,115"
                fill="url(#hexLens)"
              />
              {/* Right Octagon Lens */}
              <polygon
                points="320,115 335,75 405,75 450,115 440,175 385,210 325,185"
                fill="url(#hexLens)"
              />

              {/* Bridge */}
              <path d="M 205 110 C 235 105 265 105 295 110" stroke="url(#obsidianMetal)" strokeWidth="4" />

              {/* Geometric Rims */}
              <polygon
                points="110,75 180,75 220,115 205,185 145,210 90,175 80,115"
                stroke="url(#obsidianMetal)"
                strokeWidth="4.5"
                fill="none"
              />
              <polygon
                points="320,115 335,75 405,75 450,115 440,175 385,210 325,185"
                stroke="url(#obsidianMetal)"
                strokeWidth="4.5"
                fill="none"
              />

              {/* Edge Highlighting */}
              <line x1="110" y1="75" x2="180" y2="75" stroke="#c084fc" strokeWidth="1.5" strokeOpacity="0.7" />
              <line x1="335" y1="75" x2="405" y2="75" stroke="#c084fc" strokeWidth="1.5" strokeOpacity="0.7" />
            </g>
          ) : (
            <g>
              <polygon
                points="110,75 180,75 220,115 205,185 145,210 90,175 80,115"
                stroke="#e2e8f0"
                strokeWidth="2"
                strokeDasharray="4 2"
                fill="none"
              />
              <polygon
                points="320,115 335,75 405,75 450,115 440,175 385,210 325,185"
                stroke="#e2e8f0"
                strokeWidth="2"
                strokeDasharray="4 2"
                fill="none"
              />
              <line x1="205" y1="110" x2="295" y2="110" stroke="#c084fc" strokeWidth="2" />
              <text x="270" y="95" textAnchor="middle" fill="#d8b4fe" fontSize="9" fontFamily="monospace">
                CHAMFERED HEXAGONAL RIM
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  }
}

