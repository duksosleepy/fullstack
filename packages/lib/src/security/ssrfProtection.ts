import dns from "node:dns/promises";
import ipaddr from "ipaddr.js";

/**
 * SSRF protection helpers for server-side URL fetching
 *
 * Use when fetching user-controlled URLs (logos, avatars, webhooks) to prevent
 * access to internal networks and cloud metadata services
 */

const BLOCKED_IP_RANGES: readonly string[] = [
  "unspecified", // 0.0.0.0/8, ::/128
  "loopback", // 127.0.0.0/8, ::1/128
  "private", // 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16
  "linkLocal", // 169.254.0.0/16, fe80::/10
  "uniqueLocal", // fc00::/7
  "carrierGradeNat", // 100.64.0.0/10 (RFC 6598)
  "reserved", // Documentation ranges (RFC 5737), etc.
  "benchmarking", // 198.18.0.0/15 (RFC 2544)
] as const;

// Cloud metadata endpoints (blocked even on self-hosted)
const CLOUD_METADATA_ENDPOINTS: string[] = [
  "169.254.169.254", // AWS/Azure/DigitalOcean/Oracle metadata
  "169.254.169.253", // Azure alternate
  "metadata.google.internal", // GCP metadata
  "metadata.google.com", // GCP alternate
];

// Hostnames blocked on hosted environments (includes metadata + localhost)
const BLOCKED_HOSTNAMES: string[] = [...CLOUD_METADATA_ENDPOINTS, "localhost"];

const ERRORS = {
  HTTPS_ONLY: "Only HTTPS URLs are allowed",
  INVALID_PROTOCOL: "Only HTTP and HTTPS protocols are allowed",
  PRIVATE_IP: "Private IP address",
  PRIVATE_IP_DNS: "Hostname resolves to private IP",
  BLOCKED_HOSTNAME: "Blocked hostname",
  INVALID_URL: "Invalid URL format",
  NON_IMAGE_DATA_URL: "Non-image data URL",
} as const;

function normalizeHostname(hostname: string): string {
  return hostname.toLowerCase().replace(/\.$/, "");
}

function stripIPv6Brackets(hostname: string): string {
  if (hostname.startsWith("[") && hostname.endsWith("]")) {
    return hostname.slice(1, -1);
  }
  return hostname;
}

export function isPrivateIP(ip: string): boolean {
  const cleanIp = stripIPv6Brackets(ip);

  if (!ipaddr.isValid(cleanIp)) {
    return true;
  }

  try {
    const addr = ipaddr.parse(cleanIp);

    if (addr.kind() === "ipv6") {
      const ipv6 = addr as ipaddr.IPv6;
      if (ipv6.isIPv4MappedAddress()) {
        const ipv4 = ipv6.toIPv4Address();
        return BLOCKED_IP_RANGES.includes(ipv4.range());
      }
    }

    return BLOCKED_IP_RANGES.includes(addr.range());
  } catch {
    return true;
  }
}

export function isBlockedHostname(hostname: string): boolean {
  const normalized = normalizeHostname(hostname);
  return BLOCKED_HOSTNAMES.includes(normalized);
}

function isCloudMetadataEndpoint(hostname: string): boolean {
  const normalized = normalizeHostname(hostname);
  return CLOUD_METADATA_ENDPOINTS.includes(normalized);
}

export interface SSRFValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Core validation logic shared by sync and async versions
 */
function validateUrlCore(urlString: string, isProduction: boolean): SSRFValidationResult | { url: URL } {
  // Data URLs with image/* are safe (no network fetch)
  if (urlString.startsWith("data:image/")) {
    return { isValid: true };
  }

  if (urlString.startsWith("data:")) {
    return { isValid: false, error: ERRORS.NON_IMAGE_DATA_URL };
  }

  let url: URL;
  try {
    url = new URL(urlString);
  } catch {
    return { isValid: false, error: ERRORS.INVALID_URL };
  }

  // Always block cloud metadata endpoints
  if (isCloudMetadataEndpoint(url.hostname)) {
    return { isValid: false, error: ERRORS.BLOCKED_HOSTNAME };
  }

  // Development: allow HTTP and private IPs (for local webhooks)
  if (!isProduction) {
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return { isValid: false, error: ERRORS.INVALID_PROTOCOL };
    }
    return { isValid: true };
  }

  // Production: enforce HTTPS
  if (url.protocol !== "https:") {
    return { isValid: false, error: ERRORS.HTTPS_ONLY };
  }

  // Check if hostname is blocked
  if (isBlockedHostname(url.hostname)) {
    return { isValid: false, error: ERRORS.BLOCKED_HOSTNAME };
  }

  // Check if hostname is already an IP address
  const cleanHostname = stripIPv6Brackets(url.hostname);
  if (ipaddr.isValid(cleanHostname)) {
    if (isPrivateIP(cleanHostname)) {
      return { isValid: false, error: ERRORS.PRIVATE_IP };
    }
    return { isValid: true };
  }

  // Need DNS check - return URL for async resolution
  return { url };
}

/**
 * Async SSRF validation with DNS rebinding protection
 * Use this for user-controlled URLs that will be fetched
 */
export async function validateUrlForSSRF(
  urlString: string,
  isProduction = process.env.NODE_ENV === "production"
): Promise<SSRFValidationResult> {
  const coreResult = validateUrlCore(urlString, isProduction);

  // If core validation completed, return it
  if ("isValid" in coreResult) {
    return coreResult;
  }

  const { url } = coreResult;

  // DNS resolution check for rebinding protection
  try {
    const addresses = await dns.resolve(url.hostname);

    for (const address of addresses) {
      if (isPrivateIP(address)) {
        return { isValid: false, error: ERRORS.PRIVATE_IP_DNS };
      }
    }

    return { isValid: true };
  } catch (error) {
    return {
      isValid: false,
      error: `DNS resolution failed: ${error instanceof Error ? error.message : "Unknown error"}`
    };
  }
}

/**
 * Sync SSRF validation (no DNS check)
 * Use this for Zod schemas where async validation isn't supported
 */
export function validateUrlForSSRFSync(
  urlString: string,
  isProduction = process.env.NODE_ENV === "production"
): SSRFValidationResult {
  const coreResult = validateUrlCore(urlString, isProduction);

  // If core validation completed, return it
  if ("isValid" in coreResult) {
    return coreResult;
  }

  // No DNS check in sync version - pass if core checks passed
  return { isValid: true };
}
