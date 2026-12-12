import { describe, expect, it } from "vitest";
import { getScale, type ScaleNote } from "./scales";
import { noteFromString } from "./notes";

function expectToMatchDegreeAndSemitones(scaleNote: ScaleNote, letter: string, degree: string, semitones: number, pitchClass: number) {
  expect(scaleNote.note.fullString, `Expected note to be ${letter} but got ${scaleNote.note.fullString}`).toBe(letter);
  expect(scaleNote.scaleDegree, `Expected scale degree to be ${degree} but got ${scaleNote.scaleDegree}`).toBe(degree);
  expect(scaleNote.semitonesRelativeToRoot, `Expected semitones to be ${semitones} but got ${scaleNote.semitonesRelativeToRoot}`).toBe(semitones);
  expect(scaleNote.pitchClass, `Expected pitch class to be ${pitchClass} but got ${scaleNote.pitchClass}`).toBe(pitchClass);
}

describe('major scale', () => {
  it('C', () => {
    const scale = getScale(noteFromString('C'), 'major')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'C', '1', 0, 0);
    expectToMatchDegreeAndSemitones(scale[1], 'D', '2', 2, 2);
    expectToMatchDegreeAndSemitones(scale[2], 'E', '3', 4, 4);
    expectToMatchDegreeAndSemitones(scale[3], 'F', '4', 5, 5);
    expectToMatchDegreeAndSemitones(scale[4], 'G', '5', 7, 7);
    expectToMatchDegreeAndSemitones(scale[5], 'A', '6', 9, 9);
    expectToMatchDegreeAndSemitones(scale[6], 'B', '7', 11, 11);
  });

  it('C♯', () => {
    const scale = getScale(noteFromString('C♯'), 'major')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'C♯', '1', 0, 1);
    expectToMatchDegreeAndSemitones(scale[1], 'D♯', '2', 2, 3);
    expectToMatchDegreeAndSemitones(scale[2], 'E♯', '3', 4, 5);
    expectToMatchDegreeAndSemitones(scale[3], 'F♯', '4', 5, 6);
    expectToMatchDegreeAndSemitones(scale[4], 'G♯', '5', 7, 8);
    expectToMatchDegreeAndSemitones(scale[5], 'A♯', '6', 9, 10);
    expectToMatchDegreeAndSemitones(scale[6], 'B♯', '7', 11, 0);
  });

  it('D', () => {
    const scale = getScale(noteFromString('D'), 'major')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'D', '1', 0, 2);
    expectToMatchDegreeAndSemitones(scale[1], 'E', '2', 2, 4);
    expectToMatchDegreeAndSemitones(scale[2], 'F♯', '3', 4, 6);
    expectToMatchDegreeAndSemitones(scale[3], 'G', '4', 5, 7);
    expectToMatchDegreeAndSemitones(scale[4], 'A', '5', 7, 9);
    expectToMatchDegreeAndSemitones(scale[5], 'B', '6', 9, 11);
    expectToMatchDegreeAndSemitones(scale[6], 'C♯', '7', 11, 1);
  });

  it('A♯', () => {
    const scale = getScale(noteFromString('A♯'), 'major')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'A♯', '1', 0, 10);
    expectToMatchDegreeAndSemitones(scale[1], 'B♯', '2', 2, 0);
    expectToMatchDegreeAndSemitones(scale[2], 'C♯♯', '3', 4, 2);
    expectToMatchDegreeAndSemitones(scale[3], 'D♯', '4', 5, 3);
    expectToMatchDegreeAndSemitones(scale[4], 'E♯', '5', 7, 5);
    expectToMatchDegreeAndSemitones(scale[5], 'F♯♯', '6', 9, 7);
    expectToMatchDegreeAndSemitones(scale[6], 'G♯♯', '7', 11, 9);
  });

  it('F♭', () => {
    const scale = getScale(noteFromString('F♭'), 'major')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'F♭', '1', 0, 4);
    expectToMatchDegreeAndSemitones(scale[1], 'G♭', '2', 2, 6);
    expectToMatchDegreeAndSemitones(scale[2], 'A♭', '3', 4, 8);
    expectToMatchDegreeAndSemitones(scale[3], 'B♭♭', '4', 5, 9);
    expectToMatchDegreeAndSemitones(scale[4], 'C♭', '5', 7, 11);
    expectToMatchDegreeAndSemitones(scale[5], 'D♭', '6', 9, 1);
    expectToMatchDegreeAndSemitones(scale[6], 'E♭', '7', 11, 3);
  });

});

