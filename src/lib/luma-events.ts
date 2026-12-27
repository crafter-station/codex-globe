import type { CodexEvent, EventType } from "@/data/events";
import { events as fallbackEvents } from "@/data/events";
import {
  fallbackContinentFromCoords,
  findCityInText,
  findNearestCity,
  haversineKm,
} from "./geo-cities";

export const LUMA_CALENDAR_URL =
  "https://luma.com/codex-community?utm_source=oaidevs";
export const LUMA_ICS_URL =
  "https://api2.luma.com/ics/get?entity=calendar&id=cal-63UOFcweB97l2gc";
export const EVENTS_REVALIDATE_SECONDS = 86400;

export interface SyncedCodexEvents {
  upcoming: CodexEvent[];
  past: CodexEvent[];
  syncedAt: string;
  source: "luma" | "fallback";
}

function unescapeIcs(s: string): string {
  return s
    .replace(/\\n/gi, "\n")
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\\\/g, "\\");
}

function parseIcsDate(value: string): Date | null {
  const m = value.match(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z?/);
  if (!m) return null;
  const iso = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z`;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

function formatShortDate(date: Date, referenceYear: number): string {
  const month = date.toLocaleString("en-US", {
    month: "short",
    timeZone: "UTC",
  });
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  return year !== referenceYear
    ? `${month} ${day}, ${year}`
    : `${month} ${day}`;
}

function classifyEventType(summary: string): EventType {
  if (/hack|buildathon|build night|\bjam\b|skillathon|랄프톤/i.test(summary)) {
    return "hackathon";
  }
  return "meetup";
}

function extractFallbackCityName(summary: string, location: string): string {
  if (location && !location.startsWith("http")) {
    const parts = location
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p.length > 1 && !/^\d+$/.test(p));
    if (parts.length >= 2) return parts[parts.length - 2];
  }
  const afterSep = summary.match(/[:–—-]\s*([^()|]+)$/);
  if (afterSep) return afterSep[1].trim();
  return "Global";
}

export function parseLumaIcs(
  icsText: string,
  now = new Date(),
): { upcoming: CodexEvent[]; past: CodexEvent[] } {
  const unfolded = icsText.replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "");
  const blocks = unfolded.split("BEGIN:VEVENT").slice(1);
  const startOfTodayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
  const currentYear = now.getUTCFullYear();

  const parsed: (CodexEvent & { _ts: number })[] = [];

  for (const block of blocks) {
    const get = (key: string) => {
      const m = block.match(new RegExp(`^${key}(?:;[^:]*)?:(.*)$`, "m"));
      return m ? m[1].trim() : "";
    };

    const summary = unescapeIcs(get("SUMMARY")).trim();
    const start = parseIcsDate(get("DTSTART"));
    if (!summary || !start) continue;

    const uid = get("UID") || `${summary}-${start.toISOString()}`;
    const orgMatch =
      block.match(/^ORGANIZER;CN="([^"]+)":/m) ||
      block.match(/^ORGANIZER;CN=([^:;]+):/m);
    const organizer = orgMatch
      ? unescapeIcs(orgMatch[1]).trim()
      : "Codex Community";

    const location = unescapeIcs(get("LOCATION")).trim();
    const desc = unescapeIcs(get("DESCRIPTION"));
    const urlMatch = desc.match(/https:\/\/luma\.com\/[^\s\\)]+/);
    const url = urlMatch ? urlMatch[0] : LUMA_CALENDAR_URL;

    const geoStr = get("GEO");
    let lat: number | null = null;
    let lng: number | null = null;
    if (geoStr && geoStr.includes(";")) {
      const [a, b] = geoStr.split(";").map(Number);
      if (Number.isFinite(a) && Number.isFinite(b)) {
        lat = a;
        lng = b;
      }
    }

    const textCity =
      findCityInText(summary) ??
      findCityInText(location.startsWith("http") ? "" : location);
    const geoCity =
      lat !== null && lng !== null ? findNearestCity(lat, lng, 160) : null;

    if (lat === null || lng === null) {
      if (!textCity) continue;
      lat = textCity.lat;
      lng = textCity.lng;
    }

    const textMatchesCoords =
      textCity && haversineKm(lat, lng, textCity.lat, textCity.lng) < 250;
    const resolvedCity = textMatchesCoords ? textCity : (geoCity ?? textCity);
    const city =
      resolvedCity?.city ?? extractFallbackCityName(summary, location);
    const country = resolvedCity?.country ?? "US";
    const continent =
      resolvedCity?.continent ?? fallbackContinentFromCoords(lat, lng);
    const timezone = resolvedCity?.timezone ?? "UTC+0";

    parsed.push({
      id: uid,
      name: summary,
      city,
      country,
      continent,
      timezone,
      lat,
      lng,
      date: formatShortDate(start, currentYear),
      startIso: start.toISOString(),
      type: classifyEventType(summary),
      organizer,
      url,
      _ts: start.getTime(),
    });
  }

  const upcoming = parsed
    .filter((e) => e._ts >= startOfTodayUtc.getTime())
    .sort((a, b) => a._ts - b._ts)
    .map(({ _ts: _unused, ...rest }) => rest);

  const past = parsed
    .filter((e) => e._ts < startOfTodayUtc.getTime())
    .sort((a, b) => b._ts - a._ts)
    .map(({ _ts: _unused, ...rest }) => rest);

  return { upcoming, past };
}

export async function getCodexEvents(): Promise<SyncedCodexEvents> {
  const syncedAt = new Date().toISOString();
  try {
    const res = await fetch(LUMA_ICS_URL, {
      headers: { "User-Agent": "codex-globe/2.0" },
      next: { revalidate: EVENTS_REVALIDATE_SECONDS },
    });
    if (!res.ok) {
      throw new Error(`Luma ICS HTTP ${res.status}`);
    }
    const text = await res.text();
    const { upcoming, past } = parseLumaIcs(text);
    if (upcoming.length === 0 && past.length === 0) {
      throw new Error("Empty Luma ICS response");
    }
    return { upcoming, past, syncedAt, source: "luma" };
  } catch {
    return {
      upcoming: fallbackEvents,
      past: [],
      syncedAt,
      source: "fallback",
    };
  }
}
