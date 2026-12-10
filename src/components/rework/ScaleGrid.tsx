import { getScale, type Note, type ScaleType } from "../../theory/rework";

const COLUMNS = 12;

interface ScaleGridProps {
  root: Note;
  types: ScaleType[];
}

export function ScaleGrid({ root, types }: ScaleGridProps) {
  return (
    <div className="rw-scales">
      {types.map(type => {
        const scale = getScale(root, type);
        return (
          <section key={type} className="rw-scale">
            <h3 className="rw-scale-title">{root.fullString} {type}</h3>
            <ol className="rw-grid">
              {Array.from({ length: COLUMNS }, (_, column) => {
                const entry = scale.find(n => n.semitonesRelativeToRoot === column);
                return (
                  <li key={column} className="rw-cell">
                    <span className="rw-degree">{entry?.romanDegree}</span>
                    <span className={entry ? 'rw-tile filled' : 'rw-tile'}>{entry?.note.fullString}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
