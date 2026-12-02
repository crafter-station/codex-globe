import { ambassadors, type Continent } from "@/data/ambassadors";

export interface GeoCity {
  city: string;
  country: string;
  continent: Continent;
  timezone: string;
  lat: number;
  lng: number;
  aliases?: string[];
}

const EXTRA_CITIES: GeoCity[] = [
  { city: "Wellington", country: "NZ", continent: "Oceania", timezone: "UTC+13", lat: -41.2865, lng: 174.7762 },
  { city: "Edinburgh", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 55.9533, lng: -3.1883 },
  { city: "Caracas", country: "VE", continent: "South America", timezone: "UTC-4", lat: 10.4806, lng: -66.9036 },
  { city: "Suwon", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.2636, lng: 127.0286 },
  { city: "Tbilisi", country: "GE", continent: "Asia", timezone: "UTC+4", lat: 41.7151, lng: 44.8271, aliases: ["თბილისი"] },
  { city: "Berrechid", country: "MA", continent: "Africa", timezone: "UTC+1", lat: 33.2655, lng: -7.5875 },
  { city: "Berkane", country: "MA", continent: "Africa", timezone: "UTC+1", lat: 34.92, lng: -2.32 },
  { city: "Trivandrum", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 8.5241, lng: 76.9366, aliases: ["Thiruvananthapuram"] },
  { city: "Bhopal", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 23.2599, lng: 77.4126 },
  { city: "Kochi", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 9.9312, lng: 76.2673 },
  { city: "Kolkata", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 22.5726, lng: 88.3639 },
  { city: "Indore", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 22.7196, lng: 75.8577 },
  { city: "Fano", country: "IT", continent: "Europe", timezone: "UTC+1", lat: 43.8428, lng: 13.0145 },
  { city: "Peshawar", country: "PK", continent: "Asia", timezone: "UTC+5", lat: 34.0151, lng: 71.5249 },
  { city: "Lagos", country: "NG", continent: "Africa", timezone: "UTC+1", lat: 6.5244, lng: 3.3792 },
  { city: "Balneário Camboriú", country: "BR", continent: "South America", timezone: "UTC-3", lat: -26.9906, lng: -48.6348, aliases: ["Balneario Camboriu"] },
  { city: "Kaunas", country: "LT", continent: "Europe", timezone: "UTC+2", lat: 54.8985, lng: 23.9036 },
  { city: "Cyberjaya", country: "MY", continent: "Asia", timezone: "UTC+8", lat: 2.9213, lng: 101.6559 },
  { city: "Linz", country: "AT", continent: "Europe", timezone: "UTC+1", lat: 48.3069, lng: 14.2858 },
  { city: "Tirana", country: "AL", continent: "Europe", timezone: "UTC+1", lat: 41.3275, lng: 19.8187 },
  { city: "Osaka", country: "JP", continent: "Asia", timezone: "UTC+9", lat: 34.6937, lng: 135.5023 },
  { city: "Busan", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 35.1796, lng: 129.0756, aliases: ["부산"] },
  { city: "Provo", country: "US", continent: "North America", timezone: "UTC-7", lat: 40.2338, lng: -111.6585 },
  { city: "Christchurch", country: "NZ", continent: "Oceania", timezone: "UTC+13", lat: -43.5321, lng: 172.6362, aliases: ["University of Canterbury"] },
  { city: "Taichung", country: "TW", continent: "Asia", timezone: "UTC+8", lat: 24.1477, lng: 120.6736, aliases: ["Helong Village", "Taichung City"] },
  { city: "Bucharest", country: "RO", continent: "Europe", timezone: "UTC+2", lat: 44.4268, lng: 26.1025, aliases: ["București", "Bucuresti"] },
  { city: "Milan", country: "IT", continent: "Europe", timezone: "UTC+1", lat: 45.4642, lng: 9.19, aliases: ["Milano"] },
  { city: "Munich", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.1351, lng: 11.582, aliases: ["München", "Munchen"] },
  { city: "Seoul", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.5665, lng: 126.978, aliases: ["종로구", "강남", "서울"] },
  { city: "Tokyo", country: "JP", continent: "Asia", timezone: "UTC+9", lat: 35.6762, lng: 139.6503, aliases: ["Minato City", "Shibuya", "Shinjuku", "Roppongi"] },
  { city: "Taipei", country: "TW", continent: "Asia", timezone: "UTC+8", lat: 25.033, lng: 121.5654, aliases: ["台北", "臺北"] },
  { city: "New Delhi", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 28.6139, lng: 77.209, aliases: ["Delhi", "Gurgaon", "Gurugram", "Noida"] },
  { city: "Bengaluru", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 12.9716, lng: 77.5946, aliases: ["Bangalore"] },
  { city: "Mumbai", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 19.076, lng: 72.8777 },
  { city: "Pune", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 18.5204, lng: 73.8567 },
  { city: "Hyderabad", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 17.385, lng: 78.4867 },
  { city: "San Francisco", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.7749, lng: -122.4194, aliases: ["SF", "Bay Area", "Palo Alto", "Mountain View"] },
  { city: "Seattle", country: "US", continent: "North America", timezone: "UTC-8", lat: 47.6062, lng: -122.3321 },
  { city: "San Diego", country: "US", continent: "North America", timezone: "UTC-8", lat: 32.7157, lng: -117.1611 },
  { city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, aliases: ["NYC", "Brooklyn", "Manhattan"] },
  { city: "Manta", country: "EC", continent: "South America", timezone: "UTC-5", lat: -0.9677, lng: -80.7089 },
  { city: "Casablanca", country: "MA", continent: "Africa", timezone: "UTC+1", lat: 33.5731, lng: -7.5898 },
  { city: "Nairobi", country: "KE", continent: "Africa", timezone: "UTC+3", lat: -1.2921, lng: 36.8219 },
  { city: "Athens", country: "GR", continent: "Europe", timezone: "UTC+2", lat: 37.9838, lng: 23.7275 },
  { city: "Lisbon", country: "PT", continent: "Europe", timezone: "UTC+0", lat: 38.7223, lng: -9.1393, aliases: ["Lisboa"] },
  { city: "Zurich", country: "CH", continent: "Europe", timezone: "UTC+1", lat: 47.3769, lng: 8.5417, aliases: ["Zürich"] },
  { city: "Lausanne", country: "CH", continent: "Europe", timezone: "UTC+1", lat: 46.5197, lng: 6.6323 },
  { city: "Geneva", country: "CH", continent: "Europe", timezone: "UTC+1", lat: 46.2044, lng: 6.1432, aliases: ["Genève"] },
  { city: "Zagreb", country: "HR", continent: "Europe", timezone: "UTC+1", lat: 45.815, lng: 15.9819 },
  { city: "Bangkok", country: "TH", continent: "Asia", timezone: "UTC+7", lat: 13.7563, lng: 100.5018 },
  { city: "Brussels", country: "BE", continent: "Europe", timezone: "UTC+1", lat: 50.8503, lng: 4.3517 },
  { city: "Dublin", country: "IE", continent: "Europe", timezone: "UTC+0", lat: 53.3498, lng: -6.2603 },
];

