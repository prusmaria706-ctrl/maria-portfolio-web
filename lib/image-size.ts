import { cacheLife } from "next/cache";
import { open } from "node:fs/promises";
import path from "node:path";

export type ImageSize = { width: number; height: number };

/** Розміри зображення з `public/` за його адресою: потрібні `next/image`, щоб не обрізати й не стрибав макет. */
export async function getPublicImageSize(src: string): Promise<ImageSize | null> {
  "use cache";
  if (process.env.NODE_ENV === "development") cacheLife("seconds");
  else cacheLife("hours");
  if (!src.startsWith("/images/") || src.includes("..")) return null;
  const file = await open(path.join(process.cwd(), "public", src)).catch(
    () => null,
  );
  if (!file) return null;
  try {
    const { buffer } = await file.read(Buffer.alloc(64 * 1024), 0, 64 * 1024, 0);
    return readSize(buffer);
  } finally {
    await file.close();
  }
}

function readSize(b: Buffer): ImageSize | null {
  // PNG
  if (b.toString("latin1", 1, 4) === "PNG") {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  // WebP
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") {
    const kind = b.toString("latin1", 12, 16);
    if (kind === "VP8 ") {
      return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    }
    if (kind === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (kind === "VP8X") {
      return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    }
  }
  // JPEG
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}
