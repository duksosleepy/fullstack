import dayjs, { type Dayjs } from "@makersaigon/dayjs";
import { z } from "zod";

/**
 * Timezone utilities for handling timezone conversions and validations
 */

/**
 * List of supported IANA timezone strings
 */
export const SUPPORTED_TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Phoenix",
  "America/Anchorage",
  "Pacific/Honolulu",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Rome",
  "Europe/Madrid",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Asia/Hong_Kong",
  "Asia/Shanghai",
  "Australia/Sydney",
  "Australia/Melbourne",
  "Pacific/Auckland",
  // Add more as needed
] as const;

export type SupportedTimezone = (typeof SUPPORTED_TIMEZONES)[number];

/**
 * Check if a timezone string is supported
 */
export function isSupportedTimeZone(timeZone: string): boolean {
  try {
    dayjs.tz("2024-01-01", timeZone);
    return true;
  } catch {
    return false;
  }
}

/**
 * Zod schema for timezone validation
 */
export const timeZoneSchema = z
  .string()
  .refine(
    (timeZone) => {
      if (timeZone === "+00:00") return true; // Special case for offset
      return isSupportedTimeZone(timeZone);
    },
    { message: "Invalid timezone. Must be a valid IANA timezone string." }
  )
  .transform((timeZone) => (timeZone === "+00:00" ? "UTC" : timeZone));

/**
 * Get current timezone (browser or system)
 */
export const getCurrentTimezone = (): string => {
  const guess = dayjs.tz.guess();
  return guess !== "Etc/Unknown" ? guess : "UTC";
};

/**
 * Format time in 12 or 24 hour format
 */
export function formatTime(
  date: Date | Dayjs | string,
  is24Hour = false,
  timeZone?: string
): string {
  const d = dayjs(date);
  const formatted = timeZone ? d.tz(timeZone) : d;

  return is24Hour ? formatted.format("HH:mm") : formatted.format("h:mm A");
}

/**
 * Format localized date and time
 */
export function formatLocalizedDateTime(
  date: Date | Dayjs,
  options: Intl.DateTimeFormatOptions = {},
  locale?: string,
  timeZone?: string
): string {
  const dateObj = date instanceof Date ? date : dayjs(date).toDate();

  return new Intl.DateTimeFormat(locale, {
    ...options,
    timeZone,
  }).format(dateObj);
}

/**
 * Check if timezone observes DST
 */
export function timeZoneWithDST(timeZone: string): boolean {
  const year = new Date().getFullYear();
  const jan = dayjs.tz(`${year}-01-01T00:00:00`, timeZone);
  const jul = dayjs.tz(`${year}-07-01T00:00:00`, timeZone);

  return jan.utcOffset() !== jul.utcOffset();
}

/**
 * Get UTC offset for a timezone in minutes
 */
export function getUTCOffsetByTimezone(timeZone: string): number {
  return dayjs.tz(undefined, timeZone).utcOffset();
}

/**
 * Convert ISO string with timezone offset to dayjs object
 * Example: "2024-02-27T17:00:00+05:00"
 */
export function stringToDayjs(val: string): Dayjs {
  const matches = val.match(/([+-]\d{2}:\d{2})$/);
  const timezone = matches && matches[1] ? matches[1] : "+00:00";
  return dayjs(val).utcOffset(timezone);
}

/**
 * Zod schema that transforms string to dayjs
 */
export const stringToDayjsZod = z.string().transform(stringToDayjs);

/**
 * Check if date is in DST period for given timezone
 */
export function isInDST(date: Date | Dayjs, timeZone: string): boolean {
  if (!timeZoneWithDST(timeZone)) return false;

  const d = dayjs(date).tz(timeZone);
  const year = d.year();
  const jan = dayjs.tz(`${year}-01-01T00:00:00`, timeZone);

  return d.utcOffset() !== jan.utcOffset();
}
