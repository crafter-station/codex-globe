import sharp from "sharp";
import pngToIco from "png-to-ico";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import {
  ambassadors,
  groupAmbassadorsByCity,
  regionalLeads,
  stats,
} from "../src/data/ambassadors";
import { OPENAI_BLOSSOM_PATH } from "../src/components/logos/openai";

const OUT = join(import.meta.dir, "..", "public");
const APP = join(import.meta.dir, "..", "src", "app");

const BG = "#050713";
const EMERALD = "#4ADE9B";
const LEAD_BLUE = "#60B5FF";
const COBALT = "#3B52FF";
const PERIWINKLE = "#8DA2FF";
const TEXT = "#FFFFFF";
const MUTED = "#9CA8C7";

const clusters = groupAmbassadorsByCity(ambassadors);

function projectOrthographic(
  lat: number,
  lng: number,
  cx: number,
  cy: number,
  r: number,
  centerLat = 18,
  centerLng = -22,
) {
  const latR = (lat * Math.PI) / 180;
  const lngR = (lng * Math.PI) / 180;
  const cLat = (centerLat * Math.PI) / 180;
  const cLng = (centerLng * Math.PI) / 180;
  const dLng = lngR - cLng;

  const cosC =
    Math.sin(cLat) * Math.sin(latR) +
    Math.cos(cLat) * Math.cos(latR) * Math.cos(dLng);
  const x = cx + r * Math.cos(latR) * Math.sin(dLng);
  const y =
    cy -
    r *
      (Math.cos(cLat) * Math.sin(latR) -
        Math.sin(cLat) * Math.cos(latR) * Math.cos(dLng));
  return { x, y, z: cosC };
}

function ogGlobeLayer(cx: number, cy: number, r: number): string {
  const latLines = [-45, -20, 0, 20, 45];
  const graticules: string[] = [];

  for (const lat of latLines) {
    const pts: string[] = [];
    for (let lng = -180; lng <= 180; lng += 4) {
      const p = projectOrthographic(lat, lng, cx, cy, r);
      if (p.z > 0) pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      else if (pts.length > 1) {
        graticules.push(
          `<polyline points="${pts.join(" ")}" fill="none" stroke="${PERIWINKLE}" stroke-opacity="0.13" stroke-width="1"/>`,
        );
        pts.length = 0;
      } else {
        pts.length = 0;
      }
    }
    if (pts.length > 1) {
      graticules.push(
        `<polyline points="${pts.join(" ")}" fill="none" stroke="${PERIWINKLE}" stroke-opacity="0.13" stroke-width="1"/>`,
      );
    }
  }

  for (let lng = -150; lng <= 180; lng += 30) {
    const pts: string[] = [];
    for (let lat = -80; lat <= 80; lat += 4) {
      const p = projectOrthographic(lat, lng, cx, cy, r);
      if (p.z > 0) pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      else if (pts.length > 1) {
        graticules.push(
          `<polyline points="${pts.join(" ")}" fill="none" stroke="${PERIWINKLE}" stroke-opacity="0.12" stroke-width="1"/>`,
        );
        pts.length = 0;
      } else {
        pts.length = 0;
      }
    }
    if (pts.length > 1) {
      graticules.push(
        `<polyline points="${pts.join(" ")}" fill="none" stroke="${PERIWINKLE}" stroke-opacity="0.12" stroke-width="1"/>`,
      );
    }
  }

  const leadByName = new Map(regionalLeads.map((l) => [l.name, l]));
  const arcPairs: [string, string][] = [
    ["Daniel Green", "Aileen Villanueva"],
    ["Aileen Villanueva", "Alonso Astroza Tagle"],
    ["Daniel Green", "Andy Tyler"],
    ["Alonso Astroza Tagle", "Boris de Wit"],
    ["Andy Tyler", "Boris de Wit"],
    ["Boris de Wit", "Maximilian Jendrall"],
    ["Maximilian Jendrall", "Alex Gavrilescu"],
  ];

  const arcsSvg = arcPairs
    .map(([aName, bName]) => {
      const a = leadByName.get(aName);
      const b = leadByName.get(bName);
      if (!a || !b) return "";
      const p1 = projectOrthographic(a.lat, a.lng, cx, cy, r);
      const p2 = projectOrthographic(b.lat, b.lng, cx, cy, r);
      if (p1.z <= -0.05 || p2.z <= -0.05) return "";
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const dx = mx - cx;
      const dy = my - cy;
      const len = Math.hypot(dx, dy) || 1;
      const lift = 36;
      const qx = mx + (dx / len) * lift;
      const qy = my + (dy / len) * lift - 18;
      return `<path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}" fill="none" stroke="url(#arcGrad)" stroke-width="2" stroke-linecap="round" opacity="0.85"/>`;
    })
    .join("\n    ");

  const dotsSvg = clusters
    .map((cluster) => {
      const p = projectOrthographic(cluster.lat, cluster.lng, cx, cy, r);
      if (p.z < -0.04) return "";
      const opacity = Math.max(0.28, Math.min(1, p.z + 0.35));
      const dotR = cluster.hasRegionalLead
        ? 5.5
        : 3.2 + Math.min(cluster.ambassadors.length - 1, 6) * 0.45;
      const color = cluster.hasRegionalLead ? LEAD_BLUE : EMERALD;
      const halo = cluster.hasRegionalLead
        ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(dotR + 5).toFixed(1)}" fill="${LEAD_BLUE}" opacity="${(opacity * 0.22).toFixed(2)}"/>`
        : "";
      return `${halo}<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${dotR.toFixed(1)}" fill="${color}" opacity="${opacity.toFixed(2)}"/>`;
    })
    .join("\n    ");

  return `
    <circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="url(#sphereHalo)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sphereFill)" stroke="${PERIWINKLE}" stroke-opacity="0.24" stroke-width="1.5"/>
    ${graticules.join("\n    ")}
    ${arcsSvg}
    ${dotsSvg}
  `;
}

