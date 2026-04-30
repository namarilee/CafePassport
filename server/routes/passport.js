import express from "express";
import { clampResults, scoreHiddenGem } from "../lib/helpers.js";
import { fetchCityCafeBaseData } from "./places.js";
import { analyzeCafePhoto, summarizeDrinkAndCity } from "./openai.js";
import { findPlaylist } from "./spotify.js";
import { fetchCityHeroImage } from "./unsplash.js";

const router = express.Router();

router.get("/:city", async (req, res) => {
  const city = req.params.city;
  const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;
  const openAiApiKey = process.env.OPENAI_API_KEY;
  const spotifyClientId = process.env.SPOTIFY_CLIENT_ID;
  const spotifyClientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const unsplashAccessKey = process.env.UNSPLASH_ACCESS_KEY;

  if (!googleApiKey) {
    return res.status(500).json({
      error: "Missing GOOGLE_PLACES_API_KEY on the server."
    });
  }

  try {
    const [baseData, heroImage] = await Promise.all([
      fetchCityCafeBaseData({ apiKey: googleApiKey, city }),
      fetchCityHeroImage({ accessKey: unsplashAccessKey, city }).catch(() => ({
        url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
        creditName: "Unsplash",
        creditUrl: "https://unsplash.com"
      }))
    ]);

    if (!baseData.cafes.length) {
      return res.status(404).json({
        error: `No independent cafes were found for ${city}. Try a nearby larger city or metro area.`
      });
    }

    const cafesWithAnalysis = await Promise.all(
      baseData.cafes.map(async (cafe) => {
        const vision = await analyzeCafePhoto({
          apiKey: openAiApiKey,
          photoUrl: cafe.image || heroImage.url,
          fallbackName: cafe.name
        });

        const [playlist, drinkSummary] = await Promise.all([
          findPlaylist({
            clientId: spotifyClientId,
            clientSecret: spotifyClientSecret,
            query: vision.spotifyQuery || `${vision.aesthetic?.join(" ")} cafe playlist`
          }),
          summarizeDrinkAndCity({
            apiKey: openAiApiKey,
            reviews: cafe.reviews,
            city,
            cafeName: cafe.name
          })
        ]);

        const enriched = {
          ...cafe,
          aesthetic: (vision.aesthetic || ["cozy", "local", "minimal"]).slice(0, 3),
          mood: vision.mood || "warm",
          note: vision.note || `${cafe.name} feels like a neighborhood favorite.`,
          playlist,
          signatureDrink: drinkSummary.signatureDrink || "House special",
          hiddenGemScore: 0
        };

        enriched.hiddenGemScore = scoreHiddenGem(enriched);
        return enriched;
      })
    );

    const sorted = cafesWithAnalysis
      .sort((a, b) => b.hiddenGemScore - a.hiddenGemScore)
      .slice(0, 8);

    const citySummarySource = cafesWithAnalysis[0];
    const citySummary = await summarizeDrinkAndCity({
      apiKey: openAiApiKey,
      reviews: citySummarySource?.reviews || [],
      city,
      cafeName: citySummarySource?.name || city
    });

    res.json({
      city: {
        name: city,
        country: baseData.geo.country,
        weather: baseData.weather,
        heroImage,
        summary: citySummary.citySummary
      },
      cafes: clampResults(sorted, 6, 8)
    });
  } catch (error) {
    res.status(500).json({
      error: error.message || "Failed to build the cafe passport."
    });
  }
});

export default router;
