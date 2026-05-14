/**
 * Image processing utilities
 * Note: This is a basic implementation. For production, integrate with Sharp or similar
 */

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface ImageProcessingOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  format?: "jpeg" | "png" | "webp";
}

/**
 * Check if file is a valid image type
 */
export function isValidImageType(mimeType: string): boolean {
  const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  return validTypes.includes(mimeType);
}

/**
 * Check if file size is within limits
 */
export function isValidImageSize(sizeInBytes: number, maxSizeInMB = 5): boolean {
  const maxBytes = maxSizeInMB * 1024 * 1024;
  return sizeInBytes <= maxBytes;
}

/**
 * Generate image filename with timestamp
 */
export function generateImageFilename(originalName: string, userId?: string): string {
  const timestamp = Date.now();
  const extension = originalName.split(".").pop()?.toLowerCase() || "jpg";
  const prefix = userId ? `${userId}_` : "";
  return `${prefix}${timestamp}.${extension}`;
}

/**
 * Validate image dimensions from base64 data URL (browser only)
 */
export function getImageDimensionsFromDataUrl(dataUrl: string): Promise<ImageDimensions> {
  return new Promise((resolve, reject) => {
    if (typeof (globalThis as any).window === "undefined") {
      reject(new Error("getImageDimensionsFromDataUrl only works in browser"));
      return;
    }

    const img = new (globalThis as any).Image() as {
      onload: (() => void) | null;
      onerror: (() => void) | null;
      src: string;
      width: number;
      height: number;
    };
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = dataUrl;
  });
}

/**
 * Convert File to base64 data URL (browser only)
 */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (typeof (globalThis as any).FileReader === "undefined") {
      reject(new Error("FileReader not available"));
      return;
    }

    const reader = new (globalThis as any).FileReader() as {
      onload: (() => void) | null;
      onerror: (() => void) | null;
      result: string | null;
      readAsDataURL: (f: File) => void;
    };
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read file"));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}
