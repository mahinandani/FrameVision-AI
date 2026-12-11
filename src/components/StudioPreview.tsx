/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  FrameMaterial,
  FrameColour,
  FrameFinish,
  LensTint,
  DesignRecord,
  GenerationResponse,
} from "@/types/design";
import { getAllDesigns, saveDesign, deleteDesign, getStorageMode } from "@/lib/storage";
import { PRESET_SKETCHES } from "@/lib/sampleSketches";

const MATERIALS: { id: FrameMaterial; label: string; desc: string }[] = [
  { id: "Acetate", label: "Acetate", desc: "Italian Mazzucchelli cellulose" },
  { id: "Metal", label: "Metal", desc: "Precision stainless steel alloy" },
  { id: "Titanium", label: "Titanium", desc: "Ultralight aerospace grade-5" },
];

const COLOURS: { id: FrameColour; label: string; swatch: string }[] = [
  { id: "Black", label: "Black", swatch: "bg-black border-slate-700" },
  { id: "Silver", label: "Silver", swatch: "bg-slate-300 border-slate-400 text-black" },
  { id: "Gold", label: "Gold", swatch: "bg-amber-400 border-amber-300 text-black" },
  { id: "Brown", label: "Brown", swatch: "bg-amber-900 border-amber-800" },
  { id: "Transparent", label: "Transparent", swatch: "bg-slate-800/40 border-slate-500 backdrop-blur" },
  { id: "Tortoiseshell", label: "Tortoiseshell", swatch: "bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-950 border-amber-600" },
];

const FINISHES: { id: FrameFinish; label: string; desc: string }[] = [
  { id: "Matte", label: "Matte", desc: "Non-glare satin texture" },
  { id: "Glossy", label: "Glossy", desc: "High specular mirror luster" },
  { id: "Transparent", label: "Transparent", desc: "Clear optical refraction" },
];

const LENS_TINTS: { id: LensTint; label: string; swatch: string }[] = [
  { id: "Clear", label: "Clear", swatch: "bg-slate-200/20 border-slate-400" },
  { id: "Forest Green", label: "Forest Green", swatch: "bg-emerald-800 border-emerald-600" },
  { id: "Midnight Blue", label: "Midnight Blue", swatch: "bg-sky-900 border-sky-600" },
  { id: "Liquid Silver", label: "Liquid Silver", swatch: "bg-gradient-to-tr from-slate-400 via-slate-200 to-slate-500 border-slate-300 text-black" },
];

interface GeneratedVersion {
  id: string;
  versionNumber: number;
  imageUrl: string;
  material: FrameMaterial;
  colour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
  modelUsed: string;
  provider?: string;
  createdAt: string;
}

