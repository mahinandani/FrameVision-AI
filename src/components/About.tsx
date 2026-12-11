"use client";

import React from "react";

export default function About() {
  const milestones = [
    {
      phase: "Phase 1: Active",
      title: "Interactive Web Experience & Design Studio UI",
      desc: "Responsive web interface, design studio canvas, material selectors, interactive comparison viewer, and component architecture.",
      status: "Completed",
      current: true,
    },
    {
      phase: "Phase 2: Upcoming",
      title: "GenAI Diffusion Model & Vector Conditioning",
      desc: "Integrating domain-tuned diffusion pipelines with edge contour preservation (ControlNet) for eyewear silhouette translation.",
      status: "In Development",
      current: false,
    },
    {
      phase: "Phase 3: Roadmap",
      title: "3D CAD & glTF Mesh Reconstruction",
      desc: "Generating watertight 3D geometry from multi-angle neural renders ready for CNC acetate milling and optical lab 3D printing.",
      status: "Planned",
      current: false,
    },
  ];

  return (
    <section id="about" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-violet-700/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/30 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          Academic Capstone Project
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5">
          About FrameVision AI
        </h2>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
          Bridging the gap between raw hand-drawn creative sketchmanship and state-of-the-art
          photorealistic neural rendering for modern eyewear design.
        </p>
      </div>

      {/* Main Story & Motivation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch mb-16">
        {/* Left: The Vision & Challenge */}
        <div className="rounded-2xl p-7 sm:p-9 bg-[#080d24] border border-violet-900/30 shadow-xl flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-violet-950/70 border border-violet-800/40 text-violet-300 text-xs font-mono mb-6">
              <span>PROJECT INSPIRATION</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Democratizing Luxury Eyewear Prototyping
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              In traditional eyewear manufacturing, transforming a new frame concept from a designer&apos;s
              sketchbook into a physical prototype requires weeks of labor: creating precision CAD models,
              ordering sample resin 3D prints, and waiting for material samples.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              <strong>FrameVision AI</strong> was conceived as a college generative AI project to explore
              how custom-conditioned diffusion models can accurately preserve the nuances of hand-drawn
              curves—bridge width, pantoscopic tilt, and temple tapers—while instantly simulating physical
              Mazzucchelli acetate, brushed titanium, and polarized lens optics.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-violet-900/30 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-violet-400 font-mono">1:1</p>
              <p className="text-xs text-slate-400 mt-1">Curvature Match</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-violet-400 font-mono">&lt; 3s</p>
              <p className="text-xs text-slate-400 mt-1">Target Render Time</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-violet-400 font-mono">4K</p>
              <p className="text-xs text-slate-400 mt-1">PBR Resolution</p>
            </div>
          </div>
        </div>

        {/* Right: Technical Architecture */}
        <div className="rounded-2xl p-7 sm:p-9 bg-[#080d24] border border-violet-900/30 shadow-xl flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-violet-950/70 border border-violet-800/40 text-violet-300 text-xs font-mono mb-6">
              <span>TECH STACK & ARCHITECTURE</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Modern Full-Stack & Generative Engineering
            </h3>
            
            <div className="space-y-4 text-sm text-slate-300">
              <div className="p-3.5 rounded-xl bg-[#050816] border border-violet-950">
                <p className="font-semibold text-white flex items-center justify-between mb-1">
                  <span>Frontend Architecture</span>
                  <span className="text-violet-400 text-xs font-mono">Next.js App Router</span>
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Engineered with React 19, TypeScript, and modern Tailwind CSS with custom glassmorphism and sub-millimeter SVG rendering.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050816] border border-violet-950">
                <p className="font-semibold text-white flex items-center justify-between mb-1">
                  <span>Generative Diffusion Pipeline (Phase 2)</span>
                  <span className="text-violet-400 text-xs font-mono">Latent Diffusion + ControlNet</span>
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Trained on specialized eyewear datasets with edge conditioning for strict contour fidelity and physically based materials.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050816] border border-violet-950">
                <p className="font-semibold text-white flex items-center justify-between mb-1">
                  <span>Data & Authentication (Upcoming)</span>
                  <span className="text-violet-400 text-xs font-mono">Supabase Vault</span>
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Secure storage for designer concept histories, custom prompt seeds, and high-res asset packages.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 text-xs text-slate-400 font-mono">
            College GenAI Capstone • FrameVision AI Project Team
          </div>
        </div>
      </div>

      {/* Project Roadmap / Milestones */}
      <div className="rounded-2xl p-7 sm:p-9 bg-[#060a1e] border border-violet-900/30">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          Project Roadmap & Development Milestones
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {milestones.map((m) => (
            <div
              key={m.phase}
              className={`p-5 rounded-xl border transition-all ${
                m.current
                  ? "bg-violet-950/40 border-violet-600/60 shadow-lg shadow-violet-950/40"
                  : "bg-[#080d24] border-violet-900/30"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-semibold text-violet-300">{m.phase}</span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    m.current
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800/40"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {m.status}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mb-2">{m.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

