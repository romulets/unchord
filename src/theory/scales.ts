import { STANDARD_FLAT_ACCIDENTAL, STANDARD_SHARP_ACCIDENTAL } from "./accidentals";
import { buildLetterRepresentation, type Accidental, type Note } from "./notes";
import { LETTERS } from "./root";

export type ScaleType = 'major' 
  | 'natural minor' 
  | 'harmonic minor' 
  | 'minor pentatonic' 
  | 'major pentatonic'
  | 'blues';

const MAX_SEMITONES = 12;

const SCALES_INTERVAL_FORMULA: Record<ScaleType, Record<string, number>> = {
  'major':            { '1': 0,   '2': 2,   '3': 4,   '4': 5,   '5': 7,   '6': 9,   '7': 11 },
  'natural minor':    { '1': 0,   '2': 2,   '3': 3,   '4': 5,   '5': 7,   '6': 8,   '7': 10 },
  'harmonic minor':   { '1': 0,   '2': 2,   '3': 3,   '4': 5,   '5': 7,   '6': 8,   '7': 11 },
  'minor pentatonic': { '1': 0,   '3': 3,   '4': 5,   '5': 7,   '7': 10 },
  'major pentatonic': { '1': 0,   '2': 2,   '3': 4,   '5': 7,   '6': 9 },
  'blues':            { '1': 0,   '3': 3,   '4': 5,   '♭5': 6,   '5': 7,   '7': 10 },
}

const REFERENCE_SCALE = SCALES_INTERVAL_FORMULA['major'];

export const SCALE_TYPES: readonly ScaleType[] = Object.keys(SCALES_INTERVAL_FORMULA) as ScaleType[];

export interface ScaleNote {
  note: Note;
  scaleDegree: string;
  semitonesRelativeToRoot: number;
  pitchClass: number;
}

export function getScale(root: Note, type: ScaleType) {
  const scale: ScaleNote[] = [];
  const intervalFormula = SCALES_INTERVAL_FORMULA[type];
  const rootPitchClass = notePitchClass(root);

  for(const [degreeStr, interval] of Object.entries(intervalFormula)) {
    // always get last char of degree to offset modifiers (blues scale)
    const degree = parseInt(degreeStr[degreeStr.length - 1], 10);
    scale.push({
      note: getNoteFromSemitones(root, degree, interval),
      scaleDegree: degreeStr,
      semitonesRelativeToRoot: interval,
      pitchClass: (rootPitchClass + interval) % MAX_SEMITONES
    });
  }

  return scale;
}

export function getNoteFromSemitones(root: Note, scaleDegree: number, semitones: number): Note {
  const rootLetterIndex = LETTERS.indexOf(root.letter);
  const newLetterIndex = (rootLetterIndex + scaleDegree - 1) % (LETTERS.length);
  const newLetter = LETTERS[newLetterIndex];

  const rootLetterDegree = rootLetterIndex + 1;
  const newLetterDegree = newLetterIndex + 1;

  const rootAccidentalSemitones = root.accidentalCount * (root.accidental === STANDARD_SHARP_ACCIDENTAL ? 1 : -1);
  const rootLetterSemitones = REFERENCE_SCALE[rootLetterDegree] + rootAccidentalSemitones;
  const referenceSemitones = REFERENCE_SCALE[newLetterDegree];
  const semitoneDifference = normalizeSemitones(semitones - (referenceSemitones - rootLetterSemitones));

  let accidental: Accidental = undefined;
  if (semitoneDifference > 0) {
    accidental = STANDARD_SHARP_ACCIDENTAL;
  } else if (semitoneDifference < 0) {
    accidental = STANDARD_FLAT_ACCIDENTAL;
  }
  
  return {
    letter: newLetter,
    accidental,
    accidentalCount: Math.abs(semitoneDifference),
    parts: [],
    fullString: buildLetterRepresentation(newLetter, accidental, Math.abs(semitoneDifference))
  }
}

function normalizeSemitones(semitones: number) {
  if (semitones > MAX_SEMITONES / 2) {
    return semitones - MAX_SEMITONES;
  } else if (semitones < -MAX_SEMITONES / 2) {
    return semitones + MAX_SEMITONES;
  }
  return semitones;
}

function notePitchClass(root: Note) {
  const index = LETTERS.indexOf(root.letter);
  const semitones = accidentalSemitones(root);
  const pitchClass = (REFERENCE_SCALE[index + 1] + semitones) % MAX_SEMITONES;

  if (pitchClass < 0) {
    return pitchClass + MAX_SEMITONES;
  }

  return pitchClass;
}

function accidentalSemitones({accidentalCount, accidental}: {accidentalCount: number, accidental: Accidental}) : number {
  return accidentalCount * (accidental === STANDARD_SHARP_ACCIDENTAL ? 1 : -1);
}