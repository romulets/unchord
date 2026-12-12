import { parseAccidentalsFrom } from "./accidentals";
import { parseRootAt } from "./root";

type PartFunction = 'root_note' | 'flat_accidental' | 'sharp_accidental'

export interface ParsedPart {
  input: string
  function: PartFunction
}

export interface SubParseResponse {
  parts: ParsedPart[];
  charsToSkip: number;
}

export function parseParts(string: string): ParsedPart[] {
  const parts: ParsedPart[] = [];

  let i = 0;
  while (i < string.length) {
    const initialIndex = i; 
    if (i === 0) {
      const root = parseRootAt(string, i);
      parts.push(...root.parts);
      i += root.charsToSkip;
    }

    const accidentals = parseAccidentalsFrom(string, i);
    parts.push(...accidentals.parts);
    i += accidentals.charsToSkip;

    if (initialIndex === i) {
      throw new Error('Invalid chord');
    }
  }
  
  return parts;
}


// function count(parts: ParsedPart[], partFunction: PartFunction) {
//   return parts.filter(p => p.function === partFunction).length;
// }