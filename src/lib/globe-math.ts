import {
  type CityCluster,
  getCityKey,
  regionalLeads,
} from "@/data/ambassadors";

export const GLOBE_R = 0.8;
export const MARKER_ELEVATION = 0.012;
export const DOUBLE_PI = Math.PI * 2;

export function locationToAngles(lat: number, lng: number): [number, number] {
  return [
    Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
    (lat * Math.PI) / 180,
  ];
}

export const FLAT_CENTER_PHI = locationToAngles(0, 12)[0];

export function latLonTo3D(lat: number, lng: number): [number, number, number] {
  const phi = (lat * Math.PI) / 180;
  const theta = (lng * Math.PI) / 180 - Math.PI;
  const cosPhi = Math.cos(phi);
  return [-cosPhi * Math.cos(theta), Math.sin(phi), cosPhi * Math.sin(theta)];
}

export function projectLocation(
  lat: number,
  lng: number,
  phi: number,
  theta: number,
  flatten: number,
  width: number,
  height: number,
  scaleOpt = 1,
  markerElevation = MARKER_ELEVATION,
): { x: number; y: number; visible: boolean } {
  const pos3D = latLonTo3D(lat, lng);
  const r = GLOBE_R + markerElevation;
  const p0 = pos3D[0] * r;
  const p1 = pos3D[1] * r;
  const p2 = pos3D[2] * r;

  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const vx = cp * p0 + sp * p2;
  const vy = p1;
  const vz = cp * p2 - sp * p0;

  const f = Math.max(1 - flatten, 0.01);
  const R = GLOBE_R / f;
  const tilt = theta * f;
  const cT = Math.cos(tilt);
  const sT = Math.sin(tilt);
  const h = Math.hypot(vx, vy, vz);
  const lon = Math.atan2(vx, vz);
  const a = f * Math.asin(Math.max(-1, Math.min(1, vy / h)));
  const b = f * lon;
  const k = R + h - GLOBE_R;
  const nx = Math.cos(a) * Math.sin(b) * k;
  const ny = Math.sin(a) * k;
  const nz = Math.cos(a) * Math.cos(b) * k;
  const y = cT * ny - sT * (nz + GLOBE_R - R);

  const aspect = width / height;
  const wHalf = Math.sin(Math.min(f * Math.PI, Math.PI / 2)) / f;
  const hHalf = Math.sin((f * Math.PI) / 2) / f;
  const scale =
    (scaleOpt * Math.min(aspect / wHalf, 1 / hHalf)) / Math.min(aspect, 1);

  const xNorm = ((nx / aspect) * scale + 1) / 2;
  const yNorm = (-y * scale + 1) / 2;
  const visible =
    (sT * ny + cT * nz >= 0 || Math.hypot(nx, y - sT * (R - GLOBE_R)) >= R) &&
    (f >= 0.5 || Math.abs(lon) <= Math.PI);

  return { x: xNorm * width, y: yNorm * height, visible };
}

