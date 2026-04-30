"use client";

export default function NeighborhoodFilter({ neighborhoods, active, onChange }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {["All", ...neighborhoods].map((name) => {
        const selected = active === name;
        return (
          <button
            key={name}
            type="button"
            onClick={() => onChange(name)}
            style={{
              borderRadius: 999,
              border: selected ? "1px solid transparent" : "1px solid rgba(3,3,56,0.1)",
              background: selected ? "var(--ink)" : "rgba(255,255,255,0.72)",
              color: selected ? "#fffaf3" : "var(--ink)",
              padding: "10px 16px",
              cursor: "pointer"
            }}
          >
            {name}
          </button>
        );
      })}
    </div>
  );
}
