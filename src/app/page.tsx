"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import StudioPreview from "@/components/StudioPreview";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollToStudio = () => {
    const studioElement = document.getElementById("studio");
    if (studioElement) {
      studioElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#040714] text-slate-100 relative selection:bg-violet-600 selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenStudio={scrollToStudio} />

      {/* Main Content Sections */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <Hero onStartDesigning={scrollToStudio} />

        {/* Visual Showcase: Interactive Sketch vs Photoreal Comparison */}
        <Showcase />

        {/* Three-Step How It Works Section */}
        <HowItWorks />

        {/* Features: AI-powered rendering, Material customization, Design history */}
        <Features />

        {/* Studio Workspace & My Designs Vault */}
        <StudioPreview />

        {/* About Project & Academic Background */}
        <About />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
