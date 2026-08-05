import React from "react";

// Converts a percentage (0-100) at a given radius into an SVG arc path.
function describeArc(cx, cy, r, startAngle, endAngle) {
  const polarToCartesian = (angleDeg) => {
    const angleRad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
  };
  const start = polarToCartesian(endAngle);
  const end = polarToCartesian(startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

/**
 * Signature visual: a "plate" divided into wedges representing the
 * proportion of daily calories coming from protein / carbs / fat —
 * styled like a hand-charted nutrition diagram rather than a generic donut.
 */
const PlateChart = ({ proteinG = 0, carbsG = 0, fatG = 0, size = 220 }) => {
  const proteinCal = proteinG * 4;
  const carbsCal = carbsG * 4;
  const fatCal = fatG * 9;
  const total = proteinCal + carbsCal + fatCal || 1;

  const segments = [
    { label: "Protein", value: proteinCal, color: "var(--berry)", grams: proteinG },
    { label: "Carbs", value: carbsCal, color: "var(--turmeric)", grams: carbsG },
    { label: "Fat", value: fatCal, color: "var(--sky)", grams: fatG },
  ];

  let cursor = 0;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Macronutrient breakdown plate">
        <circle cx={cx} cy={cy} r={r} fill="#fff" stroke="var(--line)" strokeWidth="1" />
        {segments.map((seg, i) => {
          const angle = (seg.value / total) * 360;
          const path = describeArc(cx, cy, r, cursor, cursor + angle);
          cursor += angle;
          return <path key={i} d={path} fill={seg.color} opacity="0.88" stroke="#fff" strokeWidth="2" />;
        })}
        <circle cx={cx} cy={cy} r={r * 0.42} fill="var(--paper)" stroke="var(--line)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)" fontFamily="Fraunces, serif">
          {Math.round(total)}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="9" fill="var(--ink-soft)" letterSpacing="0.05em">
          KCAL
        </text>
      </svg>

      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {segments.map((seg, i) => (
          <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.9rem" }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: seg.color, display: "inline-block" }} />
            <span style={{ fontWeight: 600 }}>{seg.label}</span>
            <span className="muted">{seg.grams}g · {Math.round(seg.value)} kcal</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlateChart;
