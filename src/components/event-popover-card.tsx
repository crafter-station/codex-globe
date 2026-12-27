"use client";

import type { CodexEvent } from "@/data/events";

export interface EventCityCluster {
  id: string;
  city: string;
  country: string;
  continent: CodexEvent["continent"];
  lat: number;
  lng: number;
  events: CodexEvent[];
  hasHackathon: boolean;
}

export function getEventCityKey(
  e: Pick<CodexEvent, "city" | "country">,
): string {
  return `${e.city}|${e.country}`;
}

export function groupEventsByCity(list: CodexEvent[]): EventCityCluster[] {
  const map = new Map<string, EventCityCluster>();
  for (const ev of list) {
    const id = getEventCityKey(ev);
    const existing = map.get(id);
    if (existing) {
      existing.events.push(ev);
      if (ev.type === "hackathon") existing.hasHackathon = true;
    } else {
      map.set(id, {
        id,
        city: ev.city,
        country: ev.country,
        continent: ev.continent,
        lat: ev.lat,
        lng: ev.lng,
        events: [ev],
        hasHackathon: ev.type === "hackathon",
      });
    }
  }
  return Array.from(map.values());
}

export function isEventEqual(a: CodexEvent | null, b: CodexEvent): boolean {
  if (!a) return false;
  if (a.id && b.id) return a.id === b.id;
  return a.name === b.name && a.date === b.date && a.city === b.city;
}

interface EventPopoverCardProps {
  cluster: EventCityCluster;
  selected: CodexEvent | null;
  isSelectedCity: boolean;
  onSelect: (event: CodexEvent | null) => void;
}

export function EventPopoverCard({
  cluster,
  selected,
  isSelectedCity,
  onSelect,
}: EventPopoverCardProps) {
  return (
    <div className="w-[272px] max-w-[85vw] rounded-xl border border-border bg-popover/95 text-popover-foreground backdrop-blur-md shadow-xl overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-border/70">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`fi fi-${cluster.country.toLowerCase()} fis rounded-sm shrink-0`}
            style={{ width: 18, height: 13 }}
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate leading-tight">
              {cluster.city}, {cluster.country}
            </p>
            <p className="text-[10px] text-muted-foreground leading-tight">
              {cluster.events.length}{" "}
              {cluster.events.length === 1 ? "event" : "events"}
            </p>
          </div>
        </div>
        {isSelectedCity && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-muted-foreground hover:text-foreground text-xs px-1.5 py-0.5 rounded hover:bg-secondary transition-colors"
            aria-label="Clear selection"
          >
            ×
          </button>
        )}
      </div>

      <div className="max-h-52 overflow-y-auto divide-y divide-border/50">
        {cluster.events.map((ev, idx) => {
          const isSelEv = isEventEqual(selected, ev);
          return (
            <div
              key={ev.id ?? `${ev.name}-${ev.date}-${idx}`}
              onClick={() => onSelect(isSelEv ? null : ev)}
              className={`px-3 py-2 cursor-pointer transition-colors ${
                isSelEv ? "bg-amber-500/15" : "hover:bg-accent/70"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 mb-0.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`shrink-0 px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wide ${
                      ev.type === "hackathon"
                        ? "bg-fuchsia-500/15 text-fuchsia-500"
                        : "bg-blue-500/15 text-blue-500"
                    }`}
                  >
                    {ev.type === "hackathon" ? "Hack" : "Meet"}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {ev.date}
                  </span>
                </div>
                <a
                  href={ev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 text-[10px] font-medium text-blue-500 hover:underline"
                >
                  Luma ↗
                </a>
              </div>
              <p className="text-xs font-medium leading-snug line-clamp-2">
                {ev.name}
              </p>
              <p className="text-[10px] text-muted-foreground truncate mt-0.5">
                {ev.organizer}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
