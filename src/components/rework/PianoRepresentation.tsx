import type { Chord } from "../../theory/rework";
import { topRole } from "./roles";

// Piano layout (instrument rendering, not theory): three octaves starting at C.
const KEYS = 36;
const BLACK_KEY_PITCH_CLASSES = [1, 3, 6, 8, 10];

interface PianoRepresentationProps {
  chord: Chord;
}

export function PianoRepresentation({ chord }: PianoRepresentationProps) {
  let whiteKeysBefore = 0;

  const keys = Array.from({ length: KEYS }, (_, index) => {
    const pitchClass = index % 12;
    const isBlack = BLACK_KEY_PITCH_CLASSES.includes(pitchClass);
    const chordNote = chord.notes.find(n => n.scaleNote.pitchClass === pitchClass);
    const role = chordNote && topRole(chordNote.role);

    const classes = ['rw-key', isBlack ? 'black' : 'white'];
    if (role) {
      classes.push(`role-${role}`);
    }

    const style = isBlack ? { left: `calc(${whiteKeysBefore} * var(--white-w) - var(--black-w) / 2)` } : undefined;
    if (!isBlack) {
      whiteKeysBefore++;
    }

    return (
      <li key={index} className={classes.join(' ')} style={style}>
        {chordNote && <span className="rw-key-label">{chordNote.scaleNote.note.fullString}</span>}
      </li>
    );
  });

  return (
    <section className="rw-scale">
      <h3 className="rw-scale-title">Piano</h3>
      <ol className="rw-piano">{keys}</ol>
    </section>
  );
}
