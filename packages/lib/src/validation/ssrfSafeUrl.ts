import { z } from "zod";
import { validateUrlForSSRFSync } from "../security/ssrfProtection.ts";

const SSRF_ERROR = "URL is not allowed for security reasons";
const ssrfRefineOptions: { message: string } = { message: SSRF_ERROR };

const validateSsrfUrl = (url: string | null | undefined): boolean => {
  if (url == null || url === "") return true;
  return validateUrlForSSRFSync(url).isValid;
};

export const ssrfSafeUrlSchema = z
  .string()
  .refine((url) => validateUrlForSSRFSync(url).isValid, ssrfRefineOptions);

export const optionalSsrfSafeUrlSchema = z
  .string()
  .nullable()
  .optional()
  .refine(validateSsrfUrl, ssrfRefineOptions);

export const optionalSsrfSafeUrlSchemaNotNullable = z
  .string()
  .optional()
  .refine((url) => url === undefined || validateUrlForSSRFSync(url).isValid, ssrfRefineOptions);
