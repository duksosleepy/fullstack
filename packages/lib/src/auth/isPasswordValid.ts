/**
 * Password validation requirements:
 * - Minimum 7 characters (or 15+ in strict/admin mode)
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 */

export interface PasswordValidationBreakdown {
  caplow: boolean; // Has both upper and lower
  num: boolean; // Has number
  min: boolean; // Meets minimum length
  admin_min?: boolean; // Meets admin minimum (strict mode only)
}

/**
 * Validate password strength
 *
 * @param password - Password to validate
 * @param breakdown - If true, returns detailed breakdown of checks
 * @param strict - If true, requires 15+ characters for admin passwords
 * @returns Boolean or breakdown object
 */
export function isPasswordValid(password: string, breakdown?: false, strict?: boolean): boolean;
export function isPasswordValid(
  password: string,
  breakdown: true,
  strict?: boolean
): PasswordValidationBreakdown;
export function isPasswordValid(
  password: string,
  breakdown = false,
  strict = false
): boolean | PasswordValidationBreakdown {
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const meetsMinLength = password.length >= 7;
  const meetsAdminMinLength = password.length >= 15;

  const caplow = hasUpperCase && hasLowerCase;
  const num = hasNumber;
  const min = meetsMinLength;
  const admin_min = strict ? meetsAdminMinLength : undefined;

  if (breakdown) {
    return {
      caplow,
      num,
      min,
      ...(strict && { admin_min }),
    };
  }

  if (strict) {
    return caplow && num && min && meetsAdminMinLength;
  }

  return caplow && num && min;
}
