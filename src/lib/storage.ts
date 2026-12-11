import { DesignRecord } from "@/types/design";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

const DB_NAME = "FrameVisionVault";
const DB_VERSION = 1;
const STORE_NAME = "designs";

// Check if Supabase client-side credentials are provided
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let supabase: SupabaseClient | null = null;
if (supabaseUrl && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (err) {
    console.warn("Failed to initialize Supabase client:", err);
  }
}

/**
 * Checks whether Supabase is active or falling back to IndexedDB.
 */
export function getStorageMode(): {
  type: "supabase" | "indexeddb";
  label: string;
  description: string;
} {
  if (supabase) {
    return {
      type: "supabase",
      label: "Supabase Cloud Vault",
      description: "Connected to Supabase database & storage",
    };
  }
  return {
    type: "indexeddb",
    label: "Local Offline Vault (IndexedDB)",
    description: "Persisted locally in your browser with full offline support",
  };
}

/**
 * Open or create IndexedDB database.
 */
function openIndexedDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB is not supported in this environment"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error || new Error("Failed to open IndexedDB"));
    };
  });
}

/**
 * Retrieve all saved designs (sorted newest first).
 */
export async function getAllDesigns(): Promise<DesignRecord[]> {
  // 1. Try Supabase if configured
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("designs")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        return data.map((item) => ({
          id: item.id,
          name: item.name,
          originalSketch: item.original_sketch,
          generatedImage: item.generated_image,
          material: item.material,
          frameColour: item.frame_colour,
          finish: item.finish,
          lensTint: item.lens_tint,
          createdAt: item.created_at,
          modelVersion: item.model_version,
          provider: item.provider || (item.model_version?.includes("@cf") ? "Cloudflare Workers AI" : "Google Gemini"),
          storageSource: "supabase",
        }));
      }
      console.warn("Supabase fetch failed, falling back to IndexedDB:", error?.message);
    } catch (err) {
      console.warn("Supabase query error, falling back to IndexedDB:", err);
    }
  }

  // 2. Fallback to IndexedDB
  try {
    const db = await openIndexedDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        const results = (request.result as DesignRecord[]) || [];
        // Sort descending by creation date
        results.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        resolve(results);
      };

      request.onerror = () => {
        reject(request.error || new Error("Failed to read designs from IndexedDB"));
      };
    });
  } catch (err) {
    console.error("IndexedDB error:", err);
    return [];
  }
}

/**
 * Save a new design record.
 */
export async function saveDesign(
  design: Omit<DesignRecord, "id" | "createdAt" | "storageSource"> & {
    id?: string;
    createdAt?: string;
  }
): Promise<DesignRecord> {
  const id = design.id || crypto.randomUUID();
  const createdAt = design.createdAt || new Date().toISOString();

  // 1. If Supabase is active, save to cloud
  if (supabase) {
    try {
      const recordToInsert = {
        id,
        name: design.name,
        original_sketch: design.originalSketch,
        generated_image: design.generatedImage,
        material: design.material,
        frame_colour: design.frameColour,
        finish: design.finish,
        lens_tint: design.lensTint,
        model_version: design.modelVersion || "@cf/runwayml/stable-diffusion-v1-5-img2img",
        provider: design.provider || "Cloudflare Workers AI",
        created_at: createdAt,
      };

      const { data, error } = await supabase
        .from("designs")
        .upsert(recordToInsert)
        .select()
        .single();

      if (!error && data) {
        return {
          id: data.id,
          name: data.name,
          originalSketch: data.original_sketch,
          generatedImage: data.generated_image,
          material: data.material,
          frameColour: data.frame_colour,
          finish: data.finish,
          lensTint: data.lens_tint,
          createdAt: data.created_at,
          modelVersion: data.model_version,
          provider: data.provider || "Cloudflare Workers AI",
          storageSource: "supabase",
        };
      }
      console.warn("Supabase upsert failed, saving to IndexedDB:", error?.message);
    } catch (err) {
      console.warn("Supabase error during save, falling back to IndexedDB:", err);
    }
  }

  // 2. Save to IndexedDB
  const fullRecord: DesignRecord = {
    id,
    name: design.name,
    originalSketch: design.originalSketch,
    generatedImage: design.generatedImage,
    material: design.material,
    frameColour: design.frameColour,
    finish: design.finish,
    lensTint: design.lensTint,
    createdAt,
    modelVersion: design.modelVersion || "@cf/runwayml/stable-diffusion-v1-5-img2img",
    provider: design.provider || (design.modelVersion?.includes("@cf") ? "Cloudflare Workers AI" : "Google Gemini"),
    storageSource: "indexeddb",
  };

  const db = await openIndexedDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(fullRecord);

    request.onsuccess = () => {
      resolve(fullRecord);
    };

    request.onerror = () => {
      reject(request.error || new Error("Failed to save design to IndexedDB"));
    };
  });
}

/**
 * Delete a design by ID.
 */
export async function deleteDesign(id: string): Promise<boolean> {
  let success = false;

  // 1. Try Supabase
  if (supabase) {
    try {
      const { error } = await supabase.from("designs").delete().eq("id", id);
      if (!error) {
        success = true;
      }
    } catch (err) {
      console.warn("Supabase delete failed:", err);
    }
  }

  // 2. Also delete from IndexedDB
  try {
    const db = await openIndexedDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(id);

      request.onsuccess = () => {
        success = true;
        resolve();
      };
      request.onerror = () => {
        reject(request.error);
      };
    });
  } catch (err) {
    console.error("IndexedDB delete error:", err);
  }

  return success;
}

/**
 * Fetch a single design by ID.
 */
export async function getDesignById(id: string): Promise<DesignRecord | null> {
  const all = await getAllDesigns();
  return all.find((d) => d.id === id) || null;
}

