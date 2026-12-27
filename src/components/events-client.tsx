"use client";

import { useMemo, useState } from "react";
import { EventsGlobe } from "@/components/events-globe";
import { computeEventStats } from "@/data/events";
import type { CodexEvent, EventType } from "@/data/events";
import { continents, type Continent } from "@/data/ambassadors";
import { Header } from "@/components/header";
import { isEventEqual } from "@/components/event-popover-card";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const LUMA_CALENDAR_URL = "https://luma.com/codex-community?utm_source=oaidevs";

function EventCard({
  event,
  isSelected,
  onClick,
  compact,
}: {
  event: CodexEvent;
  isSelected: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`text-left border rounded-lg transition-all duration-200 w-full cursor-pointer ${
        compact ? "px-2.5 py-2" : "px-3 py-2.5"
      } ${
        isSelected
          ? "border-amber-500/60 bg-amber-500/10"
          : "border-border bg-card hover:border-ring hover:bg-accent"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`fi fi-${event.country.toLowerCase()} fis rounded-sm shrink-0`}
          style={{ width: compact ? 16 : 18, height: compact ? 11 : 13 }}
        />
        <p
          className={`font-medium truncate flex-1 ${compact ? "text-xs" : "text-sm"}`}
        >
          {event.city}
        </p>
        <span
          className={`shrink-0 px-1.5 py-0.5 rounded text-[9px] font-medium uppercase tracking-wider ${
            event.type === "hackathon"
              ? "bg-fuchsia-500/15 text-fuchsia-400"
              : "bg-blue-500/15 text-blue-400"
          }`}
        >
          {event.type === "hackathon" ? "Hack" : "Meet"}
        </span>
      </div>
      <p
        className={`text-muted-foreground truncate mt-0.5 ${
          compact ? "text-[10px] ml-[24px]" : "text-xs ml-[26px]"
        }`}
      >
        {event.name}
      </p>
      <div
        className={`flex items-center justify-between gap-2 mt-0.5 ${
          compact ? "ml-[24px]" : "ml-[26px]"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`text-muted-foreground/75 shrink-0 ${
              compact ? "text-[9px]" : "text-[10px]"
            } font-mono`}
          >
            {event.date}
          </span>
          <span
            className={`text-muted-foreground/55 truncate ${
              compact ? "text-[9px]" : "text-[10px]"
            }`}
          >
            {event.organizer}
          </span>
        </div>
        <a
          href={event.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="shrink-0 text-[10px] text-muted-foreground/70 hover:text-foreground transition-colors"
          aria-label={`Open ${event.name} on Luma`}
        >
          ↗
        </a>
      </div>
    </div>
  );
}

interface EventsClientProps {
  upcoming: CodexEvent[];
  past: CodexEvent[];
  source: "luma" | "fallback";
}

export function EventsClient({ upcoming, past, source }: EventsClientProps) {
  const [period, setPeriod] = useState<"upcoming" | "past">("upcoming");
  const [view, setView] = useState<"globe" | "grid">("globe");
  const [selected, setSelected] = useState<CodexEvent | null>(null);
  const [activeContinent, setActiveContinent] = useState<Continent | "all">(
    "all",
  );
  const [activeType, setActiveType] = useState<EventType | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const periodEvents = period === "upcoming" ? upcoming : past;
  const periodStats = useMemo(
    () => computeEventStats(periodEvents),
    [periodEvents],
  );

  const filtered = useMemo(() => {
    let result = periodEvents;
    if (activeContinent !== "all") {
      result = result.filter((e) => e.continent === activeContinent);
    }
    if (activeType !== "all") {
      result = result.filter((e) => e.type === activeType);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.city.toLowerCase().includes(q) ||
          e.country.toLowerCase().includes(q) ||
          e.organizer.toLowerCase().includes(q),
      );
    }
    return result;
  }, [periodEvents, activeContinent, activeType, searchQuery]);

  const hasFilters =
    activeContinent !== "all" ||
    activeType !== "all" ||
    searchQuery.trim().length > 0;

  const handleEventSelect = (event: CodexEvent | null) => {
    setSelected(event);
    setDrawerOpen(false);
  };

  const handlePeriodChange = (next: "upcoming" | "past") => {
    setPeriod(next);
    setSelected(null);
  };

  const clearFilters = () => {
    setActiveContinent("all");
    setActiveType("all");
    setSearchQuery("");
  };

  const grouped = useMemo(() => {
    const byDate: Record<string, CodexEvent[]> = {};
    for (const e of filtered) {
      if (!byDate[e.date]) byDate[e.date] = [];
      byDate[e.date].push(e);
    }
    return Object.entries(byDate);
  }, [filtered]);

  return (
    <main className="h-dvh flex flex-col overflow-hidden">
      <Header
        activePage="events"
        stats={`${filtered.length}${hasFilters ? ` / ${periodStats.total}` : ""} ${period} / ${periodStats.countries} countries`}
        view={view}
        onViewChange={setView}
        hasFilters={hasFilters}
        onClearFilters={clearFilters}
      />

      <div
        className="flex items-center gap-2 px-3 sm:px-6 py-2 border-b border-border shrink-0 overflow-x-auto"
        style={{
          maskImage:
            "linear-gradient(to right, black calc(100% - 20px), transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, black calc(100% - 20px), transparent)",
        }}
      >
        <div className="flex items-center bg-secondary rounded-md p-0.5 shrink-0">
          <button
            onClick={() => handlePeriodChange("upcoming")}
            className={`px-2 py-0.5 rounded text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
              period === "upcoming"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Upcoming{" "}
            <span className="text-muted-foreground/60">{upcoming.length}</span>
          </button>
          {past.length > 0 && (
            <button
              onClick={() => handlePeriodChange("past")}
              className={`px-2 py-0.5 rounded text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
                period === "past"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Past{" "}
              <span className="text-muted-foreground/60">{past.length}</span>
            </button>
          )}
        </div>

        <div className="w-px h-4 bg-border shrink-0" />

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={() => setActiveContinent("all")}
            className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition-colors ${
              activeContinent === "all"
                ? "bg-accent-foreground/10 text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            All
          </button>
          {continents.map((c) => {
            const count = periodEvents.filter((e) => e.continent === c).length;
            if (count === 0) return null;
            return (
              <button
                key={c}
                onClick={() =>
                  setActiveContinent(activeContinent === c ? "all" : c)
                }
                className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
                  activeContinent === c
                    ? "bg-accent-foreground/10 text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {c}{" "}
                <span className="text-muted-foreground/50 hidden sm:inline">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="w-px h-4 bg-border shrink-0" />

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={() => setActiveType("all")}
            className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition-colors ${
              activeType === "all"
                ? "bg-accent-foreground/10 text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            All Types
          </button>
          <button
            onClick={() =>
              setActiveType(activeType === "meetup" ? "all" : "meetup")
            }
            className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition-colors flex items-center gap-1 whitespace-nowrap ${
              activeType === "meetup"
                ? "bg-blue-500/15 text-blue-400"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Meetups{" "}
            <span className="text-muted-foreground/50">
              {periodStats.meetups}
            </span>
          </button>
          <button
            onClick={() =>
              setActiveType(activeType === "hackathon" ? "all" : "hackathon")
            }
            className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition-colors flex items-center gap-1 whitespace-nowrap ${
              activeType === "hackathon"
                ? "bg-fuchsia-500/15 text-fuchsia-400"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
            Hackathons{" "}
            <span className="text-muted-foreground/50">
              {periodStats.hackathons}
            </span>
          </button>
        </div>
      </div>

      {view === "globe" ? (
        <div className="flex-1 flex min-h-0 relative">
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <EventsGlobe
              events={filtered}
              selected={selected}
              onSelect={handleEventSelect}
            />
          </div>

          <aside className="w-76 border-l border-border overflow-hidden shrink-0 hidden lg:flex flex-col">
            <div className="p-2.5 border-b border-border shrink-0">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search event, city, host..."
                  className="w-full h-8 rounded-md border border-input bg-background px-2.5 pr-7 text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
            <div className="p-2.5 space-y-1 flex-1 overflow-y-auto">
              {filtered.map((e, i) => (
                <EventCard
                  key={e.id ?? `${e.city}-${e.date}-${i}`}
                  event={e}
                  isSelected={isEventEqual(selected, e)}
                  onClick={() =>
                    handleEventSelect(isEventEqual(selected, e) ? null : e)
                  }
                />
              ))}
              {filtered.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-8">
                  No events match this filter.
                </p>
              )}
            </div>
            <div className="px-3 py-2 border-t border-border text-[10px] text-muted-foreground flex items-center justify-between shrink-0">
              <span>
                {source === "luma" ? "Synced daily from Luma" : "Snapshot"}
              </span>
              <a
                href={LUMA_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors font-mono"
              >
                luma.com/codex-community ↗
              </a>
            </div>
          </aside>

          <div className="lg:hidden absolute bottom-3 left-0 right-0 flex justify-center z-30">
            <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
              <DrawerTrigger asChild>
                <button className="px-4 py-1.5 bg-popover/90 backdrop-blur-md border border-border rounded-full text-xs font-medium text-foreground shadow-lg active:scale-95 transition-transform">
                  {filtered.length} {period} events
                  {selected && (
                    <span className="ml-1.5 text-amber-500">
                      {selected.city}
                    </span>
                  )}
                </button>
              </DrawerTrigger>
              <DrawerContent className="max-h-[85dvh]">
                <DrawerHeader className="pb-2">
                  <DrawerTitle className="text-sm font-semibold">
                    {filtered.length}{" "}
                    {period === "upcoming" ? "Upcoming" : "Past"} Events
                  </DrawerTitle>
                  <div className="pt-2">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search event, city, host..."
                      className="w-full h-8 rounded-md border border-input bg-background px-2.5 text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                </DrawerHeader>
                <div
                  className="overflow-y-auto px-4 pb-[env(safe-area-inset-bottom,24px)] space-y-1.5"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black calc(100% - 32px), transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black calc(100% - 32px), transparent)",
                  }}
                >
                  {filtered.map((e, i) => (
                    <EventCard
                      key={e.id ?? `${e.city}-${e.date}-${i}`}
                      event={e}
                      isSelected={isEventEqual(selected, e)}
                      compact
                      onClick={() =>
                        handleEventSelect(isEventEqual(selected, e) ? null : e)
                      }
                    />
                  ))}
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto">
          <div className="px-3 sm:px-6 py-2 sm:py-3 flex flex-wrap items-center justify-between gap-2 border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-10">
            <a
              href={LUMA_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono"
            >
              Synced daily from luma.com/codex-community ↗
            </a>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search event, city, host..."
              className="w-48 sm:w-64 h-7 rounded-md border border-input bg-background px-2.5 text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div className="max-w-6xl mx-auto p-3 sm:p-6 space-y-4 sm:space-y-6">
            {grouped.map(([date, dateEvents]) => (
              <div key={date}>
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="text-muted-foreground/70 font-mono text-xs">
                    {date}
                  </span>
                  <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {dateEvents.length} event{dateEvents.length > 1 ? "s" : ""}
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-2">
                  {dateEvents.map((e, i) => (
                    <EventCard
                      key={e.id ?? `${e.city}-${e.date}-${i}`}
                      event={e}
                      isSelected={isEventEqual(selected, e)}
                      compact
                      onClick={() =>
                        handleEventSelect(isEventEqual(selected, e) ? null : e)
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
