import type { ParsedPart, SubParseResponse } from "./parser";

export type ACCIDENTAL = '♭' | '♯';
export const STANDARD_FLAT_ACCIDENTAL = '♭'
export const STANDARD_SHARP_ACCIDENTAL = '♯'

export const FLAT_ACCIDENTAL = ['b', '♭'];
export const SHARP_ACCIDENTAL = ['#', '♯'];

export function parseAccidentalsFrom(chord: string, start: number): SubParseResponse {
  const accidentals: ParsedPart[] = [];

  for (let i = start; i < chord.length; i++) {
    if (FLAT_ACCIDENTAL.includes(chord[i])) {
      accidentals.push({input: chord[i], function: 'flat_accidental'});
    } else if (SHARP_ACCIDENTAL.includes(chord[i])) {
      accidentals.push({input: chord[i], function: 'sharp_accidental'});
    } else {
      return wrapAccidentalsInResponse(accidentals);
    }
  }

  return wrapAccidentalsInResponse(accidentals);
}

function wrapAccidentalsInResponse (parts: ParsedPart[]): SubParseResponse {
  if (parts.length < 2) {
    return { parts: parts, charsToSkip: parts.length };
  }

  const symbols = parts.map(p => p.input);
  const match = symbols.every(p => p === symbols[0]);
  if (!match) {
    throw new Error(`Sequence of accidentals not valid ${symbols.join('')}`);
  }

  return { parts: parts, charsToSkip: parts.length };
}