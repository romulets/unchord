import type { Chord, RelativeNote } from "../theory";
import './ScaleBoard.css'

interface ScaleBoardProps {
  chord?: Chord
}

export function ScaleBoard({ chord }: ScaleBoardProps) {
  return (
    <>
      <ol className="scale-board">
        <li>Chord: <b>{chord?.chordSymbol}</b></li>
        <li className={getChordRootChordClasses(chord)}>Root: <b>{chord?.rootNote?.spelledNote}</b></li>
        <li className={getTonesClasses(chord?.bassNote, chord)}>
          Bass: <b>{chord?.bassNote?.spelledNote}</b>
          {getBassExplanation(chord)}
        </li>
      </ol>

      <ol className="scale-board">
        <li>Scale:</li>
        {chord?.scale.map((note, index) => (
          <li key={index} className={getTonesClasses(note, chord)}>{note.spelledNote}</li>
        ))}
        {chord?.outsideScale?.map((note, index) => (
          <li key={`extension-${index}`} className={getTonesClasses(note, chord)}>{note.spelledNote}</li>
        ))}
      </ol>
      <ol className="scale-board">
        <li>Role:</li>
        {chord?.scale.map((note, index) => (
          <li key={index} className={getTonesClasses(note, chord)}>{note.role}</li>
        ))}

         {chord?.outsideScale?.map((note, index) => ( note.role &&
          <li key={`extension-${index}`} className={getTonesClasses(note, chord)}>{note.role}</li>
        ))}
      </ol>
      <ol className="scale-board">
        <li>Intervals:</li>
        {chord?.scale.map((note, index) => (
          <li key={index} className={getTonesClasses(note, chord)}>{getIntervalStr(note)}</li>
        ))}

        {chord?.outsideScale?.map((note, index) => (
          <li key={`extension-${index}`} className={getTonesClasses(note, chord)}>{getIntervalStr(note)}</li>
        ))}
      </ol>
    </>
  );
}

function convertIntervalDegree(n: number) {
  if (n == 1) {
    return "unison";
  } else if (n === 8) { 
    return "octave";
  }

  return convertDegree(n);
}

function convertDegree(n: number) {
  const rules = new Intl.PluralRules("en-US", { type: "ordinal" });
  switch (rules.select(n)) {
    case 'one':
      return "1st";
    case 'two':
      return "2nd";
    case 'few':
      return "3rd";
    case 'other':
      return `${n}th`;
  }
}

const isBassRoot = (chord?: Chord) => {
  return chord && chord?.rootNote === chord?.bassNote
}

const getChordRootChordClasses = (chord?: Chord) => {
  if (!chord) return '';

  const className = ['tone', 'root'];
  if (isBassRoot(chord)) {
    className.push('bass');
  }
  return className.join(' ');
}

const getIntervalStr = (note: RelativeNote) => {
  return `${note.intervalFromRoot.quality} ${convertIntervalDegree(note.intervalFromRoot.number)}`;
}

const getBassExplanation = (chord?: Chord) => {
  if (!chord || isBassRoot(chord)) return null;

  if (chord?.bassNote.tone) {
    return (
      <span className="explanation">({getIntervalStr(chord.bassNote)})</span>
    )
  }

  if (chord.inversion) {
    return (<span className="explanation">({convertDegree(chord.inversion.degree)} inversion)</span>)
  }
}

const getTonesClasses = (note?: RelativeNote, chord?: Chord) => {
  if (!chord || !note) return '';

  const className = [];
  if (note.tone) {
    className.push('tone');

    if (sameNoteInChord(chord.rootNote, note)) {
      className.push('root');
    }
  }

  if (sameNoteInChord(chord.bassNote, note)) {
    className.push('bass');
  }

  if (note.extension) {
    className.push('extension');
  }

  if (note.colorTone) {
    className.push('color-tone');
  }

  return className.join(' ');
}


function sameNoteInChord({intervalFromRoot: { number: n1, quality: q1 }}: RelativeNote, {intervalFromRoot: { number: n2, quality: q2 }}: RelativeNote) {
  return n1 === n2 && q1 === q2;
}

