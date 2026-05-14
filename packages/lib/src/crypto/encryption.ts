import crypto from "node:crypto";

/**
 * Symmetric encryption using AES-256-CBC
 *
 * @param text - Plain text to encrypt
 * @param key - 32-byte encryption key (for AES-256)
 * @returns Encrypted text in format "{iv}:{ciphertext}" (hex-encoded)
 */
export function symmetricEncrypt(text: string, key: string): string {
  const iv = crypto.randomBytes(16); // 16 bytes for AES block size
  const cipher = crypto.createCipheriv("aes256", Buffer.from(key), iv);

  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  return `${iv.toString("hex")}:${encrypted}`;
}

/**
 * Symmetric decryption using AES-256-CBC
 *
 * @param text - Encrypted text in format "{iv}:{ciphertext}" (hex-encoded)
 * @param key - 32-byte encryption key (for AES-256)
 * @returns Decrypted plain text
 */
export function symmetricDecrypt(text: string, key: string): string {
  const [ivHex, encryptedHex] = text.split(":");
  if (!ivHex || !encryptedHex) {
    throw new Error("Invalid encrypted text format");
  }
  const iv = Buffer.from(ivHex, "hex");
  const decipher = crypto.createDecipheriv("aes256", Buffer.from(key), iv);

  let decrypted = decipher.update(encryptedHex, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
}