export default function StudioPreview() {
  // Upload and Sketch State
  const [currentSketch, setCurrentSketch] = useState<string>(PRESET_SKETCHES[0].dataUri);
  const [sketchName, setSketchName] = useState<string>("Aethelgard Panto-Square");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Customization Options State
  const [material, setMaterial] = useState<FrameMaterial>("Acetate");
  const [colour, setColour] = useState<FrameColour>("Tortoiseshell");
  const [finish, setFinish] = useState<FrameFinish>("Glossy");
  const [lensTint, setLensTint] = useState<LensTint>("Forest Green");

  // Generation & Engine State
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationProgress, setGenerationProgress] = useState<string>("");
  const [currentRender, setCurrentRender] = useState<string | null>(null);
  const [renderModel, setRenderModel] = useState<string>("");
  const [renderProvider, setRenderProvider] = useState<string>("Cloudflare Workers AI");
  const [generationError, setGenerationError] = useState<{
    code?: string;
    message: string;
    details?: string;
  } | null>(null);

  // Version History State
  const [history, setHistory] = useState<GeneratedVersion[]>([]);
  const [activeVersionId, setActiveVersionId] = useState<string | null>(null);

  // Comparison State
  const [compareMode, setCompareMode] = useState<"slider" | "sideBySide" | "renderOnly">("slider");
  const [sliderPos, setSliderPos] = useState<number>(50);

  // Persistence State
  const [savedDesigns, setSavedDesigns] = useState<DesignRecord[]>([]);
  const [storageInfo] = useState<{ label: string; description: string; type: string }>(getStorageMode);
  const [designTitleInput, setDesignTitleInput] = useState<string>("Bespoke Optical Concept");
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Modal State for Comparing Saved Designs
  const [inspectDesign, setInspectDesign] = useState<DesignRecord | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load Saved Designs on Mount
  useEffect(() => {
    let isMounted = true;
    getAllDesigns()
      .then((records) => {
        if (isMounted) {
          setSavedDesigns(records);
        }
      })
      .catch((err) => {
        console.error("Failed to load saved designs:", err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const refreshSavedDesigns = useCallback(async () => {
    try {
      const records = await getAllDesigns();
      setSavedDesigns(records);
    } catch (err) {
      console.error("Failed to load saved designs:", err);
    }
  }, []);

  // Handle Sketch File Upload
  const handleFileProcess = (file: File) => {
    setUploadError(null);

    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setUploadError("Invalid file type. Please upload a PNG, JPG, or JPEG sketch.");
      return;
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      setUploadError("File size exceeds 10MB limit. Please upload a smaller sketch image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const resultStr = e.target.result as string;
        setCurrentSketch(resultStr);
        setSketchName(file.name.replace(/\.[^/.]+$/, ""));
      }
    };
    reader.onerror = () => {
      setUploadError("Failed to read sketch file. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileProcess(e.target.files[0]);
    }
  };

  // Real Gemini Generation Call
  const handleGenerate = async () => {
    if (isGenerating) return;
    if (!currentSketch) {
      setUploadError("Please upload an eyewear sketch first.");
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);
    setSaveSuccessMsg(null);
    setGenerationProgress("Preparing sketch vectors & specs...");

    try {
      setTimeout(() => {
        setGenerationProgress("Dispatching to Cloudflare Workers AI...");
      }, 800);

      setTimeout(() => {
        setGenerationProgress("Synthesizing PBR materials, refraction & lighting...");
      }, 2000);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: currentSketch,
          material,
          colour,
          finish,
          lensTint,
        }),
      });

      const data: GenerationResponse = await response.json();

      if (!response.ok || !data.success || !data.imageUrl) {
        setGenerationError({
          code: data.code || "FAILED",
          message: data.error || "Generation request failed.",
          details: data.details || "The AI generation pipeline did not return an image.",
        });
        setIsGenerating(false);
        return;
      }

      // Generation Succeeded with Real Image!
      const newImg = data.imageUrl;
      const model = data.modelUsed || "@cf/runwayml/stable-diffusion-v1-5-img2img";
      const provider = data.provider || (model.includes("@cf") ? "Cloudflare Workers AI" : "Google Gemini");

      setCurrentRender(newImg);
      setRenderModel(model);
      setRenderProvider(provider);

      const newVersion: GeneratedVersion = {
        id: crypto.randomUUID(),
        versionNumber: history.length + 1,
        imageUrl: newImg,
        material,
        colour,
        finish,
        lensTint,
        modelUsed: model,
        provider,
        createdAt: new Date().toISOString(),
      };

      setHistory((prev) => [newVersion, ...prev]);
      setActiveVersionId(newVersion.id);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Network error during generation.";
      setGenerationError({
        code: "NETWORK_ERROR",
        message: "Failed to connect to the generation server.",
        details: msg,
      });
    } finally {
      setIsGenerating(false);
      setGenerationProgress("");
    }
  };

  // Save current design to persistent vault
  const handleSaveToVault = async () => {
    if (!currentRender) return;

    try {
      await saveDesign({
        name: designTitleInput || `${sketchName} (${material} ${colour})`,
        originalSketch: currentSketch,
        generatedImage: currentRender,
        material,
        frameColour: colour,
        finish,
        lensTint,
        modelVersion: renderModel || "@cf/runwayml/stable-diffusion-v1-5-img2img",
        provider: renderProvider,
      });

      setSaveSuccessMsg(`Saved to ${storageInfo.label}!`);
      setTimeout(() => setSaveSuccessMsg(null), 4000);
      refreshSavedDesigns();
    } catch (err) {
      console.error("Failed to save design:", err);
      alert("Failed to save design to vault.");
    }
  };

  // Download Generated Image
  const handleDownload = (imageUrl: string, filename = "framevision-eyewear.png") => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Delete a Saved Design
  const handleDeleteDesign = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}" from your design vault?`)) {
      await deleteDesign(id);
      refreshSavedDesigns();
      if (inspectDesign?.id === id) {
        setInspectDesign(null);
      }
    }
  };

  // Load a Saved Design into Active Studio
  const handleLoadSavedDesign = (design: DesignRecord) => {
    setCurrentSketch(design.originalSketch);
    setCurrentRender(design.generatedImage);
    setSketchName(design.name);
    setMaterial(design.material);
    setColour(design.frameColour);
    setFinish(design.finish);
    setLensTint(design.lensTint);
    setRenderModel(design.modelVersion || "@cf/runwayml/stable-diffusion-v1-5-img2img");
    setRenderProvider(design.provider || (design.modelVersion?.includes("@cf") ? "Cloudflare Workers AI" : "Google Gemini"));

    const studioEl = document.getElementById("studio");
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="studio" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-violet-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          End-to-End GenAI Design Studio
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
          Real Sketch-to-Photoreal Studio
        </h2>
        <p className="text-slate-300 text-base sm:text-lg">
          Upload your hand-drawn sketch, customize optical materials, and trigger Cloudflare Workers AI
          (with Google Gemini backup) to synthesize 4K studio product renderings.
        </p>

        {/* Storage status badge */}
        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0a0f26] border border-violet-800/30 text-xs text-slate-300 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Storage: <strong className="text-violet-300">{storageInfo.label}</strong></span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400 text-[11px]">{storageInfo.description}</span>
        </div>
      </div>

      {/* Main Studio Workspace Container */}
      <div className="rounded-2xl border border-violet-800/40 bg-[#080d24] shadow-2xl overflow-hidden mb-20">
        {/* Workspace Top Window Bar */}
        <div className="px-5 py-3.5 bg-[#0a102e] border-b border-violet-900/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            </div>
            <span className="text-xs font-mono font-medium text-slate-300 ml-2">
              FrameVision Engine • Gemini 3.1 Flash Image
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            {currentRender && (
              <span className="inline-flex items-center gap-1.5 text-violet-300 px-2.5 py-1 rounded-md bg-violet-950/80 border border-violet-700/50">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                Render Active: {renderModel}
              </span>
            )}
            <span className="text-slate-400">Sketch: {sketchName}</span>
          </div>
        </div>

        {/* Studio Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
          {/* Left Panel: Upload & Customization Controls (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-violet-900/30 flex flex-col justify-between space-y-6 bg-[#070b1e]/60">
            <div className="space-y-6">
              {/* Section 1: Sketch Upload & Selection */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-200 font-mono">
                    1. Upload Reference Sketch
                  </label>
                  {currentSketch && (
                    <button
                      onClick={() => {
                        setCurrentSketch("");
                        setCurrentRender(null);
                        setSketchName("");
                      }}
                      className="text-[11px] text-rose-400 hover:text-rose-300 font-mono cursor-pointer"
                    >
                      Clear Sketch
                    </button>
                  )}
                </div>

                {/* Drag & Drop File Zone */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative rounded-xl border-2 border-dashed p-4 transition-all cursor-pointer flex flex-col items-center justify-center text-center ${
                    isDragging
                      ? "border-violet-400 bg-violet-950/40"
                      : "border-violet-900/50 hover:border-violet-600/60 bg-[#050816]/70"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handleFileInputChange}
                    className="hidden"
                    aria-label="Upload sketch image"
                  />

                  {currentSketch ? (
                    <div className="w-full flex items-center gap-3">
                      <div className="w-16 h-16 rounded-lg bg-white p-1 shrink-0 overflow-hidden border border-slate-700 flex items-center justify-center">
                        <img
                          src={currentSketch}
                          alt="Sketch preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="text-left flex-1 min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {sketchName || "Uploaded Sketch"}
                        </p>
                        <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Ready for generation
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Click or drag to replace</p>
                      </div>
                    </div>
                  ) : (
                    <div className="py-2">
                      <svg
                        className="w-8 h-8 text-violet-400 mx-auto mb-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-xs font-medium text-white mb-0.5">
                        Drop your eyewear sketch here, or{" "}
                        <span className="text-violet-400 underline">browse files</span>
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Supports PNG, JPG, JPEG, WebP (Max 10MB)
                      </p>
                    </div>
                  )}
                </div>

                {uploadError && (
                  <p className="mt-2 text-xs text-rose-400 bg-rose-950/40 border border-rose-900/50 p-2 rounded-lg">
                    {uploadError}
                  </p>
                )}

                {/* Quick Preset Selector */}
                <div className="mt-3">
                  <p className="text-[11px] text-slate-400 mb-1.5">Or choose a sample sketch to test:</p>
                  <div className="grid grid-cols-3 gap-2">
                    {PRESET_SKETCHES.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setCurrentSketch(preset.dataUri);
                          setSketchName(preset.name);
                          setUploadError(null);
                        }}
                        className={`p-2 rounded-lg border text-left text-[11px] font-medium transition-all cursor-pointer ${
                          currentSketch === preset.dataUri
                            ? "bg-violet-900/50 border-violet-500 text-white"
                            : "bg-[#06091a] border-violet-900/30 text-slate-400 hover:text-slate-200 hover:border-violet-700/50"
                        }`}
                      >
                        <p className="truncate font-semibold">{preset.name.split(" ")[0]}</p>
                        <p className="text-[9px] text-slate-400 truncate">{preset.style.split(" ")[0]}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 2: Frame Material */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-200 font-mono mb-2 block">
                  2. Frame Material
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {MATERIALS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMaterial(m.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        material === m.id
                          ? "bg-violet-600 border-violet-400 text-white shadow-lg shadow-violet-950"
                          : "bg-[#06091a] border-violet-900/40 text-slate-300 hover:border-violet-700/50 hover:bg-violet-950/20"
                      }`}
                    >
                      <p className="font-bold text-xs">{m.label}</p>
                      <p className={`text-[10px] mt-0.5 truncate ${material === m.id ? "text-violet-100" : "text-slate-400"}`}>
                        {m.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 3: Frame Colour */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-200 font-mono">
                    3. Frame Colour
                  </label>
                  <span className="text-xs font-mono text-violet-300">{colour}</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {COLOURS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColour(c.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        colour === c.id
                          ? "bg-violet-950/80 border-violet-400 ring-2 ring-violet-500/40"
                          : "bg-[#06091a] border-violet-900/40 hover:border-violet-700/50"
                      }`}
                      title={c.label}
                    >
                      <span className={`w-5 h-5 rounded-full border ${c.swatch} inline-block`} />
                      <span className="text-[10px] font-medium text-slate-300 truncate max-w-full">
                        {c.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 4: Surface Finish & Lens Tint */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Surface Finish */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-200 font-mono mb-2 block">
                    4. Surface Finish
                  </label>
                  <div className="space-y-1.5">
                    {FINISHES.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFinish(f.id)}
                        className={`w-full px-3 py-2 rounded-lg border text-left text-xs transition-all cursor-pointer flex items-center justify-between ${
                          finish === f.id
                            ? "bg-violet-700 border-violet-400 text-white font-semibold"
                            : "bg-[#06091a] border-violet-900/40 text-slate-400 hover:text-slate-200 hover:border-violet-700/50"
                        }`}
                      >
                        <span>{f.label}</span>
                        <span className="text-[10px] opacity-70 font-mono">{f.desc.split(" ")[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lens Tint */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-200 font-mono mb-2 block">
                    5. Lens Tint
                  </label>
                  <div className="space-y-1.5">
                    {LENS_TINTS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setLensTint(t.id)}
                        className={`w-full px-3 py-2 rounded-lg border text-left text-xs transition-all cursor-pointer flex items-center justify-between ${
                          lensTint === t.id
                            ? "bg-violet-700 border-violet-400 text-white font-semibold"
                            : "bg-[#06091a] border-violet-900/40 text-slate-400 hover:text-slate-200 hover:border-violet-700/50"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 rounded-full border ${t.swatch}`} />
                          <span>{t.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Section: Generate Button & Progress */}
            <div className="pt-4 border-t border-violet-900/30">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating || !currentSketch}
                className={`w-full relative group overflow-hidden rounded-xl p-px font-semibold text-sm transition-all ${
                  isGenerating || !currentSketch
                    ? "opacity-60 cursor-not-allowed"
                    : "shadow-xl shadow-violet-950 hover:shadow-violet-700/40 cursor-pointer"
                }`}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 rounded-xl" />
                <span className="relative flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 text-white font-semibold">
                  {isGenerating ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>{generationProgress || "Synthesizing with Cloudflare Workers AI..."}</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 text-violet-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>
                        {currentRender ? "Regenerate Design" : "Generate Photoreal Design"}
                      </span>
                    </>
                  )}
                </span>
              </button>

              <p className="text-[11px] text-slate-400 text-center mt-2 font-mono">
                Powered by Cloudflare Workers AI & Google Gemini • Direct PBR Synthesis
              </p>
            </div>
          </div>

          {/* Right Panel: Live Viewport, Render Canvas & Version History (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-7 bg-[#050816] flex flex-col justify-between">
            <div>
              {/* Viewport Top Bar & Display Toggles */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono uppercase text-slate-400">Display:</span>
                  <div className="flex items-center bg-[#090e28] border border-violet-900/40 p-1 rounded-lg text-xs">
                    <button
                      type="button"
                      onClick={() => setCompareMode("slider")}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer font-medium ${
                        compareMode === "slider" ? "bg-violet-700 text-white" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Interactive Split
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompareMode("sideBySide")}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer font-medium ${
                        compareMode === "sideBySide" ? "bg-violet-700 text-white" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Side by Side
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompareMode("renderOnly")}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer font-medium ${
                        compareMode === "renderOnly" ? "bg-violet-700 text-white" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Render Only
                    </button>
                  </div>

                  {currentRender && (
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono border ${
                      renderProvider === "Cloudflare Workers AI"
                        ? "bg-amber-950/60 border-amber-600/40 text-amber-300"
                        : "bg-violet-950/60 border-violet-600/40 text-violet-300"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${renderProvider === "Cloudflare Workers AI" ? "bg-amber-400" : "bg-violet-400"} animate-pulse`} />
                      <span>{renderProvider}</span>
                      <span className="opacity-70 text-[9px]">({renderModel})</span>
                    </span>
                  )}
                </div>

                {currentRender && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownload(currentRender, `${sketchName}-photoreal.png`)}
                      className="px-3 py-1.5 rounded-lg bg-violet-950 hover:bg-violet-900 text-violet-200 text-xs font-medium border border-violet-700/50 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      <span>Download PNG</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Main Canvas Viewport Area */}
              <div className="relative rounded-2xl border border-violet-900/40 bg-[#070b1e] min-h-[380px] sm:min-h-[440px] flex items-center justify-center p-4 overflow-hidden shadow-2xl">
                {/* Background Studio Grid & Flare */}
                <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
                <div className="absolute inset-0 bg-radial-gradient opacity-60 pointer-events-none" />

                {/* Loading State Overlay */}
                {isGenerating && (
                  <div className="absolute inset-0 z-30 bg-[#070b1e]/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 p-0.5 mb-4 shadow-xl shadow-violet-950 animate-pulse">
                      <div className="w-full h-full bg-[#070b1e] rounded-[14px] flex items-center justify-center">
                        <svg className="w-8 h-8 text-violet-300 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-white mb-1">
                      Generating Photorealistic Eyewear
                    </h4>
                    <p className="text-xs text-violet-300 font-mono mb-2">
                      {generationProgress || "Calling Gemini 3.1 Flash Image..."}
                    </p>
                    <p className="text-[11px] text-slate-400 max-w-sm">
                      Synthesizing {material} in {colour} ({finish}) with {lensTint} optical lenses.
                    </p>
                  </div>
                )}

                {/* Error Banner Overlay */}
                {generationError && (
                  <div className="absolute inset-0 z-30 bg-[#070b1e]/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
                    <div className="w-12 h-12 rounded-full bg-rose-600/20 border border-rose-500/50 flex items-center justify-center text-rose-400 mb-3">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h4 className="text-base font-bold text-white mb-1">{generationError.message}</h4>
                    <p className="text-xs text-rose-300/90 font-mono max-w-md mb-2">{generationError.code}</p>
                    <p className="text-xs text-slate-300 max-w-md leading-relaxed mb-6">
                      {generationError.details}
                    </p>

                    {(generationError.code === "MISSING_API_KEY" || generationError.code === "MISSING_API_CREDENTIALS") && (
                      <div className="text-[11px] font-mono bg-[#030612] border border-violet-900/50 p-3 rounded-lg text-slate-300 max-w-md text-left mb-4">
                        <p className="text-violet-400 mb-1 font-semibold">How to configure your API credentials:</p>
                        <p className="text-slate-400">1. Create a <code className="text-violet-300">.env.local</code> file in project root.</p>
                        <p className="text-slate-400">2. Add Cloudflare: <code className="text-amber-400">CLOUDFLARE_ACCOUNT_ID=...</code> and <code className="text-amber-400">CLOUDFLARE_API_TOKEN=...</code></p>
                        <p className="text-slate-400">3. Or Gemini: <code className="text-emerald-400">GEMINI_API_KEY=...</code></p>
                        <p className="text-slate-400">4. Restart server or reload page.</p>
                      </div>
                    )}

                    {generationError.code === "CLOUDFLARE_MODEL_RESTRICTED" && (
                      <div className="text-[11px] font-mono bg-[#030612] border border-amber-900/50 p-3 rounded-lg text-slate-300 max-w-md text-left mb-4">
                        <p className="text-amber-400 mb-1 font-semibold">Cloudflare Workers AI Account Access:</p>
                        <p className="text-slate-400 leading-relaxed mb-1">
                          Model <code className="text-amber-300">@cf/runwayml/stable-diffusion-v1-5-img2img</code> requires account authorization or a Cloudflare Workers Paid plan.
                        </p>
                        <p className="text-slate-400 leading-relaxed">
                          The system automatically falls back to other available Cloudflare models or Google Gemini.
                        </p>
                      </div>
                    )}

                    {(generationError.code === "FREE_TIER_IMAGE_QUOTA_ZERO" || generationError.code === "QUOTA_EXCEEDED") && (
                      <div className="text-[11px] font-mono bg-[#030612] border border-amber-900/50 p-3 rounded-lg text-slate-300 max-w-md text-left mb-4">
                        <p className="text-amber-400 mb-1 font-semibold">Google Gemini Free Tier Notice:</p>
                        <p className="text-slate-400 leading-relaxed mb-2">
                          Google allocates a quota limit of 0 for native image-generation models (gemini-3.1-flash-image) on Free Tier projects.
                        </p>
                        <a
                          href="https://aistudio.google.com/plan-information"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-100 underline font-sans font-medium"
                        >
                          <span>Enable Pay-as-you-go in Google AI Studio</span>
                          <span>→</span>
                        </a>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleGenerate}
                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-950 transition-colors cursor-pointer"
                      >
                        Try Again
                      </button>
                      <button
                        type="button"
                        onClick={() => setGenerationError(null)}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                )}

                {/* Display Mode 1: Interactive Split Slider (When Render Exists) */}
                {currentRender && compareMode === "slider" && (
                  <div className="relative w-full h-[360px] sm:h-[420px] select-none overflow-hidden rounded-xl bg-[#040714] flex items-center justify-center">
                    {/* Background: Photoreal AI Render */}
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <img
                        src={currentRender}
                        alt="Generated Photoreal Eyewear"
                        className="max-h-full max-w-full object-contain drop-shadow-2xl"
                      />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-violet-950/85 border border-violet-500/40 text-[10px] font-mono text-violet-300 backdrop-blur-md flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        AI Render • {renderProvider}
                      </span>
                    </div>

                    {/* Foreground: Original Sketch (Clipped by slider position) */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <div className="absolute inset-0 w-full min-w-[500px] h-full flex items-center justify-center p-4 bg-[#0a0f28] border-r-2 border-violet-400 shadow-2xl">
                        <img
                          src={currentSketch}
                          alt="Original Sketch"
                          className="max-h-full max-w-full object-contain filter invert contrast-125"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-700 text-[10px] font-mono text-slate-300 backdrop-blur-md">
                          Input Sketch
                        </span>
                      </div>
                    </div>

                    {/* Split Line & Handle */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-300 via-fuchsia-400 to-indigo-400 pointer-events-none z-10"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-violet-600 border-2 border-white shadow-lg flex items-center justify-center text-white">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
                        </svg>
                      </div>
                    </div>

                    {/* Accessible Range Input */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      aria-label="Compare original sketch and generated result"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                    />
                  </div>
                )}

                {/* Display Mode 2: Side by Side (When Render Exists) */}
                {currentRender && compareMode === "sideBySide" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full h-full p-2">
                    {/* Sketch Card */}
                    <div className="rounded-xl border border-violet-900/40 bg-[#0a0f28] p-3 flex flex-col items-center justify-between min-h-[300px]">
                      <span className="text-[10px] font-mono text-slate-400 self-start">INPUT SKETCH</span>
                      <div className="flex-1 flex items-center justify-center p-2">
                        <img
                          src={currentSketch}
                          alt="Input Sketch"
                          className="max-h-56 max-w-full object-contain filter invert"
                        />
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">Reference Silhouette</span>
                    </div>

                    {/* Render Card */}
                    <div className="rounded-xl border border-violet-500/40 bg-[#040714] p-3 flex flex-col items-center justify-between min-h-[300px] shadow-lg shadow-violet-950/50">
                      <div className="flex items-center justify-between w-full text-[10px] font-mono">
                        <span className="text-violet-300 font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {renderProvider.toUpperCase()} RENDER
                        </span>
                        <span className="text-slate-400">{renderModel}</span>
                      </div>
                      <div className="flex-1 flex items-center justify-center p-2">
                        <img
                          src={currentRender}
                          alt="Photoreal AI Render"
                          className="max-h-56 max-w-full object-contain drop-shadow-xl"
                        />
                      </div>
                      <span className="text-[10px] text-violet-400 font-mono">
                        {material} • {colour} • {finish}
                      </span>
                    </div>
                  </div>
                )}

                {/* Display Mode 3: Render Only */}
                {currentRender && compareMode === "renderOnly" && (
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <img
                      src={currentRender}
                      alt="Photoreal AI Render"
                      className="max-h-[380px] max-w-full object-contain drop-shadow-2xl"
                    />
                  </div>
                )}

                {/* State: No Render Yet (Initial State / Sketch View) */}
                {!currentRender && !isGenerating && (
                  <div className="flex flex-col items-center justify-center text-center p-6">
                    {currentSketch ? (
                      <div className="space-y-4">
                        <div className="max-w-md mx-auto p-4 rounded-xl bg-white/5 border border-violet-900/40 backdrop-blur">
                          <img
                            src={currentSketch}
                            alt="Selected Sketch"
                            className="max-h-52 max-w-full mx-auto object-contain filter invert opacity-90"
                          />
                        </div>
                        <div className="max-w-sm mx-auto">
                          <p className="text-sm font-semibold text-white mb-1">
                            Ready to Synthesize: {sketchName}
                          </p>
                          <p className="text-xs text-slate-400 leading-relaxed mb-4">
                            Selected: <strong className="text-violet-300">{material}</strong> in{" "}
                            <strong className="text-violet-300">{colour}</strong> with{" "}
                            <strong className="text-violet-300">{lensTint}</strong> lenses.
                          </p>
                          <button
                            type="button"
                            onClick={handleGenerate}
                            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-violet-950 transition-all cursor-pointer"
                          >
                            Click &quot;Generate Photoreal Design&quot; to Render
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="w-16 h-16 rounded-2xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center mx-auto text-violet-400">
                          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" />
                          </svg>
                        </div>
                        <p className="text-sm font-semibold text-white">No Sketch Uploaded</p>
                        <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                          Please upload your eyewear concept drawing or choose one of the preset sketches to start.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Version History & Quick Iterations Strip */}
              {history.length > 0 && (
                <div className="mt-4 pt-3 border-t border-violet-900/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-semibold text-slate-300">
                      Generated Iterations ({history.length})
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      Click version to inspect
                    </span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {history.map((ver) => (
                      <button
                        key={ver.id}
                        type="button"
                        onClick={() => {
                          setCurrentRender(ver.imageUrl);
                          setMaterial(ver.material);
                          setColour(ver.colour);
                          setFinish(ver.finish);
                          setLensTint(ver.lensTint);
                          setRenderModel(ver.modelUsed);
                          setRenderProvider(ver.provider || (ver.modelUsed.includes("@cf") ? "Cloudflare Workers AI" : "Google Gemini"));
                          setActiveVersionId(ver.id);
                        }}
                        className={`flex items-center gap-2 p-1.5 pr-3 rounded-lg border text-left shrink-0 transition-all cursor-pointer ${
                          activeVersionId === ver.id
                            ? "bg-violet-900/60 border-violet-400 text-white ring-1 ring-violet-400"
                            : "bg-[#070b1e] border-violet-900/40 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        <img
                          src={ver.imageUrl}
                          alt={`Version ${ver.versionNumber}`}
                          className="w-8 h-8 rounded object-cover bg-black"
                        />
                        <div>
                          <p className="text-[11px] font-bold">Version #{ver.versionNumber}</p>
                          <p className="text-[9px] text-amber-300 truncate max-w-[90px]">
                            {ver.provider || "Cloudflare AI"}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Save to Vault Bar */}
            {currentRender && (
              <div className="mt-4 pt-4 border-t border-violet-900/30 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#080d26] p-3 rounded-xl border border-violet-900/40">
                <div className="w-full sm:w-auto flex-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={designTitleInput}
                    onChange={(e) => setDesignTitleInput(e.target.value)}
                    placeholder="Design Name (e.g., Aethelgard Obsidian Sun)"
                    className="w-full px-3 py-1.5 rounded-lg bg-[#050816] border border-violet-900/60 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  {saveSuccessMsg && (
                    <span className="text-xs text-emerald-400 font-mono animate-fade-in">
                      ✓ {saveSuccessMsg}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleSaveToVault}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    <span>Save to Design Vault</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============================================================================== */}
      {/* PHASE 4: MY DESIGNS VAULT (Real Persistence via Supabase / IndexedDB) */}
      {/* ============================================================================== */}
      <div id="my-designs" className="pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-400 uppercase tracking-wider mb-1">
              <span>Verified Persistent Vault</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              My Designs & Concept Vault
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono">
              {savedDesigns.length} {savedDesigns.length === 1 ? "design" : "designs"} stored
            </span>
            <button
              type="button"
              onClick={refreshSavedDesigns}
              className="text-xs font-mono text-violet-300 hover:text-violet-100 flex items-center gap-1 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {savedDesigns.length === 0 ? (
          /* Empty Vault State */
          <div className="rounded-2xl p-10 bg-[#080d24] border border-violet-900/30 text-center flex flex-col items-center justify-center shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400 mb-4">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h4 className="text-base font-bold text-white mb-1">Your Design Vault is Empty</h4>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed mb-6">
              When you generate photorealistic eyewear designs in the studio above, click &quot;Save to Design Vault&quot;
              to store your sketch, materials, and 4K renders permanently.
            </p>
            <a
              href="#studio"
              className="px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition-colors"
            >
              Start Your First Design
            </a>
          </div>
        ) : (
          /* Real Stored Designs Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedDesigns.map((design) => (
              <div
                key={design.id}
                className="group rounded-2xl p-5 bg-[#080d24] border border-violet-900/30 hover:border-violet-600/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-violet-950 text-violet-300 border border-violet-800/40">
                        {design.storageSource === "supabase" ? "Supabase Cloud" : "IndexedDB Local"}
                      </span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#090e28] text-amber-300 border border-amber-800/40">
                        {design.provider || (design.modelVersion?.includes("@cf") ? "Cloudflare AI" : "Gemini")}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {new Date(design.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Thumbnail Container */}
                  <div className="h-44 rounded-xl bg-[#040714] border border-violet-950 flex items-center justify-center p-3 mb-4 relative overflow-hidden group-hover:border-violet-800/40 transition-colors">
                    <img
                      src={design.generatedImage}
                      alt={design.name}
                      className="max-h-full max-w-full object-contain drop-shadow-xl"
                    />
                  </div>

                  <h4 className="text-base font-bold text-white mb-1 truncate">{design.name}</h4>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4 text-[10px] font-mono text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-violet-950/60 border border-violet-900/50">
                      {design.material}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-violet-950/60 border border-violet-900/50">
                      {design.frameColour}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-violet-950/60 border border-violet-900/50">
                      {design.finish}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-violet-950/60 border border-violet-900/50">
                      {design.lensTint}
                    </span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-violet-900/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleLoadSavedDesign(design)}
                      className="text-violet-400 hover:text-violet-200 font-semibold cursor-pointer"
                    >
                      Open in Studio
                    </button>
                    <span className="text-slate-600">•</span>
                    <button
                      type="button"
                      onClick={() => setInspectDesign(design)}
                      className="text-slate-400 hover:text-slate-200 cursor-pointer"
                    >
                      Compare
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleDownload(design.generatedImage, `${design.name}.png`)}
                      className="text-slate-400 hover:text-white cursor-pointer"
                      title="Download PNG"
                      aria-label={`Download ${design.name}`}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDesign(design.id, design.name)}
                      className="text-rose-400 hover:text-rose-300 cursor-pointer"
                      title="Delete Design"
                      aria-label={`Delete ${design.name}`}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal: Compare Stored Design (Sketch vs Render) */}
      {inspectDesign && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="rounded-2xl border border-violet-800/50 bg-[#070b1e] w-full max-w-4xl p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-violet-900/40">
              <div>
                <h3 className="text-lg font-bold text-white">{inspectDesign.name}</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {inspectDesign.material} • {inspectDesign.frameColour} • {inspectDesign.finish} • {inspectDesign.lensTint}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectDesign(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-violet-900/30 cursor-pointer"
                aria-label="Close comparison modal"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="rounded-xl bg-[#040714] border border-violet-950 p-3 flex flex-col items-center">
                <span className="text-[10px] font-mono text-slate-400 self-start mb-2">ORIGINAL SKETCH</span>
                <div className="h-60 flex items-center justify-center w-full">
                  <img
                    src={inspectDesign.originalSketch}
                    alt="Original Sketch"
                    className="max-h-full max-w-full object-contain filter invert"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#040714] border border-violet-950 p-3 flex flex-col items-center">
                <span className="text-[10px] font-mono text-violet-400 self-start mb-2">GENERATED PHOTOREAL</span>
                <div className="h-60 flex items-center justify-center w-full">
                  <img
                    src={inspectDesign.generatedImage}
                    alt="Generated Render"
                    className="max-h-full max-w-full object-contain drop-shadow-xl"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  handleLoadSavedDesign(inspectDesign);
                  setInspectDesign(null);
                }}
                className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold cursor-pointer"
              >
                Load into Active Studio
              </button>
              <button
                type="button"
                onClick={() => handleDownload(inspectDesign.generatedImage, `${inspectDesign.name}.png`)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
              >
                Download Render PNG
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