function ogSvg(width: number, height: number) {
  const globeCx = width * 0.78;
  const globeCy = height * 0.52;
  const globeR = height * 0.46;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="bgCobalt" cx="76%" cy="46%" r="62%">
      <stop offset="0%" stop-color="${COBALT}" stop-opacity="0.46"/>
      <stop offset="52%" stop-color="#1A268A" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${BG}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgTopLeft" cx="12%" cy="14%" r="48%">
      <stop offset="0%" stop-color="${PERIWINKLE}" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="${BG}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sphereHalo" cx="50%" cy="50%" r="50%">
      <stop offset="70%" stop-color="${COBALT}" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="${COBALT}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sphereFill" cx="35%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#1B2559" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#070B1E" stop-opacity="0.96"/>
    </radialGradient>
    <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${LEAD_BLUE}"/>
      <stop offset="100%" stop-color="${EMERALD}"/>
    </linearGradient>
    <linearGradient id="titleAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#9EB2FF"/>
      <stop offset="100%" stop-color="${LEAD_BLUE}"/>
    </linearGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="${BG}"/>
  <rect width="${width}" height="${height}" fill="url(#bgCobalt)"/>
  <rect width="${width}" height="${height}" fill="url(#bgTopLeft)"/>

  ${ogGlobeLayer(globeCx, globeCy, globeR)}

  <g transform="translate(76, 68)">
    <svg width="34" height="34" viewBox="100 100 411 411" fill="none">
      <path fill-rule="evenodd" clip-rule="evenodd" d="${OPENAI_BLOSSOM_PATH}" fill="${TEXT}"/>
    </svg>
    <text x="46" y="25" font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="25" font-weight="600" fill="${TEXT}" letter-spacing="-0.4">
      ChatGPT
    </text>
    <text x="155" y="25" font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="23" font-weight="500" fill="${PERIWINKLE}" letter-spacing="-0.3">
      Codex
    </text>
  </g>

  <text x="76" y="${height * 0.43}" font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="60" font-weight="700" fill="${TEXT}" letter-spacing="-1.6">
    Codex Ambassadors
  </text>
  <text x="76" y="${height * 0.43 + 68}" font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="56" font-weight="700" fill="url(#titleAccent)" letter-spacing="-1.4">
    Global Map
  </text>

  <text x="76" y="${height * 0.43 + 126}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" fill="${MUTED}">
    ${stats.ambassadorsWithCity} ambassadors / ${stats.countries} countries / ${stats.cities} cities / ${stats.regionalLeads} leads
  </text>

  <g transform="translate(76, ${height * 0.43 + 154})">
    <circle cx="5" cy="0" r="4.5" fill="${EMERALD}"/>
    <text x="17" y="4.5" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="${MUTED}">Ambassadors</text>
    <circle cx="132" cy="0" r="4.5" fill="${LEAD_BLUE}"/>
    <text x="144" y="4.5" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="${MUTED}">Regional Leads</text>
    <text x="272" y="4.5" font-family="ui-monospace, monospace" font-size="13" fill="${PERIWINKLE}">3D Globe + Flat Band</text>
  </g>

  <text x="76" y="${height - 48}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="15" fill="${MUTED}" opacity="0.85">
    codex-globe.vercel.app
  </text>
</svg>`;
}

function faviconSvg(size: number) {
  const pad = size * 0.19;
  const iconSize = size - pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="tileBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E32D6"/>
      <stop offset="55%" stop-color="#334BFF"/>
      <stop offset="100%" stop-color="#6F86FF"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#tileBg)"/>
  <svg x="${pad}" y="${pad}" width="${iconSize}" height="${iconSize}" viewBox="100 100 411 411" fill="none">
    <path fill-rule="evenodd" clip-rule="evenodd" d="${OPENAI_BLOSSOM_PATH}" fill="#FFFFFF"/>
  </svg>
</svg>`;
}

async function generateOg() {
  const svg = ogSvg(1200, 630);
  await sharp(Buffer.from(svg)).png().toFile(join(OUT, "og.png"));
  console.log("  og.png (1200x630)");
}

async function generateOgTwitter() {
  const svg = ogSvg(1200, 600);
  await sharp(Buffer.from(svg)).png().toFile(join(OUT, "og-twitter.png"));
  console.log("  og-twitter.png (1200x600)");
}

async function generateFavicon() {
  const sizes = [16, 32, 48];
  const pngs: Buffer[] = [];

  for (const size of sizes) {
    const svg = faviconSvg(size * 4);
    const png = await sharp(Buffer.from(svg))
      .resize(size, size)
      .png()
      .toBuffer();
    pngs.push(png);
  }

  const ico = await pngToIco(pngs);
  await writeFile(join(APP, "favicon.ico"), ico);
  console.log("  favicon.ico (16/32/48)");

  const svg192 = faviconSvg(192);
  await sharp(Buffer.from(svg192)).png().toFile(join(OUT, "icon-192.png"));
  console.log("  icon-192.png");

  const svg512 = faviconSvg(512);
  await sharp(Buffer.from(svg512)).png().toFile(join(OUT, "icon-512.png"));
  console.log("  icon-512.png");

  const appleSvg = faviconSvg(180);
  await sharp(Buffer.from(appleSvg))
    .png()
    .toFile(join(OUT, "apple-touch-icon.png"));
  console.log("  apple-touch-icon.png");
}

console.log("Generating ChatGPT Codex brand assets...");
await Promise.all([generateOg(), generateOgTwitter(), generateFavicon()]);
console.log("Done.");