describe('natural minor scale', () => {
  it('A', () => {
    const scale = getScale(noteFromString('A'), 'natural minor')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'A', '1', 0, 9);
    expectToMatchDegreeAndSemitones(scale[1], 'B', '2', 2, 11);
    expectToMatchDegreeAndSemitones(scale[2], 'C', '3', 3, 0);
    expectToMatchDegreeAndSemitones(scale[3], 'D', '4', 5, 2);
    expectToMatchDegreeAndSemitones(scale[4], 'E', '5', 7, 4);
    expectToMatchDegreeAndSemitones(scale[5], 'F', '6', 8, 5);
    expectToMatchDegreeAndSemitones(scale[6], 'G', '7', 10, 7);
  });

  it('A♯', () => {
    const scale = getScale(noteFromString('A♯'), 'natural minor')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'A♯', '1', 0, 10);
    expectToMatchDegreeAndSemitones(scale[1], 'B♯', '2', 2, 0);
    expectToMatchDegreeAndSemitones(scale[2], 'C♯', '3', 3, 1);
    expectToMatchDegreeAndSemitones(scale[3], 'D♯', '4', 5, 3);
    expectToMatchDegreeAndSemitones(scale[4], 'E♯', '5', 7, 5);
    expectToMatchDegreeAndSemitones(scale[5], 'F♯', '6', 8, 6);
    expectToMatchDegreeAndSemitones(scale[6], 'G♯', '7', 10, 8);
  });

  it('C♭', () => {
    const scale = getScale(noteFromString('C♭'), 'natural minor')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'C♭', '1', 0, 11);
    expectToMatchDegreeAndSemitones(scale[1], 'D♭', '2', 2, 1);
    expectToMatchDegreeAndSemitones(scale[2], 'E♭♭', '3', 3, 2);
    expectToMatchDegreeAndSemitones(scale[3], 'F♭', '4', 5, 4);
    expectToMatchDegreeAndSemitones(scale[4], 'G♭', '5', 7, 6);
    expectToMatchDegreeAndSemitones(scale[5], 'A♭♭', '6', 8, 7);
    expectToMatchDegreeAndSemitones(scale[6], 'B♭♭', '7', 10, 9);
  });
});

describe('harmonic minor scale', () => {
  it('A', () => {
    const scale = getScale(noteFromString('A'), 'harmonic minor')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'A', '1', 0, 9);
    expectToMatchDegreeAndSemitones(scale[1], 'B', '2', 2, 11);
    expectToMatchDegreeAndSemitones(scale[2], 'C', '3', 3, 0);
    expectToMatchDegreeAndSemitones(scale[3], 'D', '4', 5, 2);
    expectToMatchDegreeAndSemitones(scale[4], 'E', '5', 7, 4);
    expectToMatchDegreeAndSemitones(scale[5], 'F', '6', 8, 5);
    expectToMatchDegreeAndSemitones(scale[6], 'G♯', '7', 11, 8);
  });

  it('E♯', () => {
    const scale = getScale(noteFromString('E♯'), 'harmonic minor')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'E♯', '1', 0, 5);
    expectToMatchDegreeAndSemitones(scale[1], 'F♯♯', '2', 2, 7);
    expectToMatchDegreeAndSemitones(scale[2], 'G♯', '3', 3, 8);
    expectToMatchDegreeAndSemitones(scale[3], 'A♯', '4', 5, 10);
    expectToMatchDegreeAndSemitones(scale[4], 'B♯', '5', 7, 0);
    expectToMatchDegreeAndSemitones(scale[5], 'C♯', '6', 8, 1);
    expectToMatchDegreeAndSemitones(scale[6], 'D♯♯', '7', 11, 4);
  });

  it('B♭', () => {
    const scale = getScale(noteFromString('B♭'), 'harmonic minor')
    expect(scale).toHaveLength(7);
    expectToMatchDegreeAndSemitones(scale[0], 'B♭', '1', 0, 10);
    expectToMatchDegreeAndSemitones(scale[1], 'C', '2', 2, 0);
    expectToMatchDegreeAndSemitones(scale[2], 'D♭', '3', 3, 1);
    expectToMatchDegreeAndSemitones(scale[3], 'E♭', '4', 5, 3);
    expectToMatchDegreeAndSemitones(scale[4], 'F', '5', 7, 5);
    expectToMatchDegreeAndSemitones(scale[5], 'G♭', '6', 8, 6);
    expectToMatchDegreeAndSemitones(scale[6], 'A', '7', 11, 9);
  });
});

