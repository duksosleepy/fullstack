/**
 * Redact sensitive fields from objects for logging
 *
 * Fields that are automatically redacted:
 * - Access/refresh tokens
 * - API credentials
 * - Passwords and secrets
 * - Service account keys
 */

const SENSITIVE_FIELD_PATTERNS = [
  "accesstoken",
  "refreshtoken",
  "apikey",
  "api_key",
  "key",
  "auth",
  "authorization",
  "credential",
  "password",
  "secret",
  "hash",
  "serviceaccountkey",
  "private_key",
  "client_id",
  "client_secret",
  "client_email",
  "tenant_id",
  "encrypted_credentials",
];

function isSensitiveField(key: string): boolean {
  const lowerKey = key.toLowerCase().replace(/[_-]/g, "");
  return SENSITIVE_FIELD_PATTERNS.some((pattern) => lowerKey.includes(pattern));
}

/**
 * Redact sensitive data from an object
 * Handles circular references and Error objects gracefully
 *
 * @param data - Object to redact sensitive fields from
 * @returns JSON string with sensitive fields replaced with "[REDACTED]"
 */
export function redactSensitiveData(data: unknown): string {
  const seen = new WeakSet();

  const replacer = (key: string, value: unknown): unknown => {
    // Handle circular references
    if (typeof value === "object" && value !== null) {
      if (seen.has(value)) {
        return "[Circular]";
      }
      seen.add(value);
    }

    // Redact sensitive fields
    if (key && isSensitiveField(key)) {
      return "[REDACTED]";
    }

    // Handle Error objects
    if (value instanceof Error) {
      return {
        name: value.name,
        message: value.message,
        stack: value.stack,
      };
    }

    return value;
  };

  try {
    return JSON.stringify(data, replacer, 2);
  } catch (error) {
    return `[Error stringifying data: ${error instanceof Error ? error.message : "Unknown error"}]`;
  }
}

/**
 * Sanitize calendar object data
 * Normalizes iCalendar data from DAV sources
 */
export function sanitizeCalendarObject(ics: string): string {
  // Normalize line endings
  let sanitized = ics.replace(/\r\n|\r|\n/g, "\n");

  // Remove line folding artifacts (spaces/tabs at start of continuation lines)
  sanitized = sanitized.replace(/\n[ \t]/g, "");

  return sanitized;
}

/**
 * Safe JSON stringify that never throws
 * Handles circular references and invalid objects
 */
export function safeStringify(obj: unknown, indent?: number): string {
  try {
    const seen = new WeakSet();
    return JSON.stringify(
      obj,
      (_key, value) => {
        if (typeof value === "object" && value !== null) {
          if (seen.has(value)) {
            return "[Circular]";
          }
          seen.add(value);
        }

        if (value instanceof Error) {
          return {
            name: value.name,
            message: value.message,
            stack: value.stack,
          };
        }

        return value;
      },
      indent
    );
  } catch {
    return "[Unable to stringify object]";
  }
}
