# FrameVision AI — Sketch-to-Photoreal Eyewear Renderer

FrameVision AI is an end-to-end generative AI design platform that transforms hand-drawn sketches, napkin drawings, and 2D vector CAD outlines into photorealistic, studio-lit 3D eyewear product renders.

Built for optical designers, artisans, and eyewear innovators, FrameVision AI bridges raw creative concept drawings with physical material simulation—such as Italian Mazzucchelli acetate, aerospace-grade titanium, tortoiseshell patterns, and polarized optical lenses.

Live demo: https://frame-vision-ai-sage.vercel.app/
---

## Features

### 1. Real Sketch Upload & Vector Conditioning
- Support for **PNG, JPG, JPEG, and WebP** formats with drag-and-drop and manual file selection.
- Client-side validation for file types and file sizes (max 10MB limit) with clear error alerts.
- Live sketch preview with immediate replace and clear capabilities.
- Preset conceptual sketches embedded as valid PNGs for instant rendering without manual upload.
- Uploaded sketch stays available throughout generation for side-by-side verification.

### 2. Comprehensive Material & Optical Customization
- **Frame Materials**: Acetate, Metal, Titanium.
- **Frame Colours**: Black, Silver, Gold, Brown, Transparent, Tortoiseshell.
- **Finishes**: Matte (satin diffuse), Glossy (mirror specular), Transparent (clear optical refraction).
- **Lens Tints**: Clear (anti-reflective coating), Forest Green (G-15 polarized), Midnight Blue (sapphire gradient), Liquid Silver (mirrored chrome).

### 3. Dual AI Generation Engine: Cloudflare Workers AI & Google Gemini
- **Primary Provider — Cloudflare Workers AI**:
  - Secure server-side REST endpoint: `POST /api/generate`.
  - Targets `@cf/runwayml/stable-diffusion-v1-5-img2img` with `image_b64`, prompt conditioning, negative prompt, strength `0.5`, guidance `7.5`, and 20 inference steps.
  - Automatically handles binary image byte stream responses (`image/png` ArrayBuffer) and converts to high-fidelity base64 PNG data URLs.
  - Seamless fallback to active edge models like `@cf/lykon/dreamshaper-8-lcm` and `@cf/bytedance/stable-diffusion-xl-lightning` for accounts with tier-restricted models.
  - Credentials (`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`) remain strictly server-side and are never exposed to browser clients or error responses.
- **Backup Provider — Google Gemini**:
  - Powered by the official `@google/genai` SDK using `gemini-3.1-flash-image` (with automated fallback handling).
  - The Gemini API key is guarded exclusively on the server (`GEMINI_API_KEY`).
  - Active fallback if Cloudflare is not configured or encounters errors.
- **Live Provider Indicator**:
  - Clearly displays the active AI provider (e.g. `⚡ Cloudflare Workers AI` or `✦ Google Gemini`) and exact model ID across the design studio canvas, comparison slider, version history, and design vault.
  - Zero placeholder or fake SVG simulation—all outputs are verified model-generated images.

### 4. Interactive Generation Experience & Visual Comparison
- Real-time generation progress indicators and duplicate request prevention.
- **Interactive Split Slider**: Drag across the glasses to reveal the sketch morphing into the photoreal render.
- **Side-by-Side View**: Compare raw sketch and render in synchronized frames.
- **Version History**: Keep track of every iteration generated in the session with provider badges.
- **PNG Asset Export**: Download high-resolution PNG renders directly to your device.

### 5. Verified Persistence: Supabase Cloud & IndexedDB Offline Vault
- Seamless dual-mode storage layer:
  - **Supabase Cloud Vault**: When credentials are provided, designs and images persist to a Postgres database and Supabase storage bucket.
  - **IndexedDB Local Offline Vault**: When Supabase is not configured, designs automatically persist locally in the browser with virtually unlimited storage, never failing on 5MB `localStorage` limits.
- View, open, compare, download, and delete saved designs.

---

## Technology Stack