describe('minor pentatonic scale', () => {
  it('E', () => {
    const scale = getScale(noteFromString('E'), 'minor pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'E', '1', 0, 4);
    expectToMatchDegreeAndSemitones(scale[1], 'G', '3', 3, 7);
    expectToMatchDegreeAndSemitones(scale[2], 'A', '4', 5, 9);
    expectToMatchDegreeAndSemitones(scale[3], 'B', '5', 7, 11);
    expectToMatchDegreeAndSemitones(scale[4], 'D', '7', 10, 2);
  });

  it('A', () => {
    const scale = getScale(noteFromString('A'), 'minor pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'A', '1', 0, 9);
    expectToMatchDegreeAndSemitones(scale[1], 'C', '3', 3, 0);
    expectToMatchDegreeAndSemitones(scale[2], 'D', '4', 5, 2);
    expectToMatchDegreeAndSemitones(scale[3], 'E', '5', 7, 4);
    expectToMatchDegreeAndSemitones(scale[4], 'G', '7', 10, 7);
  });

  it('C♯', () => {
    const scale = getScale(noteFromString('C♯'), 'minor pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'C♯', '1', 0, 1);
    expectToMatchDegreeAndSemitones(scale[1], 'E', '3', 3, 4);
    expectToMatchDegreeAndSemitones(scale[2], 'F♯', '4', 5, 6);
    expectToMatchDegreeAndSemitones(scale[3], 'G♯', '5', 7, 8);
    expectToMatchDegreeAndSemitones(scale[4], 'B', '7', 10, 11);
  });

  it('B♭', () => {
    const scale = getScale(noteFromString('B♭'), 'minor pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'B♭', '1', 0, 10);
    expectToMatchDegreeAndSemitones(scale[1], 'D♭', '3', 3, 1);
    expectToMatchDegreeAndSemitones(scale[2], 'E♭', '4', 5, 3);
    expectToMatchDegreeAndSemitones(scale[3], 'F', '5', 7, 5);
    expectToMatchDegreeAndSemitones(scale[4], 'A♭', '7', 10, 8);
  });

  it('D♯', () => {
    const scale = getScale(noteFromString('D♯'), 'minor pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'D♯', '1', 0, 3);
    expectToMatchDegreeAndSemitones(scale[1], 'F♯', '3', 3, 6);
    expectToMatchDegreeAndSemitones(scale[2], 'G♯', '4', 5, 8);
    expectToMatchDegreeAndSemitones(scale[3], 'A♯', '5', 7, 10);
    expectToMatchDegreeAndSemitones(scale[4], 'C♯', '7', 10, 1);
  });
});

describe('major pentatonic scale', () => {
  it('C', () => {
    const scale = getScale(noteFromString('C'), 'major pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'C', '1', 0, 0);
    expectToMatchDegreeAndSemitones(scale[1], 'D', '2', 2, 2);
    expectToMatchDegreeAndSemitones(scale[2], 'E', '3', 4, 4);
    expectToMatchDegreeAndSemitones(scale[3], 'G', '5', 7, 7);
    expectToMatchDegreeAndSemitones(scale[4], 'A', '6', 9, 9);
  });

  it('F♯', () => {
    const scale = getScale(noteFromString('F♯'), 'major pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'F♯', '1', 0, 6);
    expectToMatchDegreeAndSemitones(scale[1], 'G♯', '2', 2, 8);
    expectToMatchDegreeAndSemitones(scale[2], 'A♯', '3', 4, 10);
    expectToMatchDegreeAndSemitones(scale[3], 'C♯', '5', 7, 1);
    expectToMatchDegreeAndSemitones(scale[4], 'D♯', '6', 9, 3);
  });

  it('B♭', () => {
    const scale = getScale(noteFromString('B♭'), 'major pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'B♭', '1', 0, 10);
    expectToMatchDegreeAndSemitones(scale[1], 'C', '2', 2, 0);
    expectToMatchDegreeAndSemitones(scale[2], 'D', '3', 4, 2);
    expectToMatchDegreeAndSemitones(scale[3], 'F', '5', 7, 5);
    expectToMatchDegreeAndSemitones(scale[4], 'G', '6', 9, 7);
  });

  it('A♯', () => {
    const scale = getScale(noteFromString('A♯'), 'major pentatonic')
    expect(scale).toHaveLength(5);
    expectToMatchDegreeAndSemitones(scale[0], 'A♯', '1', 0, 10);
    expectToMatchDegreeAndSemitones(scale[1], 'B♯', '2', 2, 0);
    expectToMatchDegreeAndSemitones(scale[2], 'C♯♯', '3', 4, 2);
    expectToMatchDegreeAndSemitones(scale[3], 'E♯', '5', 7, 5);
    expectToMatchDegreeAndSemitones(scale[4], 'F♯♯', '6', 9, 7);
  });
});

describe('blues scale', () => {
  it('D#', () => {
    const scale = getScale(noteFromString('D#'), 'blues')
    expect(scale).toHaveLength(6);
    expectToMatchDegreeAndSemitones(scale[0], 'D♯', '1', 0, 3);
    expectToMatchDegreeAndSemitones(scale[1], 'F♯', '3', 3, 6);
    expectToMatchDegreeAndSemitones(scale[2], 'G♯', '4', 5, 8);
    expectToMatchDegreeAndSemitones(scale[3], 'A♯', '5', 7, 10);
    expectToMatchDegreeAndSemitones(scale[4], 'C♯', '7', 10, 1);
    expectToMatchDegreeAndSemitones(scale[5], 'A', '♭5', 6, 9);
  });
});
