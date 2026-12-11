import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import sharp from "sharp";
import {
  FrameColour,
  FrameFinish,
  FrameMaterial,
  LensTint,
} from "@/types/design";

// Maximum upload size: 10MB
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

// Allowed image MIME types
const ALLOWED_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
];

const VALID_MATERIALS: FrameMaterial[] = ["Acetate", "Metal", "Titanium"];
const VALID_COLOURS: FrameColour[] = [
  "Black",
  "Silver",
  "Gold",
  "Brown",
  "Transparent",
  "Tortoiseshell",
];
const VALID_FINISHES: FrameFinish[] = ["Matte", "Glossy", "Transparent"];
const VALID_LENS_TINTS: LensTint[] = [
  "Clear",
  "Forest Green",
  "Midnight Blue",
  "Liquid Silver",
];

/**
 * Builds the prompt tailored for Cloudflare diffusion models.
 */
function buildCloudflarePrompt(params: {
  material: FrameMaterial;
  colour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
}): string {
  const { material, colour, finish, lensTint } = params;
  return `commercial studio product photograph of luxury eyewear spectacles, ${colour} ${material} frames with ${finish} finish, ${lensTint} optical lenses, professional 85mm macro lens, softbox studio lighting, clean background, sharp focus, hyperrealistic 8k resolution, elegant product design`;
}

/**
 * Builds the comprehensive prompt for Gemini multimodal reasoning.
 */
function buildGeminiEyewearPrompt(params: {
  material: FrameMaterial;
  colour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
}): string {
  const { material, colour, finish, lensTint } = params;

  return `You are a world-class luxury eyewear designer, master optician, and commercial product photographer.
Look closely at the uploaded reference image, which contains a hand-drawn sketch or 2D CAD design of eyeglasses or sunglasses.

Your task is to transform this exact sketch into a photorealistic, studio-lit commercial product photograph of the finished eyewear.

CRITICAL DESIGN & MANUFACTURING SPECIFICATIONS:
1. GEOMETRY & SILHOUETTE PRESERVATION:
   - Use the uploaded sketch as the primary geometric reference.
   - Maintain the overall frame silhouette, rim outline, bridge arch, lens proportions, and temple angles as closely as possible.
   - Note: While preserving key proportions, interpret the 2D lines into a three-dimensional physical product with realistic thickness and bevels.

2. MATERIAL & FINISH:
   - Frame Material: ${material}
     * If Acetate: Show rich organic depth, high-grade cellulose acetate with smooth hand-polished bevels.
     * If Metal: Show precision metalwork, crisp rim channels, and subtle micro-screws at the hinges.
     * If Titanium: Show ultra-lightweight aerospace-grade titanium with sleek structural chamfers.
   - Frame Colour: ${colour}
     * If Tortoiseshell: Rich amber, honey, and dark espresso mottled organic pattern.
     * If Transparent: Crystal-clear translucent luster showing internal temple core wire.
     * If Gold/Silver/Black/Brown: Authentic true-to-life metallic or pigment luster.
   - Surface Finish: ${finish}
     * If Matte: Soft satin diffuse reflection with velvety texture.
     * If Glossy: Deep, lustrous mirror-like specular highlights.
     * If Transparent: Optical-grade high clarity with refraction of the background.

3. OPTICAL LENS CHARACTERISTICS:
   - Lens Tint: ${lensTint}
     * If Clear: Ultra-clear optical lenses with subtle emerald or blue anti-reflective reflection coating.
     * If Forest Green: Classic rich G-15 style polarized sun tint.
     * If Midnight Blue: Deep sapphire polarized gradient sun tint.
     * If Liquid Silver: High-fashion mirrored liquid chrome reflection with anti-glare finish.
   - Render realistic specular reflections and natural refraction of light passing through the lenses.

4. STUDIO PHOTOGRAPHY & LIGHTING:
   - Professional luxury product photography shot with an 85mm macro lens.
   - Softbox rim lighting, studio key lights, and subtle ambient shadows.
   - Clean, minimalist dark gradient or studio pedestal background that accentuates the eyewear.
   - 4K resolution clarity, raytraced reflection caustics, and crisp hardware hinges.

5. CONSTRAINTS:
   - Do NOT include text, numbers, measurement callouts, dimension lines, watermarks, or human faces.
   - Do NOT include sketch lines in the final output; output solely the photorealistic physical eyewear product.`;
}

