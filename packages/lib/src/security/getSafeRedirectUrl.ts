/**
 * Safe redirect URL validation
 * Prevents open redirect attacks by validating origin against trusted domains
 */

/**
 * Get list of trusted domains from environment
 * Override by setting TRUSTED_DOMAINS env var (comma-separated)
 */
function getTrustedDomains(): string[] {
  const defaultDomains = [
    process.env.NEXT_PUBLIC_WEBAPP_URL || "http://localhost:3000",
    process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000",
  ];

  const envDomains = process.env.TRUSTED_DOMAINS?.split(",").map((d) => d.trim()) || [];

  return [...new Set([...defaultDomains, ...envDomains])];
}

/**
 * Extract TLD+1 from hostname (e.g., "app.example.com" -> "example.com")
 */
function getTldPlus1(hostname: string): string {
  const parts = hostname.split(".");
  if (parts.length <= 2) return hostname;
  return parts.slice(-2).join(".");
}

/**
 * Check if URL origin is in trusted domains list
 */
function isOriginTrusted(url: URL): boolean {
  const trustedDomains = getTrustedDomains();
  const urlOrigin = url.origin;

  return trustedDomains.some((domain) => {
    try {
      const trustedUrl = new URL(domain);
      return trustedUrl.origin === urlOrigin;
    } catch {
      return false;
    }
  });
}

/**
 * Validate if a URL is safe to redirect to
 * Returns the safe URL or a fallback URL if validation fails
 *
 * @param url - URL to validate (must be absolute with protocol)
 * @param fallbackUrl - Fallback URL if validation fails (defaults to WEBAPP_URL)
 * @returns Safe URL to redirect to
 */
export function getSafeRedirectUrl(url?: string | null, fallbackUrl?: string): string {
  const defaultFallback = process.env.NEXT_PUBLIC_WEBAPP_URL || "http://localhost:3000";
  const safeHref = fallbackUrl || defaultFallback;

  if (!url) return safeHref;

  // Must be absolute URL (starts with http:// or https://)
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return safeHref;
  }

  try {
    const parsedUrl = new URL(url);

    // Check if origin is trusted
    if (isOriginTrusted(parsedUrl)) {
      return url;
    }

    return safeHref;
  } catch {
    return safeHref;
  }
}

/**
 * Advanced validation for resource loading (images, scripts, etc.)
 * Allows subdomains of trusted domains
 */
export function isSafeUrlToLoadResourceFrom(url: string): boolean {
  // Allow localhost in development
  if (
    process.env.NODE_ENV === "development" &&
    (url.includes("localhost") || url.includes("127.0.0.1"))
  ) {
    return true;
  }

  try {
    const parsedUrl = new URL(url);

    // Only HTTP(S) protocols
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      return false;
    }

    const trustedDomains = getTrustedDomains();

    return trustedDomains.some((domain) => {
      try {
        const trustedUrl = new URL(domain);
        const urlTld = getTldPlus1(parsedUrl.hostname);
        const trustedTld = getTldPlus1(trustedUrl.hostname);

        // Allow exact match or subdomain
        return urlTld === trustedTld || parsedUrl.hostname === trustedUrl.hostname;
      } catch {
        return false;
      }
    });
  } catch {
    return false;
  }
}
