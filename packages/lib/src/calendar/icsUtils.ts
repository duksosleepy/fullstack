import dayjs from "@makersaigon/dayjs";

/**
 * Calendar/ICS utilities for iCalendar format handling
 */

export interface ICSEvent {
  summary: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  location?: string;
  organizer?: {
    name: string;
    email: string;
  };
  attendees?: Array<{
    name: string;
    email: string;
  }>;
  uid?: string;
}

/**
 * Format date for ICS format (YYYYMMDDTHHmmssZ)
 */
function formatICSDate(date: Date): string {
  return dayjs(date).utc().format("YYYYMMDDTHHmmss") + "Z";
}

/**
 * Escape special characters in ICS text fields
 */
function escapeICSText(text: string): string {
  return text.replace(/[\\,;]/g, (match) => `\\${match}`).replace(/\n/g, "\\n");
}

/**
 * Generate a simple UID for the event
 */
function generateUID(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}@makersaigon.com`;
}

/**
 * Create ICS file content from event data
 */
export function createICSFile(event: ICSEvent): string {
  const uid = event.uid || generateUID();
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MakersSaigon//Calendar//EN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(event.startTime)}`,
    `DTEND:${formatICSDate(event.endTime)}`,
    `SUMMARY:${escapeICSText(event.summary)}`,
  ];

  if (event.description) {
    lines.push(`DESCRIPTION:${escapeICSText(event.description)}`);
  }

  if (event.location) {
    lines.push(`LOCATION:${escapeICSText(event.location)}`);
  }

  if (event.organizer) {
    lines.push(`ORGANIZER;CN=${event.organizer.name}:mailto:${event.organizer.email}`);
  }

  if (event.attendees && event.attendees.length > 0) {
    event.attendees.forEach((attendee) => {
      lines.push(`ATTENDEE;CN=${attendee.name}:mailto:${attendee.email}`);
    });
  }

  lines.push("END:VEVENT", "END:VCALENDAR");

  return lines.join("\r\n");
}

/**
 * Create a downloadable ICS blob
 */
export function createICSBlob(event: ICSEvent): Blob {
  const icsContent = createICSFile(event);
  return new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
}

/**
 * Trigger download of ICS file in browser
 */
export function downloadICS(event: ICSEvent, filename = "event.ics"): void {
  if (typeof (globalThis as any).window === "undefined") {
    throw new Error("downloadICS only works in browser");
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const doc = (globalThis as any).document as any;
  const blob = createICSBlob(event);
  const url = URL.createObjectURL(blob);
  const link = doc.createElement("a");
  link.href = url;
  link.download = filename;
  doc.body.appendChild(link);
  link.click();
  doc.body.removeChild(link);
  URL.revokeObjectURL(url);
}
