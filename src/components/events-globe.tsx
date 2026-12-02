"use client";

import createGlobe from "cobe";
import type { Arc, Marker } from "cobe";
import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import type { CodexEvent } from "@/data/events";
import {
  DOUBLE_PI,
  FLAT_CENTER_PHI,
  MARKER_ELEVATION,
  angularDistance,
  easeOutCubic,
  locationToAngles,
  projectLocation,
} from "@/lib/globe-math";
import { useTheme } from "./theme-provider";
import {
  EventPopoverCard,
  type EventCityCluster,
  getEventCityKey,
  groupEventsByCity,
  isEventEqual,
} from "./event-popover-card";

interface EventsGlobeProps {
  events: CodexEvent[];
  selected: CodexEvent | null;
  onSelect: (event: CodexEvent | null) => void;
}

const THEME = {
  dark: {
    dark: 1 as const,
    diffuse: 2.2,
    mapBrightness: 4.5,
    mapBaseBrightness: 0.03,
    baseColor: [0.11, 0.12, 0.17] as [number, number, number],
    meetupColor: [0.36, 0.56, 1.0] as [number, number, number],
    hackathonColor: [0.85, 0.36, 0.92] as [number, number, number],
    selectedColor: [1.0, 0.82, 0.18] as [number, number, number],
    routeArcColor: [0.42, 0.62, 1.0] as [number, number, number],
    hackArcColor: [0.86, 0.42, 0.94] as [number, number, number],
    selectedArcColor: [1.0, 0.82, 0.22] as [number, number, number],
    glowColor: [0.05, 0.06, 0.11] as [number, number, number],
    opacity: 0.9,
  },
  light: {
    dark: 0 as const,
    diffuse: 2.6,
    mapBrightness: 6.5,
    mapBaseBrightness: 0.08,
    baseColor: [0.93, 0.94, 0.97] as [number, number, number],
    meetupColor: [0.22, 0.38, 0.94] as [number, number, number],
    hackathonColor: [0.74, 0.22, 0.84] as [number, number, number],
    selectedColor: [0.92, 0.62, 0.04] as [number, number, number],
    routeArcColor: [0.24, 0.42, 0.94] as [number, number, number],
    hackArcColor: [0.74, 0.24, 0.84] as [number, number, number],
    selectedArcColor: [0.88, 0.56, 0.04] as [number, number, number],
    glowColor: [0.95, 0.96, 0.99] as [number, number, number],
    opacity: 0.94,
  },
};

interface EventArcSpec {
  from: [number, number];
  to: [number, number];
  kind: "route" | "hack" | "selected";
}

function buildChronologicalArcs(events: CodexEvent[]): EventArcSpec[] {
  const ordered = [...events].sort((a, b) =>
    (a.startIso ?? "").localeCompare(b.startIso ?? "")
  );
  const legs: EventArcSpec[] = [];
  let prev: CodexEvent | null = null;
  for (const ev of ordered) {
    if (prev && getEventCityKey(prev) !== getEventCityKey(ev)) {
      legs.push({
        from: [prev.lat, prev.lng],
        to: [ev.lat, ev.lng],
        kind: ev.type === "hackathon" ? "hack" : "route",
      });
      if (legs.length >= 22) break;
    }
    prev = ev;
  }
  return legs;
}

function buildEventSelectionArcs(
  selected: CodexEvent,
  clusters: EventCityCluster[]
): EventArcSpec[] {
  const selKey = getEventCityKey(selected);
  const peers = clusters
    .filter((c) => c.id !== selKey)
    .sort((a, b) => {
      const sameA = a.continent === selected.continent ? 0 : 1;
      const sameB = b.continent === selected.continent ? 0 : 1;
      if (sameA !== sameB) return sameA - sameB;
      return angularDistance(selected, a) - angularDistance(selected, b);
    })
    .slice(0, 8);

  return peers.map((peer, idx) => ({
    from: [selected.lat, selected.lng],
    to: [peer.lat, peer.lng],
    kind: idx < 3 ? "selected" : peer.hasHackathon ? "hack" : "route",
  }));
}

