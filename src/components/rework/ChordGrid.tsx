import { getScale, type Chord } from "../../theory/rework";
import { topRole } from "./roles";

const COLUMNS = 12;

interface ChordGridProps {
  chord: Chord;
}

export function ChordGrid({ chord }: ChordGridProps) {
  const scale = getScale(chord.root.scaleNote.note, 'major');

  return (
    <section className="rw-scale">
      <h3 className="rw-scale-title">{chord.stringRepresentation}</h3>
      <ol className="rw-grid">
        {Array.from({ length: COLUMNS }, (_, column) => {
          const scaleNote = scale.find(n => n.semitonesRelativeToRoot === column);
          const chordNote = chord.notes.find(n => n.scaleNote.semitonesRelativeToRoot === column);
          const role = chordNote && topRole(chordNote.role);

          let tileClass = 'rw-tile';
          if (role) {
            tileClass += ` filled role-${role}`;
          } else if (scaleNote) {
            tileClass += ' muted';
          }

          return (
            <li key={column} className="rw-cell">
              <span className="rw-degree">{chordNote?.chordDegree}</span>
              <span className={tileClass}>{scaleNote?.note.fullString}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
