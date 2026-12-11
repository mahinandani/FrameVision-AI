export type FrameMaterial = "Acetate" | "Metal" | "Titanium";

export type FrameColour =
  | "Black"
  | "Silver"
  | "Gold"
  | "Brown"
  | "Transparent"
  | "Tortoiseshell";

export type FrameFinish = "Matte" | "Glossy" | "Transparent";

export type LensTint =
  | "Clear"
  | "Forest Green"
  | "Midnight Blue"
  | "Liquid Silver";

export interface DesignConfig {
  material: FrameMaterial;
  colour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
}

export interface DesignRecord {
  id: string;
  name: string;
  originalSketch: string; // Base64 data URL or remote storage URL
  generatedImage: string; // Base64 data URL or remote storage URL
  material: FrameMaterial;
  frameColour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
  createdAt: string; // ISO 8601 timestamp
  storageSource: "supabase" | "indexeddb";
  modelVersion?: string;
  provider?: "Cloudflare Workers AI" | "Google Gemini" | string;
}

export interface GenerationRequest {
  image: string; // base64 or data URL
  mimeType: string;
  material: FrameMaterial;
  colour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
  designName?: string;
}

export interface GenerationResponse {
  success: boolean;
  imageUrl?: string;
  modelUsed?: string;
  provider?: "Cloudflare Workers AI" | "Google Gemini" | string;
  prompt?: string;
  error?: string;
  code?: string;
  details?: string;
}

