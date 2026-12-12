import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";

const coupleShort = `${weddingConfig.groomShortName} & ${weddingConfig.brideShortName}`;
const coupleTitle = `${weddingConfig.groomShortName} weds ${weddingConfig.brideShortName}`;

export function formatSlashDate(ev: WeddingEvent): string {
  const [year, month, day] = ev.startISO.slice(0, 10).split("-");
  return `${day} · ${month} · ${year}`;
}

function toICSDate(d: Date): string {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function eventBounds(ev: WeddingEvent) {
  const start = new Date(ev.startISO);
  const end = new Date(start.getTime() + ev.durationHours * 3600 * 1000);
  return { start, end };
}

function escapeICS(str: string): string {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function eventSummary(ev: WeddingEvent): string {
  return `${ev.title} — ${coupleShort}`;
}

function eventLocation(ev: WeddingEvent): string {
  return [ev.place, ev.address.replace(/\n/g, ", ")].filter(Boolean).join(", ");
}

export function getGoogleCalendarUrl(ev: WeddingEvent): string {
  const { start, end } = eventBounds(ev);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: eventSummary(ev),
    dates: `${toICSDate(start)}/${toICSDate(end)}`,
    location: eventLocation(ev),
    details: `${ev.title} of ${weddingConfig.groomName} & ${weddingConfig.brideName}.`,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadICS(ev: WeddingEvent): void {
  const { start, end } = eventBounds(ev);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${coupleTitle}//Invitation//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${start.getTime()}-${ev.title.replace(/\W+/g, "-").toLowerCase()}@siddiq-weds-ariba`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${escapeICS(eventSummary(ev))}`,
    `LOCATION:${escapeICS(eventLocation(ev))}`,
    `DESCRIPTION:${escapeICS(`${ev.title} of ${weddingConfig.groomName} & ${weddingConfig.brideName}.`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeICS(eventSummary(ev))}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${ev.title.replace(/\W+/g, "-")}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function getMapsUrl(ev: WeddingEvent): string | null {
  if (ev.mapsLink && !ev.mapsLink.includes("[")) return ev.mapsLink;
  if (ev.mapEmbed) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.mapEmbed)}`;
  }
  return null;
}

export function getWhatsAppRsvpUrl(guestName: string, isFamily = false): string {
  const greeting = guestName
    ? `Assalamu Alaikum! This is ${guestName}. `
    : "Assalamu Alaikum! ";
  const body = `${greeting}InshaAllah ${isFamily ? "we" : "I"} will attend the ${weddingConfig.occasionLong} of ${coupleShort}. Mubarak ho! 🤲`;
  const digits = weddingConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(body)}`;
}

export function sanitizeGuestName(raw: string | null): string {
  if (!raw) return "";
  return Array.from(
    raw
      .normalize("NFC")
      .replace(/[^\p{L}\p{M}\p{N} .,'’&()-]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
  )
    .slice(0, 40)
    .join("")
    .trim()
    .replace(/(^|[\s(-])(\p{Ll})/gu, (_, pre: string, ch: string) => pre + ch.toUpperCase());
}
