export async function fetchCityHeroImage({ accessKey, city }) {
  if (!accessKey) {
    return {
      url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      creditName: "Unsplash",
      creditUrl: "https://unsplash.com"
    };
  }

  const response = await fetch(
    `https://api.unsplash.com/photos/random?query=${encodeURIComponent(`${city} city cafe`)}&orientation=landscape&client_id=${accessKey}`
  );

  if (!response.ok) {
    throw new Error(`Unsplash request failed: ${await response.text()}`);
  }

  const payload = await response.json();
  return {
    url: payload.urls?.regular || payload.urls?.full,
    creditName: payload.user?.name || "Unsplash",
    creditUrl: payload.user?.links?.html || "https://unsplash.com"
  };
}