- **Framework**: [Next.js 16.4.5](https://nextjs.org/) (App Router & Turbopack)
- **UI Library**: [React 19.3.0](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **AI Providers**:
  - **Cloudflare Workers AI**: Edge GPU inference REST API (`@cf/runwayml/stable-diffusion-v1-5-img2img`, `@cf/lykon/dreamshaper-8-lcm`, `@cf/bytedance/stable-diffusion-xl-lightning`)
  - **Google Gemini**: Official SDK [`@google/genai`](https://www.npmjs.com/package/@google/genai) (`gemini-3.1-flash-image`)
- **Database & Storage**: [Supabase](https://supabase.com/) (`@supabase/supabase-js`) & Browser [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- **Language**: TypeScript 5

---

## Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/framevision-ai.git
   cd framevision-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory by copying the example:
   ```bash
   cp .env.example .env.local
   ```

---

## Environment Variables

| Variable | Required | Description |
| :--- | :---: | :--- |
| `CLOUDFLARE_ACCOUNT_ID` | **Yes (Primary)** | Your Cloudflare 32-character Account ID from Cloudflare Dashboard. |
| `CLOUDFLARE_API_TOKEN` | **Yes (Primary)** | Cloudflare API Token with Workers AI read/run permissions. |
| `GEMINI_API_KEY` | *Backup* | Server-side API key for Google Gemini image generation. |
| `NEXT_PUBLIC_SUPABASE_URL` | *Optional* | Your Supabase project URL (e.g., `https://xyz.supabase.co`). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | *Optional* | Your Supabase public anonymous key. |

---

## Cloudflare Workers AI Configuration (Primary)

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages -> Overview** and copy your **Account ID** from the right-hand panel.
3. Navigate to **My Profile -> API Tokens -> Create Token**. Select the **Workers AI** permission (or create custom token with `Account -> Workers AI -> Edit`).
4. In your `.env.local` file, add:
   ```env
   CLOUDFLARE_ACCOUNT_ID=your_32_character_account_id
   CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
   ```
5. Restart your development server. All generation requests will route to Cloudflare Workers AI first.
   > **Note on Model Availability**: If your Cloudflare account tier does not have access to `@cf/runwayml/stable-diffusion-v1-5-img2img` (e.g., error code 5018 / requires Workers Paid tier), FrameVision AI automatically transitions to accessible edge models like `@cf/lykon/dreamshaper-8-lcm` and `@cf/bytedance/stable-diffusion-xl-lightning`, or falls back to Gemini.

---

## Gemini API Configuration (Backup)

1. Visit [Google AI Studio](https://aistudio.google.com/apikey) and generate a new Gemini API Key.
2. In your `.env.local` file, add:
   ```env
   GEMINI_API_KEY=AIzaSy...your_actual_key_here
   ```
3. When Cloudflare is not configured or all Cloudflare models encounter limitations, FrameVision AI seamlessly falls back to Gemini.

---

## Supabase Configuration (Optional Cloud Persistence)

If you wish to store designs in the cloud rather than local IndexedDB:

1. Create a project at [Supabase](https://supabase.com).
2. Run the SQL migration script located at `supabase/schema.sql` in the Supabase SQL Editor.
3. In the Supabase Dashboard, navigate to **Storage -> Buckets** and create a public bucket named `eyewear-designs`.
4. Copy your project URL and public anon key into `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```
5. If omitted, FrameVision AI automatically operates in offline mode using the browser's IndexedDB vault.

---

## How to Run Locally

### Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Run
```bash
npm run build
npm run start
```

---

## Testing Instructions

FrameVision AI includes automated unit tests and end-to-end HTTP integration tests.

### Run Unit Tests
```bash
npm test
```
Validates customization enums, data URI parsing, and file limit parameters.

### Run End-to-End API Tests
Make sure the server is running on port 3000 (`npm run dev` or `npm run start`), then run:
```bash
npm run test:e2e
```
Validates:
1. Homepage HTTP 200 and SSR rendering.
2. Missing payload rejection (400 MISSING_IMAGE).
3. Invalid MIME format rejection (400 INVALID_FILE_TYPE).
4. Invalid customization parameters rejection (400 INVALID_MATERIAL).
5. Live generation with Cloudflare Workers AI returning real generated PNG image bytes.

---

## Deployment Instructions

### Deploy to Vercel
1. Push your code to a GitHub/GitLab repository.
2. Import the project into the [Vercel Dashboard](https://vercel.com/new).
3. In the **Environment Variables** section, add:
   - `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`
   - `GEMINI_API_KEY`
   - (Optional) `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy! Next.js 16 App Router will automatically compile static and server-rendered routes with Turbopack.

---

## Known Limitations

1. **Cloudflare Model Tiers**: The `@cf/runwayml/stable-diffusion-v1-5-img2img` endpoint may require an account upgrade (Workers Paid) on certain Cloudflare accounts. FrameVision AI gracefully falls back to available models like `@cf/lykon/dreamshaper-8-lcm` without interruption.
2. **Generative Sketch Interpretation**: Generative AI translates 2D pencil strokes into realistic 3D volume. While frame silhouettes and curvature are closely preserved, fine micro-details (e.g. custom hand-engraved filigree on temple cores) may be creatively re-interpreted by the diffusion model.
3. **File Size Limit**: Uploads are capped at 10MB to maintain responsive generation speeds and prevent memory bottlenecks.
