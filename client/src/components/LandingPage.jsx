"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatCitySlug } from "@/lib/config";

const exampleCities = ["Tokyo", "Melbourne", "Copenhagen"];

export default function LandingPage() {
  const [city, setCity] = useState("");
  const router = useRouter();

  function submitCity(value) {
    const target = value.trim();
    if (!target) return;
    router.push(`/passport/${formatCitySlug(target)}`);
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px 0" }}>
      <section
        className="page-shell glass-panel"
        style={{
          borderRadius: "32px",
          overflow: "hidden",
          minHeight: "88vh",
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr"
        }}
      >
        <div
          className="hero-gradient"
          style={{ padding: "48px", color: "#fffaf3", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: 12 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                display: "inline-block",
                background: "var(--pink)"
              }}
            />
            Cafe Passport
          </div>

          <div style={{ maxWidth: 560 }}>
            <p style={{ margin: "0 0 14px", color: "rgba(255,250,243,0.75)", textTransform: "uppercase", letterSpacing: "0.15em", fontSize: 12 }}>
              Curated city guides for coffee-minded travelers
            </p>
            <h1 className="display-font text-balance" style={{ margin: 0, fontSize: "clamp(3.25rem, 7vw, 6.8rem)", lineHeight: 0.95 }}>
              Find the cafes worth the detour.
            </h1>
            <p className="text-balance" style={{ maxWidth: 500, fontSize: 18, lineHeight: 1.6, color: "rgba(255,250,243,0.78)", marginTop: 24 }}>
              Search a city and get a beautifully ranked passport of independent coffee and matcha spots, each with its own vibe, soundtrack, signature drink, and neighborhood context.
            </p>
          </div>

          <div className="landing-grid">
            {[
              "Independent-only filtering so chains stay out of frame",
              "AI vibe analysis from cafe imagery and reviews",
              "Passport cards designed to feel collectible and shareable"
            ].map((item) => (
              <div
                key={item}
                style={{
                  border: "1px solid rgba(255,250,243,0.14)",
                  background: "rgba(255,255,255,0.07)",
                  borderRadius: 20,
                  padding: 18,
                  lineHeight: 1.5
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "48px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}>
          <div>
            <p style={{ margin: "0 0 12px", color: "rgba(3,3,56,0.55)", textTransform: "uppercase", letterSpacing: "0.13em", fontSize: 12 }}>
              Start a passport
            </p>
            <h2 className="display-font" style={{ fontSize: 42, lineHeight: 1.05, margin: 0 }}>
              Your next favorite cafe is probably hiding two streets over.
            </h2>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              submitCity(city);
            }}
            style={{
              display: "grid",
              gap: 14,
              padding: 20,
              borderRadius: 24,
              background: "rgba(255,255,255,0.74)",
              border: "1px solid var(--border-soft)"
            }}
          >
            <label htmlFor="city-search" style={{ fontSize: 14, color: "rgba(3,3,56,0.62)" }}>
              Enter a city
            </label>
            <input
              id="city-search"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Tokyo, Lisbon, Seoul..."
              style={{
                width: "100%",
                borderRadius: 18,
                border: "1px solid rgba(3,3,56,0.12)",
                background: "#fffdf9",
                padding: "18px 20px",
                fontSize: 18,
                outline: "none"
              }}
            />
            <button
              type="submit"
              style={{
                border: 0,
                borderRadius: 999,
                padding: "16px 20px",
                background: "var(--ink)",
                color: "#fffaf3",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Build my passport
            </button>
          </form>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {exampleCities.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => submitCity(example)}
                style={{
                  borderRadius: 999,
                  border: "1px solid rgba(3,3,56,0.1)",
                  padding: "12px 16px",
                  background: "#fffaf3",
                  cursor: "pointer"
                }}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
