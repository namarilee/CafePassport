export default function CityHeader({ city }) {
  return (
    <section
      className="glass-panel"
      style={{
        borderRadius: 32,
        overflow: "hidden",
        position: "relative",
        minHeight: 360
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(180deg, rgba(3,3,56,0.18), rgba(3,3,56,0.78)), url(${city.heroImage.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      <div style={{ position: "relative", zIndex: 1, color: "#fffaf3", padding: "40px 32px", display: "grid", gap: 18 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <span
            style={{
              background: "rgba(255,250,243,0.14)",
              border: "1px solid rgba(255,250,243,0.2)",
              borderRadius: 999,
              padding: "10px 14px"
            }}
          >
            {city.country}
          </span>
          <span
            style={{
              background: "rgba(122, 158, 126, 0.22)",
              border: "1px solid rgba(255,250,243,0.18)",
              borderRadius: 999,
              padding: "10px 14px"
            }}
          >
            {city.weather.temperatureC}°C · {city.weather.label}
          </span>
        </div>

        <div style={{ maxWidth: 720 }}>
          <p style={{ textTransform: "uppercase", letterSpacing: "0.14em", fontSize: 12, marginBottom: 8, color: "rgba(255,250,243,0.7)" }}>
            City Coffee Note
          </p>
          <h1 className="display-font text-balance" style={{ margin: 0, fontSize: "clamp(2.8rem, 6vw, 5.5rem)", lineHeight: 0.95 }}>
            {city.name}
          </h1>
          <p style={{ marginTop: 14, maxWidth: 620, fontSize: 18, lineHeight: 1.7, color: "rgba(255,250,243,0.86)" }}>
            {city.summary}
          </p>
        </div>
      </div>
    </section>
  );
}
