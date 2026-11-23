import './ColorLegend.css'

const LEGEND_ITEMS = [
  { className: "root", label: "root" },
  { className: "root bass", label: "root in the bass" },
  { className: "tone", label: "chord tone (3rd, 5th, 6th, 7th)" },
  { className: "tone bass", label: "chord tone in the bass" },
  { className: "color-tone", label: "colour tone (9th, 11th, 13th, add2, add4)" },
  { className: "color-tone bass", label: "colour tone in the bass" },
  { className: "bass", label: "bass outside the chord" },
];

export function ColorLegend() {
  return (
    <div className="color-legend">
      <p>Legend</p>
      <ul>
        {LEGEND_ITEMS.map(({ className, label }) => (
          <li key={className}>
            <span className={`swatch ${className}`} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
