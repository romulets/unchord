import './ColorLegend.css'

// Class combinations match what the fret board renders for each kind of note.
// First column: kinds of notes. Second column: bass and importance.
const LEGEND_ITEMS = [
  { className: "root", label: "root" },
  { className: "tone", label: "chord tone (3rd, 5th, 6th)" },
  { className: "tone extension", label: "7th (chord tone and extension)" },
  { className: "extension", label: "extension (9th, 11th, 13th)" },
  { className: "color-tone", label: "added colour tone (add2, add4, add9…)" },
  { className: "bass", label: "bass" },
  { className: "extension bass", label: "extension in the bass" },
  { className: "color-tone bass", label: "added colour tone in the bass" },
  { className: "tone importance-medium", label: "faded: can be left out" },
  { className: "tone importance-low", label: "very faded: first to leave out" },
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