export function EventsGlobe({ events, selected, onSelect }: EventsGlobeProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const [flattenTarget, setFlattenTarget] = useState(0);
  const [showArcs, setShowArcs] = useState(true);
  const [hoveredClusterId, setHoveredClusterId] = useState<string | null>(null);

  const clusters = useMemo(() => groupEventsByCity(events), [events]);
  const clusterById = useMemo(
    () => new Map(clusters.map((c) => [c.id, c])),
    [clusters]
  );

  const selectedCityId = selected ? getEventCityKey(selected) : null;
  const activeClusterId = hoveredClusterId ?? selectedCityId;
  const activeCluster = activeClusterId
    ? clusterById.get(activeClusterId) ?? null
    : null;

  const phiRef = useRef(locationToAngles(22, 15)[0]);
  const thetaRef = useRef(0.18);
  const currentFlattenRef = useRef(0);
  const targetFlattenRef = useRef(0);
  const autoCenterFlatRef = useRef(false);
  const showArcsRef = useRef(showArcs);
  showArcsRef.current = showArcs;

  const pointerStartRef = useRef<{
    x: number;
    y: number;
    moved: boolean;
  } | null>(null);
  const dragOffsetRef = useRef({ phi: 0, theta: 0 });
  const hoveredPopoverRef = useRef(false);
  const focusRef = useRef<[number, number] | null>(null);
  const sizeRef = useRef({ width: 0, height: 0 });
  const projectedRef = useRef<
    { cluster: EventCityCluster; x: number; y: number }[]
  >([]);

  const clustersRef = useRef(clusters);
  clustersRef.current = clusters;
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const activeClusterRef = useRef(activeCluster);
  activeClusterRef.current = activeCluster;
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  const selectionArcStartRef = useRef(0);
  const prevSelectedCityRef = useRef<string | null>(null);

  const routeArcSpecs = useMemo(() => buildChronologicalArcs(events), [events]);
  const routeArcSpecsRef = useRef(routeArcSpecs);
  routeArcSpecsRef.current = routeArcSpecs;

  const selectionArcSpecs = useMemo(() => {
    if (!selected) return [];
    return buildEventSelectionArcs(selected, clusters);
  }, [selected, clusters]);
  const selectionArcSpecsRef = useRef(selectionArcSpecs);
  selectionArcSpecsRef.current = selectionArcSpecs;

  const { resolved } = useTheme();
  const config = THEME[resolved];

  useEffect(() => {
    targetFlattenRef.current = flattenTarget;
    if (flattenTarget >= 0.99 && !selectedRef.current) {
      autoCenterFlatRef.current = true;
    }
  }, [flattenTarget]);

  useEffect(() => {
    if (selected) {
      focusRef.current = locationToAngles(selected.lat, selected.lng);
      autoCenterFlatRef.current = false;
      const cityId = getEventCityKey(selected);
      if (cityId !== prevSelectedCityRef.current) {
        selectionArcStartRef.current = performance.now();
        prevSelectedCityRef.current = cityId;
      }
    } else {
      focusRef.current = null;
      prevSelectedCityRef.current = null;
    }
  }, [selected]);

  const selectCluster = useCallback((cluster: EventCityCluster) => {
    const current = selectedRef.current;
    if (current && getEventCityKey(current) === cluster.id) {
      onSelectRef.current(null);
      return;
    }
    onSelectRef.current(cluster.events[0]);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      sizeRef.current = { width: w, height: h };
      return { w, h };
    };

    const initial = measure();
    let lastW = initial.w;
    let lastH = initial.h;

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: initial.w,
      height: initial.h,
      phi: phiRef.current,
      theta: thetaRef.current,
      dark: config.dark,
      diffuse: config.diffuse,
      mapSamples: 18000,
      mapBrightness: config.mapBrightness,
      mapBaseBrightness: config.mapBaseBrightness,
      baseColor: config.baseColor,
      markerColor: config.meetupColor,
      arcColor: config.routeArcColor,
      arcWidth: 0.55,
      arcHeight: 0.26,
      glowColor: config.glowColor,
      markers: [],
      arcs: [],
      scale: 1.0,
      offset: [0, 0],
      opacity: config.opacity,
      markerElevation: MARKER_ELEVATION,
      flatten: currentFlattenRef.current,
    });

    const resizeObserver = new ResizeObserver(() => {
      measure();
    });
    resizeObserver.observe(stage);

    let rafId = 0;

    const animate = () => {
      const now = performance.now();
      const { width, height } = sizeRef.current;
      const targetF = targetFlattenRef.current;
      const curF = currentFlattenRef.current;
      const nextF =
        Math.abs(targetF - curF) < 0.0008
          ? targetF
          : curF + (targetF - curF) * 0.11;
      currentFlattenRef.current = nextF;

      const focus = focusRef.current;
      const sel = selectedRef.current;
      const isDragging = pointerStartRef.current !== null;

      if (focus && !isDragging) {
        const [fp, ft] = focus;
        const dp = (fp - phiRef.current + DOUBLE_PI) % DOUBLE_PI;
        const dn = (phiRef.current - fp + DOUBLE_PI) % DOUBLE_PI;
        if (dp < dn) phiRef.current += dp * 0.08;
        else phiRef.current -= dn * 0.08;
        thetaRef.current = thetaRef.current * 0.92 + ft * 0.08;
      } else if (autoCenterFlatRef.current && !isDragging && nextF > 0.3) {
        const dp = (FLAT_CENTER_PHI - phiRef.current + DOUBLE_PI) % DOUBLE_PI;
        const dn = (phiRef.current - FLAT_CENTER_PHI + DOUBLE_PI) % DOUBLE_PI;
        const step = dp < dn ? dp * 0.09 : -dn * 0.09;
        phiRef.current += step;
        if (Math.min(dp, dn) < 0.005) {
          phiRef.current = FLAT_CENTER_PHI;
          autoCenterFlatRef.current = false;
        }
        thetaRef.current = thetaRef.current * 0.92;
      } else if (
        !isDragging &&
        !hoveredPopoverRef.current &&
        !activeClusterRef.current &&
        nextF < 0.5
      ) {
        phiRef.current += 0.0022 * (1 - nextF * 1.6);
        thetaRef.current = thetaRef.current * 0.96 + 0.16 * 0.04;
      }

      const curPhi = phiRef.current + dragOffsetRef.current.phi;
      const curTheta = Math.max(
        -Math.PI / 2.2,
        Math.min(Math.PI / 2.2, thetaRef.current + dragOffsetRef.current.theta)
      );

      const selCityId = sel ? getEventCityKey(sel) : null;
      const activeClusters = clustersRef.current;

      const markers: Marker[] = activeClusters.map((cluster) => {
        const isSel = cluster.id === selCityId;
        const baseSize =
          0.026 + Math.min(cluster.events.length - 1, 6) * 0.005;
        return {
          location: [cluster.lat, cluster.lng],
          size: isSel ? 0.06 : baseSize,
          color: isSel
            ? config.selectedColor
            : cluster.hasHackathon
              ? config.hackathonColor
              : config.meetupColor,
        };
      });

      let arcs: Arc[] = [];
      if (showArcsRef.current) {
        if (selCityId && selectionArcSpecsRef.current.length > 0) {
          const elapsed = (now - selectionArcStartRef.current) / 700;
          const drawP = easeOutCubic(Math.max(0, Math.min(1, elapsed)));
          arcs = selectionArcSpecsRef.current.map((spec) => ({
            from: spec.from,
            to: spec.to,
            color:
              spec.kind === "selected"
                ? config.selectedArcColor
                : spec.kind === "hack"
                  ? config.hackArcColor
                  : config.routeArcColor,
            progress: drawP,
          }));
        } else {
          const cycle = 3800;
          arcs = routeArcSpecsRef.current.map((spec, idx) => {
            const phase = (now / cycle + idx * 0.11) % 1;
            const head = Math.min(1, phase * 1.45);
            const tail = Math.max(0, phase * 1.45 - 0.45);
            return {
              from: spec.from,
              to: spec.to,
              color:
                spec.kind === "hack"
                  ? config.hackArcColor
                  : config.routeArcColor,
              progress: [tail, head] as [number, number],
            };
          });
        }
      }

      const dynamicScale = 1.0 + nextF * 0.16;

      const updatePayload: Parameters<typeof globe.update>[0] = {
        phi: curPhi,
        theta: curTheta,
        flatten: nextF,
        scale: dynamicScale,
        markers,
        arcs,
      };
      if (width !== lastW || height !== lastH) {
        updatePayload.width = width;
        updatePayload.height = height;
        lastW = width;
        lastH = height;
      }
      globe.update(updatePayload);

      const projected: { cluster: EventCityCluster; x: number; y: number }[] =
        [];
      let popoverClusterPos: { x: number; y: number; visible: boolean } | null =
        null;
      const activeId = activeClusterRef.current?.id ?? null;

      for (const cluster of activeClusters) {
        const p = projectLocation(
          cluster.lat,
          cluster.lng,
          curPhi,
          curTheta,
          nextF,
          width,
          height,
          dynamicScale,
          MARKER_ELEVATION
        );
        if (p.visible) {
          projected.push({ cluster, x: p.x, y: p.y });
        }
        if (activeId && cluster.id === activeId) {
          popoverClusterPos = p;
        }
      }
      projectedRef.current = projected;

      const popEl = popoverRef.current;
      if (popEl) {
        if (popoverClusterPos && popoverClusterPos.visible) {
          const popW = popEl.offsetWidth || 272;
          const popH = popEl.offsetHeight || 96;
          const pad = 12;
          const clampedX = Math.max(
            pad + popW / 2,
            Math.min(width - pad - popW / 2, popoverClusterPos.x)
          );
          const placeBelow = popoverClusterPos.y - popH - 18 < pad;
          const clampedY = placeBelow
            ? Math.min(height - pad - popH, popoverClusterPos.y + 18)
            : Math.max(pad, popoverClusterPos.y - popH - 16);

          popEl.style.transform = `translate3d(${clampedX - popW / 2}px, ${clampedY}px, 0)`;
          popEl.style.opacity = "1";
          popEl.style.pointerEvents = "auto";
        } else {
          popEl.style.opacity = "0";
          popEl.style.pointerEvents = "none";
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    requestAnimationFrame(() => {
      if (canvas) canvas.style.opacity = "1";
    });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      globe.destroy();
      const parent = canvas.parentElement;
      if (
        parent &&
        parent.dataset.cobeHost !== "true" &&
        parent.parentElement?.dataset.cobeHost === "true"
      ) {
        parent.parentElement.appendChild(canvas);
        parent.remove();
      }
    };
  }, [config]);

  const findNearestCluster = (
    clientX: number,
    clientY: number
  ): EventCityCluster | null => {
    const stage = stageRef.current;
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let best: EventCityCluster | null = null;
    let bestDist = 18;
    for (const item of projectedRef.current) {
      const d = Math.hypot(item.x - x, item.y - y);
      if (d < bestDist) {
        bestDist = d;
        best = item.cluster;
      }
    }
    return best;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    autoCenterFlatRef.current = false;
    e.currentTarget.style.cursor = "grabbing";
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const start = pointerStartRef.current;
    if (start) {
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.hypot(dx, dy) > 4) {
        start.moved = true;
        focusRef.current = null;
      }
      const tiltScale = 1 - currentFlattenRef.current;
      dragOffsetRef.current = {
        phi: dx / 220,
        theta: (dy / 360) * tiltScale,
      };
      return;
    }

    const nearest = findNearestCluster(e.clientX, e.clientY);
    setHoveredClusterId((prev) => {
      const next = nearest ? nearest.id : null;
      return prev === next ? prev : next;
    });
    if (canvasRef.current) {
      canvasRef.current.style.cursor = nearest ? "pointer" : "grab";
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const start = pointerStartRef.current;
    if (!start) return;
    const wasClick = !start.moved;
    phiRef.current += dragOffsetRef.current.phi;
    thetaRef.current = Math.max(
      -Math.PI / 2.2,
      Math.min(Math.PI / 2.2, thetaRef.current + dragOffsetRef.current.theta)
    );
    dragOffsetRef.current = { phi: 0, theta: 0 };
    pointerStartRef.current = null;

    if (wasClick) {
      const nearest = findNearestCluster(e.clientX, e.clientY);
      if (nearest) {
        selectCluster(nearest);
      } else if (selectedRef.current) {
        onSelectRef.current(null);
      }
    }

    if (canvasRef.current) {
      const nearest = findNearestCluster(e.clientX, e.clientY);
      canvasRef.current.style.cursor = nearest ? "pointer" : "grab";
    }
  };

  const handlePointerLeave = () => {
    if (!pointerStartRef.current && !hoveredPopoverRef.current) {
      setHoveredClusterId(null);
    }
  };

  const isFlat = flattenTarget >= 0.5;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none">
      <div className="absolute top-3 left-3 sm:left-5 z-20 flex flex-wrap items-center gap-3 px-2.5 py-1.5 rounded-full bg-background/75 backdrop-blur-md border border-border/80 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          Meetups
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-fuchsia-500" />
          Hackathons
        </span>
        {selected && (
          <span className="flex items-center gap-1.5 text-amber-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            {selected.city}
          </span>
        )}
      </div>

      <div
        ref={stageRef}
        className="relative w-full flex-1 min-h-0 max-w-[1220px] mx-auto my-2 mb-16 sm:mb-20"
      >
        <div data-cobe-host="true" className="w-full h-full">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerLeave}
            className="w-full h-full block touch-none"
            style={{
              cursor: "grab",
              contain: "layout paint size",
              opacity: 0,
              transition: "opacity 0.6s ease",
            }}
          />
        </div>

        <div
          ref={popoverRef}
          onMouseEnter={() => {
            hoveredPopoverRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredPopoverRef.current = false;
            setHoveredClusterId(null);
          }}
          className="absolute top-0 left-0 z-30 transition-opacity duration-150"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          {activeCluster && (
            <EventPopoverCard
              cluster={activeCluster}
              selected={selected}
              isSelectedCity={selectedCityId === activeCluster.id}
              onSelect={(ev) =>
                onSelect(ev && isEventEqual(selected, ev) ? null : ev)
              }
            />
          )}
        </div>
      </div>

      <div className="absolute bottom-14 lg:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3 py-1.5 rounded-full bg-popover/90 backdrop-blur-md border border-border shadow-lg">
        <div className="flex items-center bg-secondary rounded-full p-0.5">
          <button
            type="button"
            onClick={() => setFlattenTarget(0)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
              !isFlat
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            3D Globe
          </button>
          <button
            type="button"
            onClick={() => setFlattenTarget(1)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
              isFlat
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Flat Band
          </button>
        </div>

        <label className="hidden sm:flex items-center gap-2 text-[11px] text-muted-foreground font-mono">
          <span>flatten</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={flattenTarget}
            onChange={(e) => setFlattenTarget(parseFloat(e.target.value))}
            aria-label="Flatten globe to flat map"
            className="w-20 sm:w-24 accent-blue-500 cursor-pointer"
          />
          <span className="w-7 text-right tabular-nums">
            {flattenTarget.toFixed(2)}
          </span>
        </label>

        <div className="w-px h-4 bg-border" />

        <button
          type="button"
          onClick={() => setShowArcs((prev) => !prev)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
            showArcs
              ? "bg-blue-500/15 text-blue-500"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              showArcs ? "bg-blue-500" : "bg-muted-foreground/40"
            }`}
          />
          Arcs
        </button>
      </div>
    </div>
  );
}
