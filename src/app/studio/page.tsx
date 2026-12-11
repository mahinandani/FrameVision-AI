"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import StudioPreview from "@/components/StudioPreview";
import Footer from "@/components/Footer";

export default function StudioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#040714] text-slate-100 relative selection:bg-violet-600 selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Studio Page */}
      <main className="flex-1 pt-12">
        <StudioPreview />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