export function angularDistance(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const [ax, ay, az] = latLonTo3D(a.lat, a.lng);
  const [bx, by, bz] = latLonTo3D(b.lat, b.lng);
  const dot = Math.max(-1, Math.min(1, ax * bx + ay * by + az * bz));
  return Math.acos(dot);
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export interface StaticArcSpec {
  from: [number, number];
  to: [number, number];
  kind: "lead" | "peer";
}

const LEAD_BACKBONE_PAIRS: [string, string][] = [
  ["Daniel Green", "Aileen Villanueva"],
  ["Aileen Villanueva", "Alonso Astroza Tagle"],
  ["Daniel Green", "Andy Tyler"],
  ["Alonso Astroza Tagle", "Boris de Wit"],
  ["Andy Tyler", "Boris de Wit"],
  ["Boris de Wit", "Maximilian Jendrall"],
  ["Maximilian Jendrall", "Alex Gavrilescu"],
  ["Alex Gavrilescu", "Yashraj Nayak"],
  ["Maximilian Jendrall", "Seowoo Han"],
  ["Yashraj Nayak", "Brian Chew"],
  ["Brian Chew", "Thu Nguyen"],
  ["Thu Nguyen", "David Marquez"],
  ["David Marquez", "Seowoo Han"],
  ["Seowoo Han", "Yuta Hayashi"],
  ["Brian Chew", "Matthew McKinlay"],
  ["Matthew McKinlay", "Yuta Hayashi"],
  ["Yuta Hayashi", "Daniel Green"],
];

export function buildIdleArcs(clusters: CityCluster[]): StaticArcSpec[] {
  const clusterKeys = new Set(clusters.map((c) => c.id));
  const leadByName = new Map(regionalLeads.map((l) => [l.name, l]));
  const result: StaticArcSpec[] = [];

  for (const [fromName, toName] of LEAD_BACKBONE_PAIRS) {
    const a = leadByName.get(fromName);
    const b = leadByName.get(toName);
    if (!a || !b) continue;
    if (clusterKeys.has(getCityKey(a)) && clusterKeys.has(getCityKey(b))) {
      result.push({ from: [a.lat, a.lng], to: [b.lat, b.lng], kind: "lead" });
    }
  }

  if (result.length === 0 && clusters.length > 1) {
    const hub = clusters.find((c) => c.hasRegionalLead) ?? clusters[0];
    const peers = clusters
      .filter((c) => c.id !== hub.id)
      .sort((x, y) => angularDistance(hub, x) - angularDistance(hub, y))
      .slice(0, 12);
    for (const peer of peers) {
      result.push({
        from: [hub.lat, hub.lng],
        to: [peer.lat, peer.lng],
        kind: "peer",
      });
    }
  }

  return result;
}

export function buildSelectionArcs(
  selectedCluster: CityCluster,
  allClusters: CityCluster[],
): StaticArcSpec[] {
  const arcs: StaticArcSpec[] = [];
  const seen = new Set<string>([selectedCluster.id]);

  if (selectedCluster.hasRegionalLead) {
    const sameContinent = allClusters
      .filter(
        (c) =>
          c.id !== selectedCluster.id &&
          c.continent === selectedCluster.continent,
      )
      .sort(
        (a, b) =>
          angularDistance(selectedCluster, a) -
          angularDistance(selectedCluster, b),
      )
      .slice(0, 14);

    for (const peer of sameContinent) {
      seen.add(peer.id);
      arcs.push({
        from: [selectedCluster.lat, selectedCluster.lng],
        to: [peer.lat, peer.lng],
        kind: "peer",
      });
    }

    const otherLeads = allClusters
      .filter((c) => c.hasRegionalLead && !seen.has(c.id))
      .sort(
        (a, b) =>
          angularDistance(selectedCluster, a) -
          angularDistance(selectedCluster, b),
      )
      .slice(0, 3);

    for (const lead of otherLeads) {
      arcs.push({
        from: [selectedCluster.lat, selectedCluster.lng],
        to: [lead.lat, lead.lng],
        kind: "lead",
      });
    }
  } else {
    const continentLeads = regionalLeads
      .filter((l) => l.continent === selectedCluster.continent)
      .sort(
        (a, b) =>
          angularDistance(selectedCluster, a) -
          angularDistance(selectedCluster, b),
      );
    const targetLeads =
      continentLeads.length > 0
        ? continentLeads.slice(0, 2)
        : [...regionalLeads]
            .sort(
              (a, b) =>
                angularDistance(selectedCluster, a) -
                angularDistance(selectedCluster, b),
            )
            .slice(0, 2);

    for (const lead of targetLeads) {
      const k = getCityKey(lead);
      if (seen.has(k)) continue;
      seen.add(k);
      arcs.push({
        from: [selectedCluster.lat, selectedCluster.lng],
        to: [lead.lat, lead.lng],
        kind: "lead",
      });
    }

    const nearbyPeers = allClusters
      .filter(
        (c) =>
          !seen.has(c.id) &&
          (c.country === selectedCluster.country ||
            c.continent === selectedCluster.continent),
      )
      .sort((a, b) => {
        const sameA = a.country === selectedCluster.country ? 0 : 1;
        const sameB = b.country === selectedCluster.country ? 0 : 1;
        if (sameA !== sameB) return sameA - sameB;
        return (
          angularDistance(selectedCluster, a) -
          angularDistance(selectedCluster, b)
        );
      })
      .slice(0, 5);

    for (const peer of nearbyPeers) {
      arcs.push({
        from: [selectedCluster.lat, selectedCluster.lng],
        to: [peer.lat, peer.lng],
        kind: "peer",
      });
    }
  }

  return arcs;
}
