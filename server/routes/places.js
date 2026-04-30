import { getCache, setCache } from "../lib/cache.js";
import {
  buildMapUrl,
  buildPhotoUrl,
  buildPriceLabel,
  isIndependentCafe,
  neighborhoodFromVicinity,
  priceEstimateUSD,
  weatherLabel
} from "../lib/helpers.js";

const ONE_HOUR = 60 * 60 * 1000;

async function googleFetch(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Google Places request failed: ${await response.text()}`);
  }
  const payload = await response.json();
  if (payload.status && payload.status !== "OK" && payload.status !== "ZERO_RESULTS") {
    throw new Error(`Google Places error: ${payload.status}`);
  }
  return payload;
}

async function geocodeCity({ apiKey, city }) {
  const payload = await googleFetch(
    `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(city)}&key=${apiKey}`
  );

  const result = payload.results?.[0];
  const location = result?.geometry?.location;
  const countryComponent = result?.address_components?.find((component) =>
    component.types?.includes("country")
  );

  if (!location) {
    throw new Error(`Unable to geocode city "${city}".`);
  }

  return {
    lat: location.lat,
    lng: location.lng,
    country: countryComponent?.long_name || "Unknown"
  };
}

async function textSearch({ apiKey, city, radius }) {
  const radiusPart = radius ? `&radius=${radius}` : "";
  const payload = await googleFetch(
    `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(`specialty coffee cafe in ${city}`)}&type=cafe${radiusPart}&key=${apiKey}`
  );
  return payload.results || [];
}

async function getPlaceDetails({ apiKey, placeId }) {
  const payload = await googleFetch(
    `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=place_id,name,rating,user_ratings_total,photos,reviews,price_level,vicinity,geometry,url,formatted_address&key=${apiKey}`
  );
  return payload.result;
}

async function fetchNearbySpots({ apiKey, lat, lng }) {
  const types = ["book_store", "clothing_store", "park"];

  const requests = types.map(async (type) => {
    const payload = await googleFetch(
      `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=300&type=${type}&key=${apiKey}`
    );
    return payload.results?.[0]?.name;
  });

  const results = await Promise.all(requests);
  return results.filter(Boolean).slice(0, 2);
}

async function fetchWeather({ lat, lng }) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`
  );
  if (!response.ok) {
    return {
      temperatureC: 20,
      label: "Clear"
    };
  }
  const payload = await response.json();
  return {
    temperatureC: Math.round(payload.current_weather?.temperature ?? 20),
    label: weatherLabel(payload.current_weather?.weathercode)
  };
}

async function fetchExchangeRate(country) {
  if (!country || /united states/i.test(country)) return 1;
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!response.ok) return 1;
    const payload = await response.json();
    const fallbackRates = {
      Japan: "JPY",
      Denmark: "DKK",
      Australia: "AUD",
      Portugal: "EUR",
      France: "EUR",
      Spain: "EUR",
      Italy: "EUR",
      Korea: "KRW",
      "South Korea": "KRW"
    };
    const currency = fallbackRates[country];
    if (!currency || !payload.rates?.[currency]) return 1;
    return 1 / payload.rates[currency];
  } catch {
    return 1;
  }
}

export async function fetchCityCafeBaseData({ apiKey, city }) {
  const cacheKey = `city-base:${city.toLowerCase()}`;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  const geo = await geocodeCity({ apiKey, city });
  let searchResults = await textSearch({ apiKey, city });
  if (searchResults.length < 8) {
    searchResults = await textSearch({ apiKey, city, radius: 10000 });
  }

  const independent = searchResults.filter((place) => isIndependentCafe(place.name)).slice(0, 15);
  const details = await Promise.all(
    independent.map((place) => getPlaceDetails({ apiKey, placeId: place.place_id }))
  );

  const weather = await fetchWeather({ lat: geo.lat, lng: geo.lng });
  const exchangeRate = await fetchExchangeRate(geo.country);

  const cafes = await Promise.all(
    details.map(async (detail) => {
      const lat = detail.geometry?.location?.lat;
      const lng = detail.geometry?.location?.lng;
      const nearbySpots =
        lat && lng ? await fetchNearbySpots({ apiKey, lat, lng }) : [];

      const firstPhoto = detail.photos?.[0]?.photo_reference;

      return {
        placeId: detail.place_id || detail.name,
        name: detail.name,
        rating: detail.rating || 0,
        userRatingsTotal: detail.user_ratings_total || 0,
        reviews: detail.reviews || [],
        priceLevel: detail.price_level,
        priceLabel: buildPriceLabel(detail.price_level),
        priceUSD: priceEstimateUSD(detail.price_level, exchangeRate),
        address: detail.formatted_address || detail.vicinity || "",
        vicinity: detail.vicinity || detail.formatted_address || "",
        neighborhood: neighborhoodFromVicinity(detail.vicinity || detail.formatted_address || "", city),
        lat,
        lng,
        image: buildPhotoUrl(firstPhoto, apiKey),
        mapUrl: detail.url || buildMapUrl({ name: detail.name, address: detail.formatted_address, lat, lng }),
        nearbySpots
      };
    })
  );

  const payload = {
    geo,
    weather,
    exchangeRate,
    cafes
  };

  setCache(cacheKey, payload, ONE_HOUR);
  return payload;
}
