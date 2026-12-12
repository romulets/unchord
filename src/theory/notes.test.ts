import { describe, expect, it } from "vitest";
import { noteFromString } from "./notes";
import { LETTERS } from "./root";
import { STANDARD_FLAT_ACCIDENTAL, STANDARD_SHARP_ACCIDENTAL } from "./accidentals";

describe('construct note', () => {

  for (const letter of LETTERS) {
    it(letter, () => {
      const note = noteFromString(letter);
      expect(note.fullString).toEqual(letter);
      expect(note.accidental).toBeUndefined();
      expect(note.accidentalCount).toEqual(0);
    });
  }

  it('sharps', () => {
    const note = noteFromString('C#');
    expect(note.fullString).toEqual('C♯');
    expect(note.accidental).toEqual(STANDARD_SHARP_ACCIDENTAL);
    expect(note.accidentalCount).toEqual(1);
  });
  
  it('double sharps', () => {
    const note = noteFromString('F♯♯');
    expect(note.fullString).toEqual('F♯♯');
    expect(note.accidental).toEqual(STANDARD_SHARP_ACCIDENTAL);
    expect(note.accidentalCount).toEqual(2);
  });

  it('flattens', () => {
    const note = noteFromString('Db');
    expect(note.fullString).toEqual('D♭');
    expect(note.accidental).toEqual(STANDARD_FLAT_ACCIDENTAL);
    expect(note.accidentalCount).toEqual(1);
  });

  it('triple flattens', () => {
    const note = noteFromString('G♭♭♭');
    expect(note.fullString).toEqual('G♭♭♭');
    expect(note.accidental).toEqual(STANDARD_FLAT_ACCIDENTAL);
    expect(note.accidentalCount).toEqual(3);
  });

  it('invalid root', () => {
    expect(() => noteFromString('V')).toThrow(new Error('Invalid V root'));
  });

  it('invalid double root', () => {
    expect(() => noteFromString('CB')).toThrow(new Error('Invalid chord'));
  });

  it('different accidentals', () => {
    expect(() => noteFromString('Cb#')).toThrow(new Error('Sequence of accidentals not valid b#'));
  });
});