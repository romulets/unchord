import type { SubParseResponse } from "./parser";

export const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

export function parseRootAt(chord: string, start: number): SubParseResponse {
  const root = chord[start];
  if (!root) {
    throw new Error('Could not find root');
    
  }
  if (!LETTERS.includes(root)) {
    throw new Error(`Invalid ${root} root`);
  }

  return {
    parts: [
      { input: root, function: 'root_note'}
    ],
    charsToSkip: 1,
  };
}