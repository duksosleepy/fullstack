/**
 * User metadata stored in the metadata JSON field
 * Following Documenso pattern for structured JSON types
 */
export interface UserMetadata {
  /**
   * User role for access control
   */
  role?: 'admin' | 'user' | 'moderator'

  /**
   * User preferences
   */
  preferences?: {
    theme: 'light' | 'dark' | 'system'
    language: string
    notifications: {
      email: boolean
      push: boolean
      sms: boolean
    }
    timezone?: string
  }

  /**
   * Onboarding state
   */
  onboarding?: {
    completed: boolean
    currentStep?: number
    completedSteps: string[]
  }

  /**
   * Feature flags for this user
   */
  features?: {
    betaFeatures: boolean
    experimentalUI: boolean
    aiAssistant: boolean
  }

  /**
   * Additional custom fields
   */
  custom?: Record<string, unknown>
}

/**
 * Type guard to check if metadata is UserMetadata
 */
export function isUserMetadata(metadata: unknown): metadata is UserMetadata {
  if (!metadata || typeof metadata !== 'object') {
    return false
  }

  const meta = metadata as UserMetadata

  // Basic validation
  if (meta.role && !['admin', 'user', 'moderator'].includes(meta.role)) {
    return false
  }

  return true
}

/**
 * Default user metadata
 */
export const defaultUserMetadata: UserMetadata = {
  role: 'user',
  preferences: {
    theme: 'system',
    language: 'en',
    notifications: {
      email: true,
      push: false,
      sms: false,
    },
  },
  onboarding: {
    completed: false,
    currentStep: 0,
    completedSteps: [],
  },
  features: {
    betaFeatures: false,
    experimentalUI: false,
    aiAssistant: false,
  },
}