const seen = new Set<string>();
export const KNOWN_CITIES: GeoCity[] = [];

for (const c of EXTRA_CITIES) {
  const key = `${c.city.toLowerCase()}|${c.country}`;
  if (!seen.has(key)) {
    seen.add(key);
    KNOWN_CITIES.push(c);
  }
}

for (const amb of ambassadors) {
  const key = `${amb.city.toLowerCase()}|${amb.country}`;
  if (!seen.has(key)) {
    seen.add(key);
    KNOWN_CITIES.push({
      city: amb.city,
      country: amb.country,
      continent: amb.continent,
      timezone: amb.timezone,
      lat: amb.lat,
      lng: amb.lng,
    });
  }
}

function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestCity(
  lat: number,
  lng: number,
  maxKm = 180
): GeoCity | null {
  let best: GeoCity | null = null;
  let bestDist = maxKm;
  for (const c of KNOWN_CITIES) {
    const d = haversineKm(lat, lng, c.lat, c.lng);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best;
}

export function findCityInText(text: string): GeoCity | null {
  const haystack = norm(text);
  if (!haystack) return null;

  let bestMatch: { city: GeoCity; len: number } | null = null;

  for (const city of KNOWN_CITIES) {
    const candidates = [city.city, ...(city.aliases ?? [])];
    for (const rawName of candidates) {
      const n = norm(rawName);
      if (n.length < 2) continue;
      const isAscii = /^[a-z0-9\s.-]+$/.test(n);
      let matched = false;
      if (isAscii) {
        if (n.length < 3) continue;
        const escaped = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        matched = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(
          haystack
        );
      } else {
        matched = haystack.includes(n);
      }
      if (matched && (!bestMatch || n.length > bestMatch.len)) {
        bestMatch = { city, len: n.length };
      }
    }
  }

  return bestMatch?.city ?? null;
}

export function fallbackContinentFromCoords(lat: number, lng: number): Continent {
  if (lng < -30) return lat >= 14 ? "North America" : "South America";
  if (lng >= -25 && lng <= 55 && lat < 35) return "Africa";
  if (lng >= -25 && lng <= 45 && lat >= 35) return "Europe";
  if (lng > 110 && lat < -10) return "Oceania";
  return "Asia";
}
