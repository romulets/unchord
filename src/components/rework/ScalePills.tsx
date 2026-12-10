import { SCALE_TYPES, type ScaleType } from "../../theory/rework";

interface ScalePillsProps {
  selected: ScaleType[];
  onToggle: (type: ScaleType) => void;
}

export function ScalePills({ selected, onToggle }: ScalePillsProps) {
  return (
    <div className="rw-pills">
      {SCALE_TYPES.map(type => (
        <button
          key={type}
          type="button"
          className="rw-pill"
          aria-pressed={selected.includes(type)}
          onClick={() => onToggle(type)}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
