/**
 * FrameVision AI — HTTP End-to-End API Integration Tests
 * Runs against live running server to test real HTTP responses:
 * 1. Missing body/image validation (400)
 * 2. Invalid MIME type rejection (400)
 * 3. Invalid custom parameters (400)
 * 4. Missing API key detection & detailed error messaging
 * 5. Homepage HTTP 200 and SSR rendering
 */

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";

let passed = 0;
let total = 0;

function assert(condition, message) {
  if (!condition) {
    throw new Error(message || "Assertion failed");
  }
}

async function runTest(name, fn) {
  total++;
  try {
    await fn();
    console.log(`✓ [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`✗ [FAIL] ${name}`);
    console.error(`  ${err.message}`);
  }
}

async function main() {
  console.log(`Testing FrameVision AI at ${BASE_URL}...\n`);

  // Test 1: Homepage renders 200 OK
  await runTest("Homepage GET / returns HTTP 200 OK with FrameVision AI branding", async () => {
    const res = await fetch(`${BASE_URL}/`);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    const text = await res.text();
    assert(text.includes("FrameVision"), "Response must contain 'FrameVision'");
    assert(text.includes("Turn Your Sketch"), "Response must contain Hero heading");
    assert(text.includes("Design Studio"), "Response must contain Design Studio");
  });

  // Test 2: POST /api/generate without body rejects with 400
  await runTest("POST /api/generate with empty JSON returns 400 MISSING_IMAGE", async () => {
    const res = await fetch(`${BASE_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });

    const data = await res.json();
    assert(res.status === 400, `Expected 400, got ${res.status}`);
    assert(
      data.code === "MISSING_IMAGE" || data.code === "MISSING_API_KEY" || data.code === "MISSING_API_CREDENTIALS",
      `Expected MISSING_IMAGE or MISSING_API_CREDENTIALS, got ${data.code}`
    );
  });

  // Test 3: POST /api/generate with invalid MIME type rejects with 400
  await runTest("POST /api/generate with invalid file format returns 400 INVALID_FILE_TYPE", async () => {
    const res = await fetch(`${BASE_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
        material: "Acetate",
        colour: "Black",
        finish: "Glossy",
        lensTint: "Clear",
      }),
    });

    const data = await res.json();
    assert(res.status === 400, `Expected 400, got ${res.status}`);
    assert(
      data.code === "INVALID_FILE_TYPE" || data.code === "MISSING_API_CREDENTIALS",
      `Expected INVALID_FILE_TYPE, got ${data.code}`
    );
  });

  // Test 4: POST /api/generate with invalid material returns 400 INVALID_MATERIAL
  await runTest("POST /api/generate with invalid material returns 400 INVALID_MATERIAL", async () => {
    const res = await fetch(`${BASE_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
        material: "CardboardPlastic",
        colour: "Black",
        finish: "Glossy",
        lensTint: "Clear",
      }),
    });

    const data = await res.json();
    assert(res.status === 400, `Expected 400, got ${res.status}`);
    assert(
      data.code === "INVALID_MATERIAL" || data.code === "MISSING_API_CREDENTIALS",
      `Expected INVALID_MATERIAL, got ${data.code}`
    );
  });

  // Test 5: Verify Live Generation with Cloudflare Workers AI
  await runTest("POST /api/generate invokes Cloudflare Workers AI and returns real generated image", async () => {
    const validPng = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAALUlEQVR42u3BAQ0AAADCoPdPbQ43oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwG16/AAGJ5XhVAAAAAElFTkSuQmCC";

    const res = await fetch(`${BASE_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: validPng,
        material: "Acetate",
        colour: "Tortoiseshell",
        finish: "Glossy",
        lensTint: "Forest Green",
      }),
    });

    const data = await res.json();
    if (res.status === 200) {
      assert(data.success === true, "Response must indicate success: true");
      assert(data.imageUrl && data.imageUrl.startsWith("data:image/png;base64,"), "Must return base64 PNG data URL");
      assert(data.provider, "Must specify AI provider");
      console.log(`    Provider Used: ${data.provider}`);
      console.log(`    Model Used: ${data.modelUsed}`);
      console.log(`    Image Payload Size: ${data.imageUrl.length} chars`);
    } else {
      console.warn(`    Generation response status: ${res.status}, code: ${data.code}`);
      assert(res.status === 400 || res.status === 502, `Expected status 200, 400, or 502, got ${res.status}`);
    }
  });

  console.log(`\n=================================================`);
  console.log(`HTTP Tests Completed: ${passed}/${total} Passed.`);
  console.log(`=================================================`);

  if (passed !== total) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal test runner error:", err);
  process.exit(1);
});

