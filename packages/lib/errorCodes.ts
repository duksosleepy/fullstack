export const ErrorCode = {
  // Generic HTTP error codes for transport-agnostic error handling
  Unauthorized: "unauthorized_error",
  Forbidden: "forbidden_error",
  NotFound: "not_found_error",
  BadRequest: "bad_request_error",
  InternalServerError: "internal_server_error",

  // Authentication error codes
  IncorrectEmailPassword: "incorrect-email-password",
  UserNotFound: "user-not-found",
  IncorrectPassword: "incorrect-password",
  UserMissingPassword: "missing-password",
  TwoFactorDisabled: "two-factor-disabled",
  TwoFactorAlreadyEnabled: "two-factor-already-enabled",
  TwoFactorSetupRequired: "two-factor-setup-required",
  SecondFactorRequired: "second-factor-required",
  IncorrectTwoFactorCode: "incorrect-two-factor-code",
  IncorrectBackupCode: "incorrect-backup-code",
  MissingBackupCodes: "missing-backup-codes",
  IncorrectEmailVerificationCode: "incorrect_email_verification_code",
  NewPasswordMatchesOld: "new-password-matches-old",
  ThirdPartyIdentityProviderEnabled: "third-party-identity-provider-enabled",
  SocialIdentityProviderRequired: "social-identity-provider-required",
  UserAccountLocked: "user-account-locked",

  // Rate limiting
  RateLimitExceeded: "rate-limit-exceeded",

  // Project error codes
  ProjectNotFound: "project_not_found_error",
  ProjectAlreadyExists: "project_already_exists_error",
  ProjectSlugTaken: "project_slug_taken_error",

  // Team error codes
  TeamNotFound: "team_not_found_error",
  TeamAlreadyExists: "team_already_exists_error",
  TeamSlugTaken: "team_slug_taken_error",

  // API Key error codes
  ApiKeyNotFound: "api_key_not_found_error",
  ApiKeyInvalid: "api_key_invalid_error",
  ApiKeyExpired: "api_key_expired_error",

  // Membership error codes
  MembershipNotFound: "membership_not_found_error",
  MembershipAlreadyExists: "membership_already_exists_error",
  InsufficientPermissions: "insufficient_permissions_error",
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];
