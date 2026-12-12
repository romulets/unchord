import { MAJOR_FORMULA } from "./chord_formulas";
import { noteFromParts, type Note } from "./notes";
import { parseParts } from "./parser";
import { getScale, type ScaleNote } from "./scales";

export type ChordNoteRoles = 'root' | 'bass' | 'tone';
type ChordQuality = 'major' | 'minor' | 'diminished' | 'augmented';

export interface Chord {
  stringRepresentation: string;
  root: ChordNote;
  bass: ChordNote;
  quality: ChordQuality;
  notes: ChordNote[];
}

export interface ChordNote {
  scaleNote: ScaleNote;
  chordDegree: string;
  role: ChordNoteRoles[]
}

export function chordFromString(strRepresentation: string): Chord {
  const parts = parseParts(strRepresentation);
  // hard coded for now
  const basicFormula = MAJOR_FORMULA;
  const rootNote = noteFromParts(parts);
  const majorScale = getScale(rootNote, 'major');
  const rootScaleNote = getRootNote(rootNote, majorScale);

  const notes = getNotes(majorScale, rootScaleNote, basicFormula);
  return {
    // hard coded on root note for now
    stringRepresentation: rootNote.fullString,
    root: rootScaleNote,
    // same for now
    bass: rootScaleNote,
    quality: 'major',
    notes: notes
  }
}

function getRootNote(note: Note, majorScale: ScaleNote[]): ChordNote {
  const scaleNote = majorScale.find(n => String(n.scaleDegree) === '1');
  if (!scaleNote) {
    throw new Error(`Root note not found in major scale of ${note}`);
  }
  return {
    scaleNote: scaleNote,
    chordDegree: '1',
    // bass always the root for now
    role: ['root', 'bass']
  };
}

function getNotes(majorScale: ScaleNote[], rootScaleNote: ChordNote, formula: string[]) {
  const notes = [];

  for (const position of formula) {
    notes.push(buildChordNote(majorScale, rootScaleNote, position));
  }

  return notes;
}

function buildChordNote(majorScale: ScaleNote[], rootScaleNote: ChordNote, position: string): ChordNote {
  if (position.length > 2) {
    // resolve accidentals, will be needed soon
    throw new Error(`Accidentals not yet supported for position ${position}`);
  }

  if (position === '1') {
    return rootScaleNote;
  }

  const note = majorScale.find(n => String(n.scaleDegree) === position);
  if (!note) {
    throw new Error(`Note for position ${position} not found in major scale`);
  }

  return {
    scaleNote: note,
    chordDegree: position,
    role: ['tone']
  }
}