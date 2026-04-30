const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

async function openAiChat({ apiKey, messages, temperature = 0.4, maxTokens = 220 }) {
  const response = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o",
      temperature,
      max_tokens: maxTokens,
      response_format: { type: "json_object" },
      messages
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`OpenAI request failed: ${details}`);
  }

  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("OpenAI returned an empty response.");
  }

  return JSON.parse(content);
}

export async function analyzeCafePhoto({ apiKey, photoUrl, fallbackName }) {
  if (!apiKey || !photoUrl) {
    return {
      aesthetic: ["cozy", "local", "coffee-forward"],
      spotifyQuery: "cozy cafe playlist",
      mood: "warm",
      note: `${fallbackName} looks inviting and locally loved.`
    };
  }

  try {
    return await openAiChat({
      apiKey,
      maxTokens: 200,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: photoUrl }
            },
            {
              type: "text",
              text: `Analyze this cafe photo and return JSON with keys:
              aesthetic: array of exactly 3 short vibe descriptors,
              spotifyQuery: a short search query for a matching Spotify playlist,
              mood: one word mood,
              note: one concise sentence about the cafe atmosphere.
              Return JSON only.`
            }
          ]
        }
      ]
    });
  } catch {
    return {
      aesthetic: ["minimal", "warm", "local"],
      spotifyQuery: "minimal cafe playlist",
      mood: "cozy",
      note: `${fallbackName} has a calm cafe energy that suits a slow afternoon.`
    };
  }
}

export async function summarizeDrinkAndCity({ apiKey, reviews, city, cafeName }) {
  if (!apiKey) {
    return {
      signatureDrink: "House matcha latte",
      citySummary: `${city} rewards travelers who look beyond the obvious, with coffee culture shaped by neighborhood rituals and independently run spaces.`
    };
  }

  const joinedReviews = (reviews || [])
    .map((review) => review.text || "")
    .filter(Boolean)
    .slice(0, 8)
    .join("\n");

  try {
    return await openAiChat({
      apiKey,
      temperature: 0.5,
      maxTokens: 220,
      messages: [
        {
          role: "user",
          content: `Using these cafe reviews, return JSON with:
          signatureDrink: the most-mentioned or most distinctive drink for ${cafeName},
          citySummary: one sentence summarizing ${city}'s coffee culture in a stylish travel-editor voice.
          Reviews:
          ${joinedReviews || "No review text available."}
          Return JSON only.`
        }
      ]
    });
  } catch {
    return {
      signatureDrink: "Seasonal espresso special",
      citySummary: `${city} has a cafe scene where design-minded spaces and neighborhood regulars still shape the best stops.`
    };
  }
}
