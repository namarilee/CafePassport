const steps = [
  "Scouting cafes in your city...",
  "Analyzing vibes...",
  "Finding your playlists...",
  "Building your passport..."
];

export default function LoadingPassport({ city }) {
  return (
    <section
      className="glass-panel"
      style={{
        borderRadius: 32,
        padding: "32px 24px",
        display: "grid",
        gap: 28,
        placeItems: "center",
        minHeight: "58vh"
      }}
    >
      <div className="loading-stamp">
        <div className="display-font" style={{ textAlign: "center", fontSize: 20, lineHeight: 1.1 }}>
          Passport
          <br />
          Pending
        </div>
      </div>

      <div style={{ textAlign: "center", maxWidth: 520 }}>
        <p style={{ margin: "0 0 10px", letterSpacing: "0.15em", textTransform: "uppercase", fontSize: 12, color: "rgba(3,3,56,0.52)" }}>
          Agent pipeline live
        </p>
        <h2 className="display-font" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: 0 }}>
          Building {city}&apos;s cafe passport
        </h2>
      </div>

      <div style={{ width: "100%", maxWidth: 540, display: "grid", gap: 12 }}>
        {steps.map((step, index) => (
          <div
            key={step}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 16px",
              borderRadius: 16,
              background: index === 0 ? "rgba(255,184,209,0.16)" : "rgba(255,255,255,0.74)",
              border: "1px solid rgba(3,3,56,0.08)"
            }}
          >
            <span className="status-dot" />
            <span>{step.replace("your city", city)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
