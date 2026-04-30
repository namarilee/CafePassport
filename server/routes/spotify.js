import { getCache, setCache } from "../lib/cache.js";
import { spotifyEmbedUrl } from "../lib/helpers.js";

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const API_URL = "https://api.spotify.com/v1/search";

async function getSpotifyToken({ clientId, clientSecret }) {
  const cached = getCache("spotify-token");
  if (cached) return cached;

  const tokenRes = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`
    },
    body: "grant_type=client_credentials"
  });

  if (!tokenRes.ok) {
    throw new Error(`Spotify auth failed: ${await tokenRes.text()}`);
  }

  const tokenPayload = await tokenRes.json();
  setCache("spotify-token", tokenPayload.access_token, (tokenPayload.expires_in - 60) * 1000);
  return tokenPayload.access_token;
}

export async function findPlaylist({ clientId, clientSecret, query }) {
  if (!clientId || !clientSecret) {
    return {
      name: "Lo-fi Study Cafe",
      url: "https://open.spotify.com/playlist/37i9dQZF1DX8NTLI2TtZa6",
      embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DX8NTLI2TtZa6"
    };
  }

  const token = await getSpotifyToken({ clientId, clientSecret });

  async function search(searchQuery) {
    const searchRes = await fetch(
      `${API_URL}?q=${encodeURIComponent(searchQuery)}&type=playlist&limit=1`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!searchRes.ok) {
      throw new Error(`Spotify search failed: ${await searchRes.text()}`);
    }

    const payload = await searchRes.json();
    return payload.playlists?.items?.[0] || null;
  }

  let playlist = await search(query);
  if (!playlist) {
    playlist = await search("lo-fi study cafe playlist");
  }

  if (!playlist) {
    return {
      name: "Lo-fi Study Cafe",
      url: "https://open.spotify.com/playlist/37i9dQZF1DX8NTLI2TtZa6",
      embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DX8NTLI2TtZa6"
    };
  }

  return {
    name: playlist.name,
    url: playlist.external_urls?.spotify || "",
    embedUrl: spotifyEmbedUrl(playlist.external_urls?.spotify || "")
  };
}
