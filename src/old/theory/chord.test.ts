import { expect, test, describe } from 'vitest'
import Chord, { type RelativeNote } from "./chord";

const n = (spelledNote: string, number: number, quality: string) => {
  return {
    spelledNote: spelledNote,
    intervalFromRoot: { quality, number }
  };
};

// Normalises undefined/false so tests only care about the meaning of each flag
const flags = (note: RelativeNote | undefined) => ({
  tone: !!note?.tone,
  extension: !!note?.extension,
  colorTone: !!note?.colorTone,
});

const noteByNumber = (chord: Chord, number: number) => chord.notes.find(t => t.intervalFromRoot.number === number);

describe("Chord scale generation", () => {

  describe("Major", () => {
    test("C", () => {
      const chord = new Chord("C");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.notes).toMatchObject([n("C", 1, "perfect"), n("E", 3, "major"), n("G", 5, "perfect")]);
      expect(chord.scale).toEqual([
        {
          degree: 1,
          intervalFromRoot: { quality: 'perfect', number: 1 },
          pitchClass: 0,
          role: "root",
          spelledNote: "C",
          importance: "high",
          tone: true,
        },
        {
          degree: 2,
          intervalFromRoot: { quality: 'major', number: 2 },
          pitchClass: 2,
          role: "second",
          spelledNote: "D",
          importance: "high",
          tone: false,
        },
        {
          degree: 3,
          intervalFromRoot: { quality: 'major', number: 3 },
          pitchClass: 4,
          role: "third",
          spelledNote: "E",
          importance: "high",
          tone: true,
        },
        {
          degree: 4,
          intervalFromRoot: { quality: 'perfect', number: 4 },
          pitchClass: 5,
          role: "fourth",
          spelledNote: "F",
          importance: "high",
          tone: false,
        },
        {
          degree: 5,
          intervalFromRoot: { quality: 'perfect', number: 5 },
          pitchClass: 7,
          role: "fifth",
          spelledNote: "G",
          importance: "high",
          tone: true,
        },
        {
          degree: 6,
          intervalFromRoot: { quality: 'major', number: 6 },
          pitchClass: 9,
          role: "sixth",
          spelledNote: "A",
          importance: "high",
          tone: false,
        },
        {
          degree: 7,
          intervalFromRoot: { quality: 'major', number: 7 },
          pitchClass: 11,
          role: "seventh",
          spelledNote: "B",
          importance: "high",
          tone: false,
        },
      ]);
    });

    test("C/C#", () => {
      const chord = new Chord("C/C#");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("C#", 1, "augmented"));
    });

    test("C/C##", () => {
      const chord = new Chord("C/C##");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("C##", 1, "doubly augmented"));
      expect(chord.notes).toMatchObject([n("C", 1, "perfect"), n("E", 3, "major"), n("G", 5, "perfect")]);
    });

    test("Cb/E#", () => {
      const chord = new Chord("Cb/E#");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("Cb", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("E#", 3, "doubly augmented"));
      expect(chord.notes).toMatchObject([n("Cb", 1, "perfect"), n("Eb", 3, "major"), n("Gb", 5, "perfect")]);
    });

    test("C/Bb", () => {
      const chord = new Chord("C/Bb");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("Bb", 7, "minor"));
    });

    test("C/Cbb", () => {
      const chord = new Chord("C/Cbb");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("Cbb", 8, "doubly diminished"));
    });

    test("C#/Ebb", () => {
      const chord = new Chord("C#/Ebb");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C#", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("Ebb", 3, "doubly diminished"));
    });

    test("C/Cb", () => {
      const chord = new Chord("C/Cb");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("Cb", 8, "diminished"));
    });

    test("D/C", () => {
      const chord = new Chord("D/C");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("D", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("C", 7, "minor"));
    });

    test("C/B#", () => {
      const chord = new Chord("C/B#");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("B#", 7, "augmented"));
    });

    test("C/E", () => {
      const chord = new Chord("C/E");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("E", 3, "major"));
    });

    test("C/D", () => {
      const chord = new Chord("C/D");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("D", 2, "major"));
    });

    test("C/G", () => {
      const chord = new Chord("C/G");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("G", 5, "perfect"));
    });

    test("C/Bb", () => {
      const chord = new Chord("C/Bb");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("Bb", 7, "minor"));
    });

    test("B/Bb", () => {
      const chord = new Chord("B/Bb");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("B", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("Bb", 8, "diminished"));
    });

    test("C/F#", () => {
      const chord = new Chord("C/F#");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("F#", 4, "augmented"));
    });

    test("C#", () => {
      const chord = new Chord("C#");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("C#", 1, "perfect"),
        n("D#", 2, "major"),
        n("E#", 3, "major"),
        n("F#", 4, "perfect"),
        n("G#", 5, "perfect"),
        n("A#", 6, "major"),
        n("B#", 7, "major"),
      ]);
    });

    test("C#/Eb", () => {
      const chord = new Chord("C#/Eb");
      expect(chord.quality).toBe("major");
      expect(chord.rootNote).toMatchObject(n("C#", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("Eb", 3, "diminished"));
      expect(chord.scale).toMatchObject([
        n("C#", 1, "perfect"),
        n("D#", 2, "major"),
        n("E#", 3, "major"),
        n("F#", 4, "perfect"),
        n("G#", 5, "perfect"),
        n("A#", 6, "major"),
        n("B#", 7, "major"),
      ]);
    });

    test("Db (same as C#)", () => {
      const chord = new Chord("Db");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("Db", 1, "perfect"),
        n("Eb", 2, "major"),
        n("F", 3, "major"),
        n("Gb", 4, "perfect"),
        n("Ab", 5, "perfect"),
        n("Bb", 6, "major"),
        n("C", 7, "major"),
      ]);
    });

    test("D", () => {
      const chord = new Chord("D");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("D", 1, "perfect"),
        n("E", 2, "major"),
        n("F#", 3, "major"),
        n("G", 4, "perfect"),
        n("A", 5, "perfect"),
        n("B", 6, "major"),
        n("C#", 7, "major"),
      ]);
    });

    test("E", () => {
      const chord = new Chord("E");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("E", 1, "perfect"),
        n("F#", 2, "major"),
        n("G#", 3, "major"),
        n("A", 4, "perfect"),
        n("B", 5, "perfect"),
        n("C#", 6, "major"),
        n("D#", 7, "major"),
      ]);
    });

    test("Fb (same as E)", () => {
      const chord = new Chord("Fb");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("Fb", 1, "perfect"),
        n("Gb", 2, "major"),
        n("Ab", 3, "major"),
        n("Bbb", 4, "perfect"),
        n("Cb", 5, "perfect"),
        n("Db", 6, "major"),
        n("Eb", 7, "major"),
      ]);
    });

    test("F#", () => {
      const chord = new Chord("F#");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("F#", 1, "perfect"),
        n("G#", 2, "major"),
        n("A#", 3, "major"),
        n("B", 4, "perfect"),
        n("C#", 5, "perfect"),
        n("D#", 6, "major"),
        n("E#", 7, "major"),
      ]);
    });

    test("Gb (same as F#)", () => {
      const chord = new Chord("Gb");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("Gb", 1, "perfect"),
        n("Ab", 2, "major"),
        n("Bb", 3, "major"),
        n("Cb", 4, "perfect"),
        n("Db", 5, "perfect"),
        n("Eb", 6, "major"),
        n("F", 7, "major"),
      ]);
    });

    test("G#", () => {
      const chord = new Chord("G#");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("G#", 1, "perfect"),
        n("A#", 2, "major"),
        n("B#", 3, "major"),
        n("C#", 4, "perfect"),
        n("D#", 5, "perfect"),
        n("E#", 6, "major"),
        n("F##", 7, "major"),
      ]);
    });

    test("B", () => {
      const chord = new Chord("B");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("B", 1, "perfect"),
        n("C#", 2, "major"),
        n("D#", 3, "major"),
        n("E", 4, "perfect"),
        n("F#", 5, "perfect"),
        n("G#", 6, "major"),
        n("A#", 7, "major"),
      ]);
    });

    test("B#", () => {
      const chord = new Chord("B#");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("B#", 1, "perfect"),
        n("C##", 2, "major"),
        n("D##", 3, "major"),
        n("E#", 4, "perfect"),
        n("F##", 5, "perfect"),
        n("G##", 6, "major"),
        n("A##", 7, "major"),
      ]);
    });

    test("Cb (same as B)", () => {
      const chord = new Chord("Cb");
      expect(chord.quality).toBe("major");
      expect(chord.scale).toMatchObject([
        n("Cb", 1, "perfect"),
        n("Db", 2, "major"),
        n("Eb", 3, "major"),
        n("Fb", 4, "perfect"),
        n("Gb", 5, "perfect"),
        n("Ab", 6, "major"),
        n("Bb", 7, "major"),
      ]);
    });
  });

  describe("Minor", () => {
    test("Cm", () => {
      const chord = new Chord("Cm");
      expect(chord.quality).toBe("minor");
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"));
      expect(chord.notes).toMatchObject([n("C", 1, "perfect"), n("Eb", 3, "minor"), n("G", 5, "perfect")]);
      expect(chord.scale).toEqual([
        {
          degree: 1,
          intervalFromRoot: { quality: 'perfect', number: 1 },
          pitchClass: 0,
          role: "root",
          spelledNote: "C",
          importance: "high",
          tone: true,
        },
        {
          degree: 2,
          intervalFromRoot: { quality: 'major', number: 2 },
          pitchClass: 2,
          role: "second",
          spelledNote: "D",
          importance: "high",
          tone: false,
        },
        {
          degree: 3,
          intervalFromRoot: { quality: 'minor', number: 3 },
          pitchClass: 3,
          role: "third",
          spelledNote: "Eb",
          importance: "high",
          tone: true,
        },
        {
          degree: 4,
          intervalFromRoot: { quality: 'perfect', number: 4 },
          pitchClass: 5,
          role: "fourth",
          spelledNote: "F",
          importance: "high",
          tone: false,
        },
        {
          degree: 5,
          intervalFromRoot: { quality: 'perfect', number: 5 },
          pitchClass: 7,
          role: "fifth",
          spelledNote: "G",
          importance: "high",
          tone: true,
        },
        {
          degree: 6,
          intervalFromRoot: { quality: 'minor', number: 6 },
          pitchClass: 8,
          role: "sixth",
          spelledNote: "Ab",
          importance: "high",
          tone: false,
        },
        {
          degree: 7,
          intervalFromRoot: { quality: 'minor', number: 7 },
          pitchClass: 10,
          role: "seventh",
          spelledNote: "Bb",
          importance: "high",
          tone: false,
        },
      ]);
    });

    test("C#m", () => {
      const chord = new Chord("C#m");
      expect(chord.quality).toBe("minor");
      expect(chord.scale).toMatchObject([
        n("C#", 1, "perfect"),
        n("D#", 2, "major"),
        n("E", 3, "minor"),
        n("F#", 4, "perfect"),
        n("G#", 5, "perfect"),
        n("A", 6, "minor"),
        n("B", 7, "minor"),
      ]);
    });

    test("Dmin", () => {
      const chord = new Chord("Dmin");
      expect(chord.quality).toBe("minor");
      expect(chord.scale).toMatchObject([
        n("D", 1, "perfect"),
        n("E", 2, "major"),
        n("F", 3, "minor"),
        n("G", 4, "perfect"),
        n("A", 5, "perfect"),
        n("Bb", 6, "minor"),
        n("C", 7, "minor"),
      ]);
    });

    test("A#min", () => {
      const chord = new Chord("A#min");
      expect(chord.quality).toBe("minor");
      expect(chord.scale).toMatchObject([
        n("A#", 1, "perfect"),
        n("B#", 2, "major"),
        n("C#", 3, "minor"),
        n("D#", 4, "perfect"),
        n("E#", 5, "perfect"),
        n("F#", 6, "minor"),
        n("G#", 7, "minor"),
      ]);
    });

    test("A-", () => {
      const chord = new Chord("A-");
      expect(chord.quality).toBe("minor");
      expect(chord.scale).toMatchObject([
        n("A", 1, "perfect"),
        n("B", 2, "major"),
        n("C", 3, "minor"),
        n("D", 4, "perfect"),
        n("E", 5, "perfect"),
        n("F", 6, "minor"),
        n("G", 7, "minor"),
      ]);
    });

    test("Am/G#", () => {
      const chord = new Chord("Am/G#");
      expect(chord.quality).toBe("minor");
      expect(chord.rootNote).toMatchObject(n("A", 1, "perfect"));
      expect(chord.bassNote).toMatchObject(n("G#", 7, "major"));
      expect(chord.scale).toMatchObject([
        n("A", 1, "perfect"),
        n("B", 2, "major"),
        n("C", 3, "minor"),
        n("D", 4, "perfect"),
        n("E", 5, "perfect"),
        n("F", 6, "minor"),
        n("G", 7, "minor"),
      ]);
    });

    test("Abmin", () => {
      const chord = new Chord("Abmin");
      expect(chord.quality).toBe("minor");
      expect(chord.scale).toMatchObject([
        n("Ab", 1, "perfect"),
        n("Bb", 2, "major"),
        n("Cb", 3, "minor"),
        n("Db", 4, "perfect"),
        n("Eb", 5, "perfect"),
        n("Fb", 6, "minor"),
        n("Gb", 7, "minor"),
      ]);
    });

    test("Fb-", () => {
      const chord = new Chord("Fb-");
      expect(chord.quality).toBe("minor");
      expect(chord.scale).toMatchObject([
        n("Fb", 1, "perfect"),
        n("Gb", 2, "major"),
        n("Abb", 3, "minor"),
        n("Bbb", 4, "perfect"),
        n("Cb", 5, "perfect"),
        n("Dbb", 6, "minor"),
        n("Ebb", 7, "minor"),
      ]);
    });
  });

  describe("Invalid chords", () => {
    test("Empty string", () => {
      expect(() => new Chord("")).toThrow("Invalid chord");
    });

    test("Invalid chord (bad letter)", () => {
      expect(() => new Chord("H")).toThrow("Invalid chord");
    });

    test("Invalid modifier", () => {
      expect(() => new Chord("Cx")).toThrow("Invalid chord");
    });

    test("Invalid chord (bad composition)", () => {
      expect(() => new Chord("C#123123")).toThrow("Invalid chord");
    });

    test("Invalid chord (duplicate addition extension)", () => {
      expect(() => new Chord("C9add9")).toThrow("Chord can't have duplicated additions and extensions");
      expect(() => new Chord("C11add9")).toThrow("Chord can't have duplicated additions and extensions");
      // 13 stacks 7, 9 and 11, so the 11 is already there
      expect(() => new Chord("C13add11")).toThrow("Chord can't have duplicated additions and extensions");
      expect(() => new Chord("Cadd9add9")).toThrow("Chord can't have duplicated additions and extensions");
    });

    test("Invalid chord (same note an octave apart)", () => {
      expect(() => new Chord("C6add13")).toThrow("Chord can't have duplicated additions and extensions");
      expect(() => new Chord("Cadd2add9")).toThrow("Chord can't have duplicated additions and extensions");
      expect(() => new Chord("C2add9")).toThrow("Chord can't have duplicated additions and extensions");
      expect(() => new Chord("Cadd4add11")).toThrow("Chord can't have duplicated additions and extensions");
      // 13 stacks 9 and 11, so a 2, 4 or 6 repeats one of them
      expect(() => new Chord("C13add2")).toThrow("Chord can't have duplicated additions and extensions");
      expect(() => new Chord("C9add2")).toThrow("Chord can't have duplicated additions and extensions");
    });

    test("Different notes an octave apart are still valid", () => {
      expect(() => new Chord("C6/9")).not.toThrow();
      expect(() => new Chord("C7add13")).not.toThrow();
      expect(() => new Chord("C2add11")).not.toThrow();
    });

    test("Invalid chord (slash addition without a 6)", () => {
      expect(() => new Chord("C/9")).toThrow("Invalid chord");
      expect(() => new Chord("C9/9")).toThrow("Invalid chord");
    });

    test("Invalid chord (ambiguous C4, usually means Csus4)", () => {
      expect(() => new Chord("C4")).toThrow("Invalid chord");
    });
  });

  describe("Inversion", () => {
    test("Root position", () => {
      const chord = new Chord("C");
      expect(chord.inversion).toBeUndefined();
    });

    test("Not an inversion", () => {
      const chord = new Chord("C/Fb");
      expect(chord.inversion).toBeUndefined();
    });

    test("First inversion", () => {
      const chord = new Chord("C/E");
      expect(chord.inversion).toMatchObject({ degree: 1 });
    });

    test("Second inversion", () => {
      const chord = new Chord("C/G");
      expect(chord.inversion).toMatchObject({ degree: 2 });
    });

    test("Third inversion (minor 7th in the bass)", () => {
      const chord = new Chord("C7/Bb");
      expect(chord.inversion).toMatchObject({ degree: 3 });
    });

    test("Third inversion (major 7th in the bass)", () => {
      const chord = new Chord("Cmaj7/B");
      expect(chord.inversion).toMatchObject({ degree: 3 });
    });

    test("First inversion with additions", () => {
      const chord = new Chord("C6/9/E");
      expect(chord.inversion).toMatchObject({ degree: 1 });
    });

    test("7th in the bass of a triad is not an inversion", () => {
      const chord = new Chord("C/B");
      expect(chord.inversion).toBeUndefined();
    });

    test("Bass with the wrong 3rd quality is not an inversion", () => {
      const chord = new Chord("Cm(maj7)/E");
      expect(chord.inversion).toBeUndefined();
    });

    test("Added 6th in the bass is not an inversion", () => {
      const chord = new Chord("Cm6/A");
      expect(chord.inversion).toBeUndefined();
    });

    test("Colour tone in the bass is not an inversion", () => {
      expect(new Chord("Cadd9/D").inversion).toBeUndefined();
      expect(new Chord("C9/D").inversion).toBeUndefined();
    });
  });

  describe("Bass flags", () => {
    test("Root in the bass is a chord tone", () => {
      expect(flags(new Chord("C").bassNote)).toEqual({ tone: true, extension: false, colorTone: false });
    });

    test("3rd in the bass is a chord tone", () => {
      expect(flags(new Chord("C/E").bassNote)).toEqual({ tone: true, extension: false, colorTone: false });
    });

    test("Added 6th in the bass is a chord tone", () => {
      expect(flags(new Chord("Cm6/A").bassNote)).toEqual({ tone: true, extension: false, colorTone: false });
    });

    test("7th in the bass is a chord tone and an extension", () => {
      expect(flags(new Chord("C7/Bb").bassNote)).toEqual({ tone: true, extension: true, colorTone: false });
    });

    test("Added colour tone in the bass", () => {
      expect(flags(new Chord("C2/D").bassNote)).toEqual({ tone: false, extension: false, colorTone: true });
      expect(flags(new Chord("Cadd4/F").bassNote)).toEqual({ tone: false, extension: false, colorTone: true });
    });

    test("Compound colour tone in the bass matches across the octave", () => {
      expect(flags(new Chord("Cadd9/D").bassNote)).toEqual({ tone: false, extension: false, colorTone: true });
      expect(flags(new Chord("C6/9/D").bassNote)).toEqual({ tone: false, extension: false, colorTone: true });
    });

    test("Extension colour tone in the bass", () => {
      expect(flags(new Chord("C9/D").bassNote)).toEqual({ tone: false, extension: true, colorTone: true });
    });

    test("Note outside the chord in the bass", () => {
      expect(flags(new Chord("C/B").bassNote)).toEqual({ tone: false, extension: false, colorTone: false });
      expect(flags(new Chord("Cm(maj7)/E").bassNote)).toEqual({ tone: false, extension: false, colorTone: false });
    });
  });

  describe("Extensions", () => {
    test("C7", () => {
      const chord = new Chord("C7")
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("Bb", 7, "minor")
      ]);
    });

    test("C9", () => {
      const chord = new Chord("C9")
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("Bb", 7, "minor"),
        n("D", 9, "major")
      ]);
    });

    test("C11", () => {
      const chord = new Chord("C11")
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("Bb", 7, "minor"),
        n("D", 9, "major"),
        n("F", 11, "perfect"),
      ]);
    });

    test("C13", () => {
      const chord = new Chord("C13")
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("Bb", 7, "minor"),
        n("D", 9, "major"),
        n("F", 11, "perfect"),
        n("A", 13, "major"),
      ]);
    });

    test("Cmaj7", () => {
      const chord = new Chord("Cmaj7")
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("B", 7, "major"),
      ]);
    });

    test("Cm(maj7)/E", () => {
      const chord = new Chord("Cm(maj7)/E")
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("E", 3, "major"))
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("Eb", 3, "minor"),
        n("G", 5, "perfect"),
        n("B", 7, "major"),
      ]);
    });

    test("F#7", () => {
      const chord = new Chord("F#7")
      expect(chord.rootNote).toMatchObject(n("F#", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("F#", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("F#", 1, "perfect"),
        n("A#", 3, "major"),
        n("C#", 5, "perfect"),
        n("E", 7, "minor"),
      ]);
    });

    test("Dbmaj9", () => {
      const chord = new Chord("Dbmaj9")
      expect(chord.rootNote).toMatchObject(n("Db", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("Db", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("Db", 1, "perfect"),
        n("F", 3, "major"),
        n("Ab", 5, "perfect"),
        n("C", 7, "major"),
        n("Eb", 9, "major"),
      ]);
    });

    test("B9", () => {
      const chord = new Chord("B9")
      expect(chord.rootNote).toMatchObject(n("B", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("B", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("B", 1, "perfect"),
        n("D#", 3, "major"),
        n("F#", 5, "perfect"),
        n("A", 7, "minor"),
        n("C#", 9, "major"),
      ]);
    });

    test("C7 flags: the 7th is a chord tone and an extension", () => {
      const chord = new Chord("C7");
      expect(flags(noteByNumber(chord, 1))).toEqual({ tone: true, extension: false, colorTone: false });
      expect(flags(noteByNumber(chord, 3))).toEqual({ tone: true, extension: false, colorTone: false });
      expect(flags(noteByNumber(chord, 5))).toEqual({ tone: true, extension: false, colorTone: false });
      expect(flags(noteByNumber(chord, 7))).toEqual({ tone: true, extension: true, colorTone: false });
    });

    test("Cmaj7 flags: the major 7th is a chord tone and an extension", () => {
      const chord = new Chord("Cmaj7");
      expect(flags(noteByNumber(chord, 7))).toEqual({ tone: true, extension: true, colorTone: false });
    });

    test("C9 flags: the 9th is an extension and a colour tone, not a chord tone", () => {
      const chord = new Chord("C9");
      expect(flags(noteByNumber(chord, 7))).toEqual({ tone: true, extension: true, colorTone: false });
      expect(flags(noteByNumber(chord, 9))).toEqual({ tone: false, extension: true, colorTone: true });
    });

    test("C13 flags: 9, 11 and 13 are extensions and colour tones", () => {
      const chord = new Chord("C13");
      for (const number of [9, 11, 13]) {
        expect(flags(noteByNumber(chord, number))).toEqual({ tone: false, extension: true, colorTone: true });
      }
    });

    test("Gb13 spells with flats only", () => {
      const chord = new Chord("Gb13");
      expect(chord.notes).toMatchObject([
        n("Gb", 1, "perfect"),
        n("Bb", 3, "major"),
        n("Db", 5, "perfect"),
        n("Fb", 7, "minor"),
        n("Ab", 9, "major"),
        n("Cb", 11, "perfect"),
        n("Eb", 13, "major"),
      ]);
    });
  });

  describe("Addition", () => {
    test("C2", () => {
      const chord = new Chord("C2")
      expect(chord.rootNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.bassNote).toMatchObject(n("C", 1, "perfect"))
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("D", 2, "major"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
      ]);
    });

    test("Cadd2 is the same as C2", () => {
      expect(new Chord("Cadd2").notes).toEqual(new Chord("C2").notes);
    });

    test("C2 flags: the added 2nd is a colour tone", () => {
      expect(flags(noteByNumber(new Chord("C2"), 2))).toEqual({ tone: false, extension: false, colorTone: true });
    });

    test("Cadd4", () => {
      const chord = new Chord("Cadd4");
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("F", 4, "perfect"),
        n("G", 5, "perfect"),
      ]);
      expect(flags(noteByNumber(chord, 4))).toEqual({ tone: false, extension: false, colorTone: true });
    });

    test("C6", () => {
      const chord = new Chord("C6");
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("A", 6, "major"),
      ]);
      expect(flags(noteByNumber(chord, 6))).toEqual({ tone: true, extension: false, colorTone: false });
    });

    test("Cm6 keeps the major 6th", () => {
      const chord = new Chord("Cm6");
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("Eb", 3, "minor"),
        n("G", 5, "perfect"),
        n("A", 6, "major"),
      ]);
    });

    test("E6", () => {
      expect(new Chord("E6").notes).toMatchObject([
        n("E", 1, "perfect"),
        n("G#", 3, "major"),
        n("B", 5, "perfect"),
        n("C#", 6, "major"),
      ]);
    });

    test("Em6 keeps the major 6th", () => {
      expect(new Chord("Em6").notes).toMatchObject([
        n("E", 1, "perfect"),
        n("G", 3, "minor"),
        n("B", 5, "perfect"),
        n("C#", 6, "major"),
      ]);
    });

    test("A#m6 spells the major 6th as F##", () => {
      expect(new Chord("A#m6").notes).toMatchObject([
        n("A#", 1, "perfect"),
        n("C#", 3, "minor"),
        n("E#", 5, "perfect"),
        n("F##", 6, "major"),
      ]);
    });

    test("Cadd9 keeps the compound 9 and has no 7th", () => {
      const chord = new Chord("Cadd9");
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("D", 9, "major"),
      ]);
      expect(flags(noteByNumber(chord, 9))).toEqual({ tone: false, extension: false, colorTone: true });
    });

    test("Cmadd9 keeps the major 9th", () => {
      expect(new Chord("Cmadd9").notes).toMatchObject([
        n("C", 1, "perfect"),
        n("Eb", 3, "minor"),
        n("G", 5, "perfect"),
        n("D", 9, "major"),
      ]);
    });

    test("Cadd11", () => {
      const chord = new Chord("Cadd11");
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("F", 11, "perfect"),
      ]);
      expect(flags(noteByNumber(chord, 11))).toEqual({ tone: false, extension: false, colorTone: true });
    });

    test("C6/9 keeps 6 before 9", () => {
      expect(new Chord("C6/9").notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("A", 6, "major"),
        n("D", 9, "major"),
      ]);
    });

    test("C7add13 adds the 13 without stacking 9 and 11", () => {
      const chord = new Chord("C7add13");
      expect(chord.notes).toMatchObject([
        n("C", 1, "perfect"),
        n("E", 3, "major"),
        n("G", 5, "perfect"),
        n("Bb", 7, "minor"),
        n("A", 13, "major"),
      ]);
      expect(flags(noteByNumber(chord, 13))).toEqual({ tone: false, extension: false, colorTone: true });
    });

    test("Building the same chord twice gives the same result", () => {
      const first = new Chord("Cadd9");
      const second = new Chord("Cadd9");
      expect(second.notes).toEqual(first.notes);
      expect(second.scale).toEqual(first.scale);
      expect(second.bassNote).toEqual(first.bassNote);
    });
  });

  describe("Importance", () => {
    const importances = (chord: Chord) => chord.notes.map(n => `${n.intervalFromRoot.number}:${n.importance}`);

    test("Triads keep every note", () => {
      expect(importances(new Chord("C"))).toEqual(["1:high", "3:high", "5:high"]);
      expect(importances(new Chord("Cm"))).toEqual(["1:high", "3:high", "5:high"]);
    });

    test("4-note chords keep every note", () => {
      expect(importances(new Chord("C7"))).toEqual(["1:high", "3:high", "5:high", "7:high"]);
      expect(importances(new Chord("Cmaj7"))).toEqual(["1:high", "3:high", "5:high", "7:high"]);
      expect(importances(new Chord("C6"))).toEqual(["1:high", "3:high", "5:high", "6:high"]);
      expect(importances(new Chord("Cadd9"))).toEqual(["1:high", "3:high", "5:high", "9:high"]);
    });

    test("C9: the 5th is the first note to leave out", () => {
      expect(importances(new Chord("C9"))).toEqual(["1:high", "3:high", "5:low", "7:high", "9:high"]);
    });

    test("C6/9: the 5th is the first note to leave out", () => {
      expect(importances(new Chord("C6/9"))).toEqual(["1:high", "3:high", "5:low", "6:high", "9:high"]);
    });

    test("C11: the in-between 9 is medium, the naming 11 stays high", () => {
      expect(importances(new Chord("C11"))).toEqual(["1:high", "3:high", "5:low", "7:high", "9:medium", "11:high"]);
    });

    test("C13: the 11 clashes with the major 3rd, so it is low", () => {
      expect(importances(new Chord("C13"))).toEqual(["1:high", "3:high", "5:low", "7:high", "9:medium", "11:low", "13:high"]);
    });

    test("C7add13: an addition does not imply the in-between extensions", () => {
      expect(importances(new Chord("C7add13"))).toEqual(["1:high", "3:high", "5:low", "7:high", "13:high"]);
    });
  });
})

