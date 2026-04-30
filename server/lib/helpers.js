export const CHAIN_KEYWORDS = [
  "starbucks",
  "dunkin",
  "costa",
  "pret",
  "tim hortons",
  "mccafe"
];

const WEATHER_CODES = {
  0: "Clear",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Dense drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  95: "Thunderstorm"
};

export function isIndependentCafe(name = "") {
  const normalized = name.toLowerCase();
  return !CHAIN_KEYWORDS.some((keyword) => normalized.includes(keyword));
}

export function neighborhoodFromVicinity(vicinity = "", city = "") {
  const parts = vicinity
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  const cityLower = city.toLowerCase();
  const candidate = parts.find((part) => part.toLowerCase() !== cityLower);
  return candidate || parts[0] || "Central";
}

export function clampResults(list, min = 6, max = 8) {
  if (list.length <= max) return list;
  return list.slice(0, Math.max(min, max));
}

export function weatherLabel(code) {
  return WEATHER_CODES[code] || "Current weather";
}

export function scoreHiddenGem(cafe) {
  let score = 0;
  if ((cafe.rating || 0) >= 4.3) score += 30;
  if ((cafe.userRatingsTotal || 0) < 500) score += 25;
  if ((cafe.priceLevel ?? 3) <= 2) score += 20;

  const aestheticText = (cafe.aesthetic || []).join(" ").toLowerCase();
  if (["cozy", "minimal", "local"].some((term) => aestheticText.includes(term))) {
    score += 25;
  }

  return score;
}

export function buildPriceLabel(priceLevel) {
  if (typeof priceLevel !== "number") return "";
  return "$".repeat(Math.max(1, Math.min(priceLevel, 4)));
}

export function buildMapUrl({ name, address, lat, lng }) {
  if (lat && lng) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lng}`)}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${address}`)}`;
}

export function spotifyEmbedUrl(url = "") {
  if (!url.includes("open.spotify.com")) return "";
  return url.replace("open.spotify.com/", "open.spotify.com/embed/");
}

export function buildPhotoUrl(photoReference, apiKey, maxWidth = 1200) {
  if (!photoReference || !apiKey) return "";
  return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=${maxWidth}&photo_reference=${encodeURIComponent(photoReference)}&key=${apiKey}`;
}

export function priceEstimateUSD(priceLevel, exchangeRate = 1) {
  if (!priceLevel) return "";
  const localTypical = priceLevel * 2.75;
  const usd = localTypical * exchangeRate;
  return `about $${usd.toFixed(2)} USD`;
}
