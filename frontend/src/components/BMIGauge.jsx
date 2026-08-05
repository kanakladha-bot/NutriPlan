import React from "react";

// Maps a BMI value (clamped 12-40) to an angle along a 180deg semicircle.
function bmiToAngle(bmi) {
  const clamped = Math.min(40, Math.max(12, bmi));
  return ((clamped - 12) / (40 - 12)) * 180;
}

const ZONES = [
  { from: 12, to: 18.5, color: "var(--sky)", label: "Under" },
  { from: 18.5, to: 25, color: "var(--sage)", label: "Normal" },
  { from: 25, to: 30, color: "var(--turmeric)", label: "Over" },
  { from: 30, to: 40, color: "var(--berry)", label: "Obese" },
];

function describeArc(cx, cy, r, startAngle, endAngle) {
  const polar = (angle) => {
    const rad = ((angle - 180) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };
  const start = polar(startAngle);
  const end = polar(endAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

const BMIGauge = ({ bmi, category, size = 220 }) => {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 20;
  const needleAngle = bmiToAngle(bmi) - 180; // -180..0

  const needleRad = (needleAngle * Math.PI) / 180;
  const needleX = cx + (r - 14) * Math.cos(needleRad);
  const needleY = cy + (r - 14) * Math.sin(needleRad);

  return (
    <div style={{ textAlign: "center" }}>
      <svg width={size} height={size / 1.7} viewBox={`0 0 ${size} ${size / 1.7}`}>
        {ZONES.map((zone, i) => {
          const startAngle = bmiToAngle(zone.from);
          const endAngle = bmiToAngle(zone.to);
          return (
            <path
              key={i}
              d={describeArc(cx, cy, r, startAngle, endAngle)}
              stroke={zone.color}
              strokeWidth="16"
              fill="none"
              strokeLinecap="butt"
              opacity="0.85"
            />
          );
        })}
        <line
          x1={cx}
          y1={cy}
          x2={needleX}
          y2={needleY}
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="6" fill="var(--ink)" />
      </svg>
      <div style={{ marginTop: -8 }}>
        <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.8rem", fontWeight: 700, color: "var(--ink)" }}>
          {bmi}
        </div>
        <div className="muted" style={{ fontSize: "0.85rem" }}>{category}</div>
      </div>
    </div>
  );
};

export default BMIGauge;
