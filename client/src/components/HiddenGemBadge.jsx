export default function HiddenGemBadge({ score }) {
  let background = "var(--stamp-gray)";
  if (score >= 75) background = "var(--stamp-green)";
  else if (score >= 50) background = "var(--stamp-amber)";

  return (
    <div
      className="stamp-ring"
      style={{
        width: 88,
        height: 88,
        borderRadius: 999,
        background,
        color: "#fffaf3",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: 10,
        flexShrink: 0,
        boxShadow: "0 12px 20px rgba(3, 3, 56, 0.14)"
      }}
    >
      <div>
        <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em" }}>Hidden Gem</div>
        <div className="display-font" style={{ fontSize: 30, lineHeight: 1 }}>
          {score}
        </div>
      </div>
    </div>
  );
}
