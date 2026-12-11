import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FrameVision AI – Sketch-to-Photoreal Eyewear Renderer",
  description:
    "Turn your hand-drawn eyewear sketches into photorealistic 3D designs using generative AI. Premium generative design tool for optical designers, artisans, and frame creators.",
  keywords: [
    "eyewear design",
    "sketch to 3d",
    "photoreal renderer",
    "generative AI",
    "glasses CAD",
    "FrameVision AI",
  ],
  authors: [{ name: "FrameVision AI Team" }],
  openGraph: {
    title: "FrameVision AI – Sketch-to-Photoreal Eyewear Renderer",
    description:
      "Transform hand-drawn eyewear sketches into photorealistic designs with cutting-edge generative AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#040714] text-slate-100 antialiased selection:bg-violet-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
