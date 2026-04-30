"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import CafeCard from "@/components/CafeCard";
import CityHeader from "@/components/CityHeader";
import LoadingPassport from "@/components/LoadingPassport";
import NeighborhoodFilter from "@/components/NeighborhoodFilter";
import { API_BASE_URL } from "@/lib/config";

export default function PassportPage({ citySlug }) {
  const city = decodeURIComponent(citySlug);
  const [activeNeighborhood, setActiveNeighborhood] = useState("All");
  const [state, setState] = useState({
    loading: true,
    error: "",
    data: null
  });

  useEffect(() => {
    let cancelled = false;

    async function loadPassport() {
      try {
        setState({ loading: true, error: "", data: null });
        const response = await fetch(`${API_BASE_URL}/api/passport/${encodeURIComponent(city)}`);
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.error || "Unable to build your passport right now.");
        }

        if (!cancelled) {
          setState({ loading: false, error: "", data: payload });
        }
      } catch (error) {
        if (!cancelled) {
          setState({
            loading: false,
            error: error.message || "Something went wrong while building the passport.",
            data: null
          });
        }
      }
    }

    loadPassport();

    return () => {
      cancelled = true;
    };
  }, [city]);

  const neighborhoods = useMemo(() => {
    if (!state.data) return [];
    return [...new Set(state.data.cafes.map((cafe) => cafe.neighborhood))];
  }, [state.data]);

  const cafes = useMemo(() => {
    if (!state.data) return [];
    if (activeNeighborhood === "All") return state.data.cafes;
    return state.data.cafes.filter((cafe) => cafe.neighborhood === activeNeighborhood);
  }, [activeNeighborhood, state.data]);

  function handleExport() {
    if (typeof window === "undefined") return;
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: `${city} Cafe Passport`,
        text: `Take a look at my Cafe Passport for ${city}.`,
        url: shareUrl
      }).catch(() => {});
      return;
    }

    navigator.clipboard.writeText(shareUrl).catch(() => {});
    window.print();
  }

  if (state.loading) {
    return (
      <main className="page-shell" style={{ padding: "28px 0 48px" }}>
        <LoadingPassport city={city} />
      </main>
    );
  }

  if (state.error) {
    return (
      <main className="page-shell" style={{ padding: "28px 0 48px", display: "grid", gap: 20 }}>
        <Link href="/" style={{ textDecoration: "underline" }}>
          Back to search
        </Link>
        <section className="glass-panel" style={{ borderRadius: 24, padding: 24 }}>
          <h1 className="display-font" style={{ marginTop: 0, fontSize: 40 }}>
            Passport unavailable
          </h1>
          <p style={{ marginBottom: 0 }}>{state.error}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell" style={{ padding: "28px 0 48px", display: "grid", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Link href="/" style={{ textDecoration: "underline" }}>
          Back to search
        </Link>
        <button
          type="button"
          onClick={handleExport}
          style={{
            border: 0,
            borderRadius: 999,
            background: "var(--pink)",
            color: "var(--ink)",
            padding: "14px 18px",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Save My Passport
        </button>
      </div>

      <CityHeader city={state.data.city} />

      <section className="glass-panel" style={{ borderRadius: 24, padding: 20, display: "grid", gap: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 18, flexWrap: "wrap", alignItems: "flex-start" }}>
          <div>
            <p style={{ margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.14em", fontSize: 12, color: "rgba(3,3,56,0.5)" }}>
              Neighborhood filter
            </p>
            <h2 className="display-font" style={{ margin: 0, fontSize: 36 }}>
              Curated Stops
            </h2>
          </div>
          <div style={{ maxWidth: 460, color: "rgba(3,3,56,0.72)", lineHeight: 1.6 }}>
            Sorted by Hidden Gem score so the most atmospheric, under-the-radar cafes rise to the top.
          </div>
        </div>

        <NeighborhoodFilter
          neighborhoods={neighborhoods}
          active={activeNeighborhood}
          onChange={setActiveNeighborhood}
        />
      </section>

      <section className="passport-grid">
        {cafes.map((cafe) => (
          <CafeCard key={cafe.placeId} cafe={cafe} fallbackImage={state.data.city.heroImage.url} />
        ))}
      </section>
    </main>
  );
}
