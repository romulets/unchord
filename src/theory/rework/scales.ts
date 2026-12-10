import { STANDARD_FLAT_ACCIDENTAL, STANDARD_SHARP_ACCIDENTAL } from "./accidentals";
import { buildLetterRepresentation, type Accidental, type Note } from "./notes";
import { LETTERS } from "./root";

export type ScaleType = 'major' | 'natural minor' | 'harmonic minor' | 'minor pentatonic' | 'major pentatonic';

export const SCALE_TYPES: readonly ScaleType[] = ['major', 'natural minor', 'harmonic minor', 'major pentatonic', 'minor pentatonic'];

const ROMAN_DEGREES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

const MAX_SEMITONES = 12;

const SCALES_INTERVAL_FORMULA: Record<ScaleType, Record<number, number>> = {
  'major':            { 1: 0,   2: 2,   3: 4,   4: 5,   5: 7,   6: 9,   7: 11 },
  'natural minor':    { 1: 0,   2: 2,   3: 3,   4: 5,   5: 7,   6: 8,   7: 10 },
  'harmonic minor':   { 1: 0,   2: 2,   3: 3,   4: 5,   5: 7,   6: 8,   7: 11 },
  'minor pentatonic': { 1: 0,   3: 3,   4: 5,   5: 7,   7: 10 },
  'major pentatonic': { 1: 0,   2: 2,   3: 4,   5: 7,   6: 9 },
}

export interface ScaleNote {
  note: Note;
  scaleDegree: number;
  romanDegree: string;
  semitonesRelativeToRoot: number;
}

export function getScale(root: Note, type: ScaleType) {

  const scale: ScaleNote[] = [];
  const intervalFormula = SCALES_INTERVAL_FORMULA[type];

  for(const [degreeStr, interval] of Object.entries(intervalFormula)) {
    const degree = parseInt(degreeStr, 10);
    scale.push({
      note: getNoteFromSemitones(root, degree, interval),
      scaleDegree: degree,
      romanDegree: ROMAN_DEGREES[degree - 1],
      semitonesRelativeToRoot: interval
    });
  }

  return scale;
}


function getNoteFromSemitones(root: Note, scaleDegree: number, semitones: number): Note {
  const reference = SCALES_INTERVAL_FORMULA['major'];
  const rootLetterIndex = LETTERS.indexOf(root.letter);
  const newLetterIndex = (rootLetterIndex + scaleDegree - 1) % (LETTERS.length);
  const newLetter = LETTERS[newLetterIndex];

  const rootLetterDegree = rootLetterIndex + 1;
  const newLetterDegree = newLetterIndex + 1;

  const rootAccidentalSemitones = root.accidentalCount * (root.accidental === STANDARD_SHARP_ACCIDENTAL ? 1 : -1);
  const rootLetterSemitones = reference[rootLetterDegree] + rootAccidentalSemitones;
  const referenceSemitones = reference[newLetterDegree];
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