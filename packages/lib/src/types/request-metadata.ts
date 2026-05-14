/**
 * Request metadata types
 * Following Documenso's pattern for comprehensive request tracking
 */

/**
 * Base request metadata
 */
export interface RequestMetadata {
  ipAddress: string
  userAgent: string
  requestId: string
}

/**
 * API request metadata with authentication info
 */
export interface ApiRequestMetadata extends RequestMetadata {
  /**
   * Authentication method used
   */
  auth: 'session' | 'apiKey' | null

  /**
   * Source of the request
   */
  source: 'web' | 'api' | 'internal'

  /**
   * Audit user information (for audit logs)
   */
  auditUser?: {
    id: string | null
    email: string | null
    name: string | null
  }
}

/**
 * Extract request metadata from a Request object
 */
export function extractRequestMetadata(req: Request): RequestMetadata {
  const ipAddress =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    req.headers.get('cf-connecting-ip') || // Cloudflare
    'unknown'

  const userAgent = req.headers.get('user-agent') || 'unknown'

  const requestId =
    req.headers.get('x-request-id') ||
    `req_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`

  return {
    ipAddress,
    userAgent,
    requestId,
  }
}

/**
 * Create API request metadata
 */
export function createApiRequestMetadata(
  baseMetadata: RequestMetadata,
  options: {
    auth: 'session' | 'apiKey' | null
    source: 'web' | 'api' | 'internal'
    auditUser?: {
      id: string | null
      email: string | null
      name: string | null
    }
  }
): ApiRequestMetadata {
  return {
    ...baseMetadata,
    ...options,
  }
}
