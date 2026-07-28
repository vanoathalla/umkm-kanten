import { supabase } from "@/lib/supabase";

const BUCKET = "umkm-images";
const MAX_SIZE_BYTES = 1 * 1024 * 1024; // 1 MB target

/**
 * Load a File/Blob into an HTMLImageElement.
 */
function loadImage(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Gagal memuat gambar"));
    img.src = URL.createObjectURL(file);
  });
}

/**
 * Compress an image file to ≤ MAX_SIZE_BYTES using the Canvas API.
 * Strategy:
 *   1. Draw image on a canvas
 *   2. Export as WebP starting at quality 0.8
 *   3. If still > 1 MB, reduce quality by 0.05 (min 0.3)
 *   4. If quality already at min, scale dimensions down by 10%
 *   5. Repeat until under target or bail out
 */
async function compressImage(file: File): Promise<File> {
  // Skip if already under limit
  if (file.size <= MAX_SIZE_BYTES) return file;

  const img = await loadImage(file);

  let width = img.naturalWidth;
  let height = img.naturalHeight;
  let quality = 0.8;
  const MIN_QUALITY = 0.3;
  const MAX_ITERATIONS = 20;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;

  let blob: Blob | null = null;

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    canvas.width = Math.round(width);
    canvas.height = Math.round(height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality)
    );

    if (blob && blob.size <= MAX_SIZE_BYTES) break;

    // Reduce quality first
    if (quality > MIN_QUALITY) {
      quality = Math.max(quality - 0.05, MIN_QUALITY);
    } else {
      // Quality already at min → scale dimensions down
      width *= 0.9;
      height *= 0.9;
    }
  }

  // Release object URL
  URL.revokeObjectURL(img.src);

  if (!blob) throw new Error("Gagal mengompresi gambar");

  // Return as a new File with .webp extension
  const compressedName = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return new File([blob], compressedName, { type: "image/webp" });
}

/**
 * Upload file ke Supabase Storage bucket "umkm-images".
 * Gambar otomatis dikompresi ke ≤ 1 MB sebelum diupload.
 * Returns public URL atau throws error.
 */
export async function uploadImage(file: File, folder: string): Promise<string> {
  // Auto-compress before uploading
  const compressed = await compressImage(file);

  const filename = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(filename, compressed, { upsert: true, contentType: compressed.type });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
  return data.publicUrl;
}
