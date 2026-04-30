import HiddenGemBadge from "@/components/HiddenGemBadge";

function MoneyLine({ priceLabel, priceUSD }) {
  if (!priceLabel && !priceUSD) return null;

  return (
    <p style={{ margin: 0, color: "rgba(3,3,56,0.68)" }}>
      <strong>Typical spend:</strong> {priceLabel || "Local pricing"} {priceUSD ? `· ${priceUSD}` : ""}
    </p>
  );
}

export default function CafeCard({ cafe, fallbackImage }) {
  return (
    <article
      className="glass-panel"
      style={{
        borderRadius: 24,
        overflow: "hidden",
        display: "grid",
        alignContent: "start"
      }}
    >
      <div
        style={{
          minHeight: 220,
          backgroundImage: `linear-gradient(180deg, rgba(3,3,56,0.08), rgba(3,3,56,0.32)), url(${cafe.image || fallbackImage})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          position: "relative",
          padding: 18,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start"
        }}
      >
        <div
          style={{
            background: "rgba(255,250,243,0.86)",
            borderRadius: 999,
            padding: "10px 14px",
            fontSize: 13
          }}
        >
          {cafe.neighborhood}
        </div>
        <HiddenGemBadge score={cafe.hiddenGemScore} />
      </div>

      <div style={{ padding: 22, display: "grid", gap: 16 }}>
        <div style={{ display: "grid", gap: 8 }}>
          <h2 className="display-font" style={{ margin: 0, fontSize: 34, lineHeight: 0.95 }}>
            {cafe.name}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {cafe.aesthetic.map((tag) => (
              <span
                key={tag}
                style={{
                  borderRadius: 999,
                  padding: "7px 12px",
                  background: "var(--terracotta)",
                  color: "#fffaf3",
                  fontSize: 13
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "rgba(255, 184, 209, 0.12)",
            border: "1px solid rgba(255, 184, 209, 0.3)",
            borderRadius: 18,
            padding: 16
          }}
        >
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(3,3,56,0.55)", marginBottom: 6 }}>
            Signature drink
          </div>
          <div className="display-font" style={{ fontSize: 24 }}>
            {cafe.signatureDrink}
          </div>
        </div>

        <div style={{ display: "grid", gap: 10, color: "rgba(3,3,56,0.82)", lineHeight: 1.6 }}>
          <p style={{ margin: 0 }}>{cafe.note}</p>
          <p style={{ margin: 0 }}>
            <strong>Playlist mood:</strong>{" "}
            <a href={cafe.playlist.url} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
              {cafe.playlist.name}
            </a>
          </p>
          <MoneyLine priceLabel={cafe.priceLabel} priceUSD={cafe.priceUSD} />
          <p style={{ margin: 0 }}>
            <strong>Rating:</strong> {cafe.rating} ({cafe.userRatingsTotal} reviews)
          </p>
          <p style={{ margin: 0 }}>
            <strong>Nearby:</strong> {cafe.nearbySpots.join(" · ")}
          </p>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          {cafe.playlist.embedUrl ? (
            <iframe
              src={cafe.playlist.embedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ borderRadius: 16 }}
              title={`${cafe.name} playlist`}
            />
          ) : null}

          <a
            href={cafe.mapUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              borderRadius: 999,
              border: "1px solid rgba(3,3,56,0.1)",
              padding: "12px 16px",
              display: "inline-flex",
              justifyContent: "center",
              background: "#fffdf9"
            }}
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </article>
  );
}