interface ProviderResult {
  success: boolean;
  imageUrl?: string;
  provider: "Cloudflare Workers AI" | "Google Gemini";
  modelUsed: string;
  error?: string;
  code?: string;
  details?: string;
}

/**
 * Cloudflare Workers AI execution pipeline.
 * Uses FLUX.2 Klein 4B (@cf/black-forest-labs/flux-2-klein-4b) for fast, high-quality image generation.
 */
async function generateWithCloudflare(params: {
  accountId: string;
  apiToken: string;
  cleanBase64: string;
  material: FrameMaterial;
  colour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
}): Promise<ProviderResult> {
  const { accountId, apiToken, cleanBase64, material, colour, finish, lensTint } = params;
  const prompt = buildCloudflarePrompt({ material, colour, finish, lensTint });
  const model = "@cf/black-forest-labs/flux-2-klein-4b";
  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`;

  try {
    // Resize uploaded sketch below 512x512, preserving aspect ratio
    const inputBuffer = Buffer.from(cleanBase64, "base64");
    const resizedBuffer = await sharp(inputBuffer)
      .resize(512, 512, {
        fit: "inside",
        withoutEnlargement: true,
      })
      .png()
      .toBuffer();

    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("width", "512");
    formData.append("height", "512");
    formData.append(
      "input_image_0",
      new Blob([resizedBuffer], { type: "image/png" }),
      "input_image_0.png"
    );

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
      },
      body: formData,
      signal: AbortSignal.timeout(60000),
    });

    const contentType = res.headers.get("content-type") || "";

    if (res.ok) {
      let base64ImageOut = "";

      if (contentType.includes("application/json")) {
        const json = await res.json();
        const rawImage =
          json?.result?.image ||
          json?.result ||
          json?.image;

        if (typeof rawImage === "string" && rawImage.trim().length > 0) {
          const match = rawImage.match(/^data:[^;]+;base64,(.+)$/);
          base64ImageOut = match ? match[1] : rawImage.trim();
        }
      } else if (
        contentType.includes("image") ||
        contentType.includes("octet-stream")
      ) {
        const arrayBuffer = await res.arrayBuffer();
        base64ImageOut = Buffer.from(arrayBuffer).toString("base64");
      } else {
        const buffer = await res.arrayBuffer();
        const text = Buffer.from(buffer).toString("utf-8");
        try {
          const json = JSON.parse(text);
          const rawImage =
            json?.result?.image ||
            json?.result ||
            json?.image;
          if (typeof rawImage === "string" && rawImage.trim().length > 0) {
            const match = rawImage.match(/^data:[^;]+;base64,(.+)$/);
            base64ImageOut = match ? match[1] : rawImage.trim();
          }
        } catch {
          base64ImageOut = Buffer.from(buffer).toString("base64");
        }
      }

      if (base64ImageOut) {
        return {
          success: true,
          imageUrl: `data:image/png;base64,${base64ImageOut}`,
          provider: "Cloudflare Workers AI",
          modelUsed: model,
        };
      }
    }

    // Handle error response with detailed quota, auth, and restriction handling
    let errorCode = "CLOUDFLARE_ERROR";
    let errorMessage = "Cloudflare Workers AI generation did not return an image.";
    let errorDetails = "";

    if (res.status === 401 || res.status === 403) {
      errorCode = "CLOUDFLARE_AUTH_ERROR";
      errorMessage =
        "Cloudflare authentication failed. Please check CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN.";
    } else if (res.status === 429) {
      errorCode = "CLOUDFLARE_QUOTA_EXCEEDED";
      errorMessage =
        "Cloudflare Workers AI quota or rate limit exceeded. Please try again later or check your Cloudflare plan.";
    }

    try {
      const errText = await res.text();
      try {
        const errJson = JSON.parse(errText);
        if (Array.isArray(errJson.errors) && errJson.errors.length > 0) {
          const firstErr = errJson.errors[0];
          const cfCode = String(firstErr.code || "");
          const cfMsg = firstErr.message || "";
          errorDetails = `[Cloudflare Error ${cfCode}] ${cfMsg}`;

          if (cfCode === "10000" || cfMsg.toLowerCase().includes("auth")) {
            errorCode = "CLOUDFLARE_AUTH_ERROR";
            errorMessage =
              "Cloudflare authentication failed. Please check CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN.";
          } else if (
            cfCode === "5018" ||
            cfMsg.toLowerCase().includes("restricted") ||
            cfMsg.toLowerCase().includes("unauthorized")
          ) {
            errorCode = "CLOUDFLARE_MODEL_RESTRICTED";
            errorMessage =
              "Cloudflare model access restricted. Please check your Cloudflare account permissions.";
          } else if (
            cfMsg.toLowerCase().includes("quota") ||
            cfMsg.toLowerCase().includes("rate limit") ||
            cfMsg.toLowerCase().includes("limit exceeded")
          ) {
            errorCode = "CLOUDFLARE_QUOTA_EXCEEDED";
            errorMessage =
              "Cloudflare Workers AI quota or rate limit exceeded.";
          }
        } else {
          errorDetails = `[Status ${res.status}] ${errText}`;
        }
      } catch {
        errorDetails = `[Status ${res.status}] ${errText}`;
      }
    } catch {
      errorDetails = `HTTP status ${res.status}`;
    }

    console.warn(`Cloudflare ${model} failed:`, errorDetails);

    return {
      success: false,
      provider: "Cloudflare Workers AI",
      modelUsed: model,
      code: errorCode,
      error: errorMessage,
      details: errorDetails,
    };
  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === "TimeoutError";
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.warn(`Cloudflare ${model} error:`, msg);

    return {
      success: false,
      provider: "Cloudflare Workers AI",
      modelUsed: model,
      code: isTimeout ? "CLOUDFLARE_TIMEOUT" : "CLOUDFLARE_ERROR",
      error: isTimeout
        ? "Cloudflare Workers AI request timed out."
        : "Failed to process image with Cloudflare Workers AI.",
      details: msg,
    };
  }
}

/**
 * Google Gemini generation pipeline (Backup Provider).
 */
async function generateWithGemini(params: {
  apiKey: string;
  cleanBase64: string;
  mimeType: string;
  material: FrameMaterial;
  colour: FrameColour;
  finish: FrameFinish;
  lensTint: LensTint;
}): Promise<ProviderResult> {
  const { apiKey, cleanBase64, mimeType, material, colour, finish, lensTint } = params;
  const prompt = buildGeminiEyewearPrompt({ material, colour, finish, lensTint });

  const ai = new GoogleGenAI({ apiKey });
  const candidateModels = ["gemini-3.1-flash-image", "gemini-3-pro-image-preview", "gemini-2.5-flash-image"];

  let lastError: Error | unknown = null;

  for (const modelName of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: mimeType,
                  data: cleanBase64,
                },
              },
              {
                text: prompt,
              },
            ],
          },
        ],
        config: {
          responseModalities: ["IMAGE"],
        },
      });

      const parts = response.candidates?.[0]?.content?.parts;
      if (parts && parts.length > 0) {
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
            const outMime = part.inlineData.mimeType || "image/png";
            return {
              success: true,
              imageUrl: `data:${outMime};base64,${part.inlineData.data}`,
              provider: "Google Gemini",
              modelUsed: modelName,
            };
          }
        }
      }

      if (response.data) {
        return {
          success: true,
          imageUrl: `data:image/png;base64,${response.data}`,
          provider: "Google Gemini",
          modelUsed: modelName,
        };
      }
    } catch (err) {
      lastError = err;
      console.warn(`Gemini model ${modelName} call failed:`, err);
    }
  }

  const errorMsg = lastError instanceof Error ? lastError.message : "Gemini did not return an image";
  return {
    success: false,
    provider: "Google Gemini",
    modelUsed: candidateModels[0],
    code: errorMsg.includes("limit: 0") ? "FREE_TIER_IMAGE_QUOTA_ZERO" : "GEMINI_ERROR",
    error: "Gemini image generation failed.",
    details: errorMsg,
  };
}

export async function POST(req: NextRequest) {
  try {
    // 1. Read Server-Side Credentials Exclusively
    const cloudflareAccountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
    const cloudflareApiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();
    const geminiApiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY)?.trim();

    const hasCloudflare = Boolean(cloudflareAccountId && cloudflareApiToken);
    const hasGemini = Boolean(geminiApiKey);

    if (!hasCloudflare && !hasGemini) {
      return NextResponse.json(
        {
          success: false,
          code: "MISSING_API_CREDENTIALS",
          error: "No AI provider credentials are configured on the server.",
          details:
            "Please configure CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (or GEMINI_API_KEY) in .env.local to enable real GenAI image generation.",
        },
        { status: 400 }
      );
    }

    // 2. Parse request payload (supports JSON base64 or FormData)
    let base64Image = "";
    let mimeType = "image/png";
    let material: FrameMaterial = "Acetate";
    let colour: FrameColour = "Black";
    let finish: FrameFinish = "Glossy";
    let lensTint: LensTint = "Clear";

    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const body = await req.json();

      if (!body.image) {
        return NextResponse.json(
          {
            success: false,
            code: "MISSING_IMAGE",
            error: "No image provided. Please upload an eyewear sketch.",
          },
          { status: 400 }
        );
      }

      const imageStr: string = body.image;
      if (imageStr.startsWith("data:")) {
        const matches = imageStr.match(/^data:([a-zA-Z0-9/+.-]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          mimeType = matches[1];
          base64Image = matches[2];
        } else {
          return NextResponse.json(
            {
              success: false,
              code: "INVALID_DATA_URL",
              error: "Invalid image data format. Expected base64 data URI.",
            },
            { status: 400 }
          );
        }
      } else {
        base64Image = imageStr;
        mimeType = body.mimeType || "image/png";
      }

      material = body.material || "Acetate";
      colour = body.colour || "Black";
      finish = body.finish || "Glossy";
      lensTint = body.lensTint || "Clear";
    } else if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("image") as File | null;

      if (!file) {
        return NextResponse.json(
          {
            success: false,
            code: "MISSING_IMAGE",
            error: "No sketch file uploaded.",
          },
          { status: 400 }
        );
      }

      mimeType = file.type;
      const arrayBuffer = await file.arrayBuffer();
      base64Image = Buffer.from(arrayBuffer).toString("base64");

      material = (formData.get("material") as FrameMaterial) || "Acetate";
      colour = (formData.get("colour") as FrameColour) || "Black";
      finish = (formData.get("finish") as FrameFinish) || "Glossy";
      lensTint = (formData.get("lensTint") as LensTint) || "Clear";
    } else {
      return NextResponse.json(
        {
          success: false,
          code: "UNSUPPORTED_MEDIA_TYPE",
          error: "Content-Type must be application/json or multipart/form-data",
        },
        { status: 415 }
      );
    }

    // 3. Validation
    if (!ALLOWED_MIME_TYPES.includes(mimeType.toLowerCase())) {
      return NextResponse.json(
        {
          success: false,
          code: "INVALID_FILE_TYPE",
          error: `Unsupported file type (${mimeType}). Only PNG, JPG, JPEG and WebP are allowed.`,
        },
        { status: 400 }
      );
    }

    const estimatedSizeBytes = (base64Image.length * 3) / 4;
    if (estimatedSizeBytes > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          code: "FILE_TOO_LARGE",
          error: "Uploaded file exceeds maximum limit of 10MB. Please use a smaller sketch image.",
        },
        { status: 400 }
      );
    }

    if (!VALID_MATERIALS.includes(material)) {
      return NextResponse.json(
        {
          success: false,
          code: "INVALID_MATERIAL",
          error: `Invalid material '${material}'. Allowed: ${VALID_MATERIALS.join(", ")}`,
        },
        { status: 400 }
      );
    }

    if (!VALID_COLOURS.includes(colour)) {
      return NextResponse.json(
        {
          success: false,
          code: "INVALID_COLOUR",
          error: `Invalid frame colour '${colour}'. Allowed: ${VALID_COLOURS.join(", ")}`,
        },
        { status: 400 }
      );
    }

    if (!VALID_FINISHES.includes(finish)) {
      return NextResponse.json(
        {
          success: false,
          code: "INVALID_FINISH",
          error: `Invalid finish '${finish}'. Allowed: ${VALID_FINISHES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    if (!VALID_LENS_TINTS.includes(lensTint)) {
      return NextResponse.json(
        {
          success: false,
          code: "INVALID_LENS_TINT",
          error: `Invalid lens tint '${lensTint}'. Allowed: ${VALID_LENS_TINTS.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // 4. Execution Pipeline: Cloudflare Primary -> Gemini Backup
    let result: ProviderResult | null = null;
    let cfError: ProviderResult | null = null;

    if (hasCloudflare && cloudflareAccountId && cloudflareApiToken) {
      const cfRes = await generateWithCloudflare({
        accountId: cloudflareAccountId,
        apiToken: cloudflareApiToken,
        cleanBase64: base64Image,
        material,
        colour,
        finish,
        lensTint,
      });

      if (cfRes.success && cfRes.imageUrl) {
        result = cfRes;
      } else {
        cfError = cfRes;
      }
    }

    // Fallback to Gemini if Cloudflare failed or wasn't configured
    if (!result && hasGemini && geminiApiKey) {
      const geminiRes = await generateWithGemini({
        apiKey: geminiApiKey,
        cleanBase64: base64Image,
        mimeType,
        material,
        colour,
        finish,
        lensTint,
      });

      if (geminiRes.success && geminiRes.imageUrl) {
        result = geminiRes;
      } else {
        // Both failed
        let details = `Cloudflare Error: ${cfError?.details || "Not configured"}. Gemini Error: ${geminiRes.details}`;
        if (cfError?.code === "CLOUDFLARE_MODEL_RESTRICTED") {
          details += " (Note: @cf/black-forest-labs/flux-2-klein-4b requires account authorization or Cloudflare Workers Paid plan).";
        }

        return NextResponse.json(
          {
            success: false,
            code: geminiRes.code || "GENERATION_FAILED",
            error: "Failed to generate photorealistic eyewear with active providers.",
            details,
          },
          { status: 502 }
        );
      }
    }

    // If Cloudflare failed and Gemini was not configured
    if (!result && cfError) {
      return NextResponse.json(
        {
          success: false,
          code: cfError.code || "CLOUDFLARE_GENERATION_FAILED",
          error: cfError.error || "Cloudflare Workers AI generation failed.",
          details: cfError.details || "The Cloudflare image model did not return image bytes.",
        },
        { status: 502 }
      );
    }

    if (!result || !result.imageUrl) {
      return NextResponse.json(
        {
          success: false,
          code: "GENERATION_UNAVAILABLE",
          error: "No AI provider could generate the eyewear render.",
          details: "Please verify server configuration in .env.local.",
        },
        { status: 502 }
      );
    }

    // 5. Successful Real Image Response
    return NextResponse.json({
      success: true,
      imageUrl: result.imageUrl,
      provider: result.provider,
      modelUsed: result.modelUsed,
      metadata: {
        material,
        colour,
        finish,
        lensTint,
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    console.error("Unhandled error in /api/generate:", err);

    return NextResponse.json(
      {
        success: false,
        code: "SERVER_ERROR",
        error: "An unexpected error occurred during generation.",
        details: message,
      },
      { status: 500 }
    );
  }
}
