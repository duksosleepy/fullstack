/**
 * Audit log metadata stored in the metadata JSON field
 * Following Documenso pattern for comprehensive audit tracking
 */
export interface AuditLogMetadata {
  /**
   * Changes made (before/after values)
   */
  changes?: {
    field: string
    oldValue: unknown
    newValue: unknown
  }[]

  /**
   * Additional context
   */
  context?: {
    endpoint?: string
    method?: string
    query?: Record<string, unknown>
    body?: Record<string, unknown>
  }

  /**
   * Related entities
   */
  related?: {
    type: string
    id: string
  }[]

  /**
   * Error details if action failed
   */
  error?: {
    code: string
    message: string
    stack?: string
  }

  /**
   * Performance metrics
   */
  performance?: {
    duration: number
    databaseQueries: number
  }

  /**
   * Additional custom fields
   */
  custom?: Record<string, unknown>
}

/**
 * Helper to create audit log metadata
 */
export function createAuditMetadata(
  partial: Partial<AuditLogMetadata> = {}
): AuditLogMetadata {
  return {
    changes: partial.changes,
    context: partial.context,
    related: partial.related,
    error: partial.error,
    performance: partial.performance,
    custom: partial.custom,
  }
}
