import { describe, expect, it } from "vitest";
import { chordFromString, type ChordNote, type ChordNoteRoles } from "./chord";

function expectChordNote(
  chordNote: ChordNote, 
  expectedDegree: string, 
  expectedRoles: ChordNoteRoles[], 
  expectedFullString: string) {
  expect(chordNote.chordDegree).toBe(expectedDegree);
   expect(chordNote.role).toMatchObject(expectedRoles);
  expect(chordNote.scaleNote.note.fullString).toBe(expectedFullString);
}

describe('noteFromString', () => {

  describe('major chords', () => {
    it('C', () => {
      const chord = chordFromString('C');
      expect(chord.root.chordDegree).toBe('1');
      expect(chord.bass.chordDegree).toBe('1');
      expect(chord.quality).toBe('major');
      expect(chord.notes.length).toBe(3);

      expectChordNote(chord.notes[0], '1', ['root', 'bass'], 'C');
      expectChordNote(chord.notes[1], '3', ['tone'], 'E');
      expectChordNote(chord.notes[2], '5', ['tone'], 'G');
    });

     it('C#', () => {
      const chord = chordFromString('C#');
            expect(chord.root.chordDegree).toBe('1');
      expect(chord.bass.chordDegree).toBe('1');
      expect(chord.quality).toBe('major');
      expect(chord.notes.length).toBe(3);

      expectChordNote(chord.notes[0], '1', ['root', 'bass'], 'C♯');
      expectChordNote(chord.notes[1], '3', ['tone'], 'E♯');
      expectChordNote(chord.notes[2], '5', ['tone'], 'G♯');
    });
  });

});