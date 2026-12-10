import { parseParts, type ParsedPart } from "./parser";
import { STANDARD_FLAT_ACCIDENTAL, STANDARD_SHARP_ACCIDENTAL } from './accidentals'

export type Accidental = undefined | typeof STANDARD_FLAT_ACCIDENTAL | typeof STANDARD_SHARP_ACCIDENTAL;

export interface Note {
  parts: ParsedPart[];
  fullString: string;
  letter: string;
  accidentalCount: number;
  accidental: Accidental;
}

export function noteFromString(string: string) {
  const parts = parseParts(string);
  return noteFromParts(parts);
}

export function noteFromParts(parts: ParsedPart[]): Note {
  const letter = parts[0].input;
  const { accidental, accidentalCount } = findAccidental(parts);
  const letterRepresentation = buildLetterRepresentation(letter, accidental, accidentalCount);

  return {
    letter,
    accidental, 
    accidentalCount, 
    parts,
    fullString: letterRepresentation
  }
}

function findAccidental(parts: ParsedPart[]): { accidental: Accidental, accidentalCount: number } {
  const sharps = parts.filter(p => p.function === 'sharp_accidental').length;
  if (sharps > 0) {
    return { accidental: STANDARD_SHARP_ACCIDENTAL, accidentalCount: sharps };
  }

  const flats = parts.filter(p => p.function === 'flat_accidental').length
  if (flats > 0) {
    return { accidental: STANDARD_FLAT_ACCIDENTAL, accidentalCount: flats };
  }

  return { accidental: undefined, accidentalCount: 0 };
}

export function buildLetterRepresentation(letter: string, accidental: string | undefined, accidentalCount: number) {
  return letter + (accidental ? accidental.repeat(accidentalCount) : '');
}
