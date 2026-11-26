export async function shrinkPhoto(file: File) {
  const bitmap = await createImageBitmap(file);
  const max = 1600;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("photo");
  }
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  let quality = 0.8;
  let blob: Blob | null = null;
  while (quality >= 0.4) {
    blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (blob && blob.size <= 1_500_000) break;
    quality -= 0.15;
  }
  if (!blob || blob.size > 1_500_000) throw new Error("size");
  const base = file.name.replace(/\.\w+$/, "") || "fotka";
  return new File([blob], `${base}.jpg`, { type: "image/jpeg" });
}
