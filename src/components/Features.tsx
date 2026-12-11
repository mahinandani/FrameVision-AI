"use client";

import React from "react";

export default function Features() {
  const coreFeatures = [
    {
      title: "AI-Powered Photoreal Rendering",
      tagline: "Neural diffusion calibrated for eyewear optics",
      description:
        "Trained specifically on high-end luxury eyewear geometry and optical physics. Simulates real-world caustics, anti-reflective lens coatings, Fresnel rim glares, and sub-millimeter chamfers with zero 3D modeling expertise required.",
      badge: "Core AI Engine",
      icon: (
        <svg className="w-6 h-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      highlights: ["Raytraced optical refractions", "4K studio lighting presets", "Automatic edge beveling"],
    },
    {
      title: "Material & Finish Customization",
      tagline: "Unrivaled optical material fidelity",
      description:
        "Select and blend artisanal eyewear textures including Italian Mazzucchelli acetate, Japanese Grade-5 aerospace titanium, hand-polished horn, and high-gloss bio-resins. Configure custom gradient tints, mirrored coatings, and metallic hardware rivets.",
      badge: "PBR Materials",
      icon: (
        <svg className="w-6 h-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      ),
      highlights: ["Cellulose acetate & titanium", "Custom lens gradient tints", "Precious metal hinge rivets"],
    },
    {
      title: "Design History & Iterations",
      tagline: "Never lose a breakthrough silhouette",
      description:
        "Every sketch uploaded and render generated is archived with its exact prompt, seed, material configuration, and dimensional attributes. Effortlessly branch colorways, compare side-by-side variations, and export design portfolios.",
      badge: "Version Control",
      icon: (
        <svg className="w-6 h-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      highlights: ["Automatic colorway branching", "Visual variation timeline", "High-res portfolio export"],
    },
  ];

  const secondaryFeatures = [
    {
      title: "Multi-Angle Generation",
      description:
        "Generate synchronized frontal, 45° perspective, and side temple views in identical lighting.",
      icon: (
        <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
    },
    {
      title: "Real Optical Ergonomics",
      description:
        "Calibrated with true manufacturing dimensions: bridge width, lens diameter, and temple curve.",
      icon: (
        <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: "Export Production Specs",
      description:
        "Download transparent PNG cutouts, moodboards, and specification summaries for optical labs.",
      icon: (
        <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-violet-800/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/30 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          Industry-Leading Capabilities
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5">
          Engineered for Eyewear Visionaries
        </h2>
        <p className="text-slate-300 text-base sm:text-lg">
          Everything an optical designer, independent eyewear brand, or artisan needs to accelerate
          concept ideation into physical reality.
        </p>
      </div>

      {/* Primary Feature Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {coreFeatures.map((feat) => (
          <div
            key={feat.title}
            className="group relative rounded-2xl p-7 bg-[#080d24] border border-violet-900/30 hover:border-violet-600/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-violet-950/80 border border-violet-800/50 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                  {feat.icon}
                </div>
                <span className="text-xs font-semibold text-violet-400 bg-violet-950/60 px-3 py-1 rounded-full border border-violet-900/50">
                  {feat.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-violet-300 transition-colors">
                {feat.title}
              </h3>
              <p className="text-xs font-medium text-violet-400/90 mb-4">{feat.tagline}</p>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">{feat.description}</p>
            </div>

            {/* Feature bullets */}
            <div className="pt-4 border-t border-violet-900/30 space-y-2">
              {feat.highlights.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <svg className="w-3.5 h-3.5 text-violet-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Secondary Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {secondaryFeatures.map((sec) => (
          <div
            key={sec.title}
            className="rounded-xl p-5 bg-[#060a1d] border border-violet-900/20 hover:border-violet-800/40 transition-colors flex items-start gap-4"
          >
            <div className="p-2.5 rounded-lg bg-violet-950/60 border border-violet-900/40 shrink-0">
              {sec.icon}
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">{sec.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{sec.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

