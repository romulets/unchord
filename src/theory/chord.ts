import { interpretChord, type ChordPart } from "./interpret_chord";
import { FLAT_ACC, getPitchClass, LETTER_PITCH_CLASSES, NOTE_LETTERS, SHARP_ACC, wrapPitchClass, type PitchClass } from "./notes";

const TRIAD_DEGREES = [1, 3, 5];

const CHORD_TONES = [1, 3, 5, 6, 7];

const EXTENSIONS = ["7", "9", "11", "13"];
const EXTENSION_MODIFIER: Record<string, ((parts: ChordPart[]) => number)> = {
  // Seventh by default is a minor, if there is a seventh marker, it's a major
  "7": (parts) => parts.some(p => p.meaning === "major_seventh_marker") ? 0 : 1
}

type IntervalFamily = "major" | "perfect";
const DEGREE_INTERVAL_FAMILY: Record<number, { semitones: number, qualityClass: IntervalFamily }> = {
  1: { semitones: 0, qualityClass: "perfect" },
  2: { semitones: 2, qualityClass: "major" },
  3: { semitones: 4, qualityClass: "major" },
  4: { semitones: 5, qualityClass: "perfect" },
  5: { semitones: 7, qualityClass: "perfect" },
  6: { semitones: 9, qualityClass: "major" },
  7: { semitones: 11, qualityClass: "major" },
  8: { semitones: 12, qualityClass: "perfect" },
}

type IntervalQuality = "perfect" | "major" | "minor" | "diminished" | "augmented" | "doubly diminished" | "doubly augmented";
const FAMILY_QUALITY: Record<IntervalFamily, Record<number, IntervalQuality>> = {
  perfect: {
    [-2]: "doubly diminished",
    [-1]: "diminished",
    [0]: "perfect",
    [1]: "augmented",
    [2]: "doubly augmented",
  },
  major: {
    [-3]: "doubly diminished",
    [-2]: "diminished",
    [-1]: "minor",
    [0]: "major",
    [1]: "augmented",
    [2]: "doubly augmented",
  }
}

type Scales = "major" | "naturalMinor";
const SCALE_INTERVALS: Record<Scales, number[]> = {
  major: [0, 2, 4, 5, 7, 9, 11],
  naturalMinor: [0, 2, 3, 5, 7, 8, 10],
}

type ChordQuality = "major" | "minor";
const SCALES_BY_CHORD_QUALITY: Record<ChordQuality, number[]> = {
  major: SCALE_INTERVALS["major"],
  minor: SCALE_INTERVALS["naturalMinor"],
}

interface Interval {
  number: number,
  quality: IntervalQuality
}

type NoteImportance = "high" | "medium" | "low";
export interface RelativeNote {
  spelledNote: string,
  pitchClass: number,
  intervalFromRoot: Interval,
  tone: boolean,
  role?: string,
  extension?: boolean,
  colorTone?: boolean,
  importance: NoteImportance,
}
interface ScaleRelativeNote extends RelativeNote {
  degree: number,
  role: string,
}

interface Inversion {
  degree: number,
}

export default class Chord {
  readonly chordSymbol: string;
  readonly parts: ChordPart[];

  readonly rootNote: ScaleRelativeNote;
  readonly bassNote: RelativeNote;
  readonly outsideScale?: RelativeNote[];
  readonly notes: RelativeNote[];

  readonly quality: ChordQuality;
  readonly scale: ScaleRelativeNote[];
  readonly inversion?: Inversion;

  constructor(chord: string) {
    this.chordSymbol = chord;
    const { quality, bass, root, parts } = this.interpretChord();
    this.parts = parts;
    this.quality = quality;
    const { scale, outsideScale, rootNote, bassNote, notes } = this.buildNotes(SCALES_BY_CHORD_QUALITY[this.quality], parts, root, bass);
    this.scale = scale;
    this.outsideScale = outsideScale
    this.rootNote = rootNote;
    this.bassNote = bassNote;
    this.notes = notes;
    this.inversion = this.buildInversion();
  }

  private buildNotes(scaleReference: number[], parts: ChordPart[], root: string, bass: string) {
    const rawScale = this.buildScale(scaleReference);
    const rootNote = rawScale[0];
    let bassNote = root === bass ? rootNote : this.findRelativeToRoot(rootNote, bass);
    const rawOutsideScale = [
      ...this.rawOutsideTone(rawScale, parts),
      ...this.buildAdditions(parts, rootNote, bassNote)
    ];
    
    this.validateOutsideScale(rawOutsideScale);
    
    const { scale, outsideScale } = this.mergeDuplicatedNotes(rawScale, rawOutsideScale);    
    const notes = this.buildChordNotes(scale, outsideScale);
    const newBass = notes.find(n => sameNormalizedNoteInChord(bassNote, n));
    // override bass with all the correct flags
    bassNote = newBass ? newBass : bassNote;

    return { 
      scale,
      outsideScale,
      notes,
      rootNote,
      bassNote
    };
  }

  private interpretChord() {
    const parts = interpretChord(this.chordSymbol);

    const quality = parts.some(p => p.meaning === "minor_quality") ? "minor" : "major";

    let root = parts[0].part // letter of the root note
    // iterate over the remaining parts to find accidentals for the bass note
    for (const part of parts.slice(1)) {
      if (part.meaning === "accidental") {
        root += part.part;
      } else {
        break;
      }
    }

    let bass: string;
    if (parts.some(p => p.meaning === "bass_letter")) {
      const bassIndex = parts.findIndex(p => p.meaning === "bass_letter");
      bass = parts[bassIndex].part;
      for (const part of parts.slice(bassIndex + 1)) {
        if (part.meaning === "bass_accidental") {
          bass += part.part;
        } else {
          break;
        }
      }
    } else {
      bass = root;
    }

    return { quality: quality as ChordQuality, bass, root, parts };
  }

  mergeDuplicatedNotes(scale: ScaleRelativeNote[], outsideScale: RelativeNote[]) {    
    const filteredOutsideScale = outsideScale.filter(outNote => {
      const inScale  = scale.find(inNote => sameNoteInChord(inNote, outNote))

      if (!inScale) {
        return true;
      }

      // in place, copy the flags of the outside note onto the scale note
      inScale.tone = outNote.tone;
      inScale.extension = outNote.extension;
      inScale.colorTone = outNote.colorTone;
      return false;
    });

    return {
      outsideScale: filteredOutsideScale,
      scale
    }
  }


  private rawOutsideTone(scale: RelativeNote[], parts: ChordPart[]): RelativeNote[] {
    const extensionPart = parts.find(p => p.meaning === "extension");
    if (!extensionPart) {
      return [];
    }

    const root = scale[0];
    const extensions: RelativeNote[] = [];

    const extensionModifiers: Record<string, number> = {};
    const extensionPosition = EXTENSIONS.indexOf(extensionPart.part);
    if (extensionPosition === -1) {
      throw new Error(`Not supported chord extension ${extensionPart.part}`);
    }

    for (let i = 0; i <= extensionPosition; i++) {
      const extension = EXTENSIONS[i];
      const modifier = EXTENSION_MODIFIER[extension];
      extensionModifiers[extension] = modifier ? modifier(parts) : 0;
    }

    const rootPitchClass = getPitchClass(root.spelledNote);

    const extensionNumbers = Object.keys(extensionModifiers).map((k) => parseInt(k)).sort((a, b) => a - b);
    for (const extensionNumber of extensionNumbers) {
      const minorModifier = extensionModifiers[String(extensionNumber)];
      const extension = this.buildNoteOnMajor(extensionNumber, minorModifier, rootPitchClass);
      if (extension) {
        extensions.push({...extension, extension: true});
      }
    }
    return extensions;
  }

  private buildAdditions(parts: ChordPart[], root: RelativeNote, bass: RelativeNote): RelativeNote[] {
    const rootPitchClass = getPitchClass(root.spelledNote);
    return parts
      .filter(p => p.meaning === 'addition')
      .map(p => this.buildNoteOnMajor(parseInt(p.part), 0, rootPitchClass))
      .map(note => ({
          ...note,
          bass: sameNormalizedNoteInChord(bass, note),
        }) as RelativeNote).filter(p => p !== undefined);
  }

  private buildNoteOnMajor(degree: number, minorModifier: number, { pitchClass: rootPitchClass, letterIndex: rootLetterIndex }: PitchClass) : RelativeNote {
    // is major than 7?
    const compoundNumber = degree > NOTE_LETTERS.length;
    // If compound, reduce to a known degree in the reference table
    const normalizedExtension = compoundNumber ? degree - NOTE_LETTERS.length : degree;
    // Fetch the simple distance
    const normalizedDistance = DEGREE_INTERVAL_FAMILY[normalizedExtension].semitones - minorModifier;
    // Add the distance if needed
    const semitoneDistance = compoundNumber ? normalizedDistance + DEGREE_INTERVAL_FAMILY[NOTE_LETTERS.length + 1].semitones : normalizedDistance;

    const targetLetterIndex = (rootLetterIndex + normalizedExtension - 1) % NOTE_LETTERS.length;
    const targetLetter = NOTE_LETTERS[targetLetterIndex];
    const targetPitchClass = wrapPitchClass(rootPitchClass + semitoneDistance)

    const referencePitchClass = LETTER_PITCH_CLASSES[targetLetterIndex];

    const spelledNote = this.getSpelledNote(targetPitchClass, referencePitchClass, targetLetter);
    const intervalFromRoot = this.getIntervalFromRoot(normalizedExtension, normalizedDistance);
    const role = convertToRole(degree);
    
    const tone = CHORD_TONES.includes(degree);
    return {
      pitchClass: targetPitchClass,
      spelledNote,
      intervalFromRoot: { ...intervalFromRoot, number: degree },
      tone,
      colorTone: !tone,
      role,
      importance: "high" // it might be de-prioritize later
    }
  }

  // Very similar to buildScale alg.
  // I haven't refactored because I didn't want to go back and forth with strings
  // or creating other middle step methods. But something to look into
  private findRelativeToRoot(root: ScaleRelativeNote, bass: string): RelativeNote {
    const { pitchClass: rootPitchClass, letterIndex: rootLetterIndex } = getPitchClass(root.spelledNote);
    const { pitchClass: bassPitchClass, letterIndex: bassLetterIndex } = getPitchClass(bass);

    const letterDistance = (bassLetterIndex - rootLetterIndex + NOTE_LETTERS.length) % NOTE_LETTERS.length;
    const semitoneDistance = wrapPitchClass(bassPitchClass - rootPitchClass);

    // We are correcting for octaves. We measure distance going up from the root note,
    // if letter distance is 0 and semitone distance is greater than 6, 
    // it is because we went full circle and the bass is an octave above the root
    const intervalNumber = letterDistance == 0 && semitoneDistance > 6 ? 8 : letterDistance + 1;

    const spelledNote = bass;
    const pitchClass = bassPitchClass;
    const intervalFromRoot = this.getIntervalFromRoot(intervalNumber, semitoneDistance)

    return {
      pitchClass,
      spelledNote,
      intervalFromRoot,
      tone: spelledNote === root.spelledNote,
      importance: "high" // it might be de-prioritize later
    };
  }

  private buildScale(intervalSizes: number[]) {
    const { pitchClass: rootPitchClass, letterIndex: rootLetterIndex } = getPitchClass(this.chordSymbol);
    const scale: ScaleRelativeNote[] = [];

    for (let i = 0; i < NOTE_LETTERS.length; i++) {
      const degree = i + 1;
      const role = convertToRole(degree);

      const targetLetterPos = (rootLetterIndex + i) % NOTE_LETTERS.length;
      const targetLetter = NOTE_LETTERS[targetLetterPos];
      const targetLetterPitchClass = LETTER_PITCH_CLASSES[targetLetterPos];
      const semitoneDistanceToRoot = intervalSizes[i];

      const pitchClass = wrapPitchClass(rootPitchClass + semitoneDistanceToRoot);
      const spelledNote = this.getSpelledNote(pitchClass, targetLetterPitchClass, targetLetter);
      const intervalFromRoot = this.getIntervalFromRoot(degree, semitoneDistanceToRoot);
      const relativeNote: RelativeNote = {
        pitchClass,
        spelledNote,
        intervalFromRoot,
        tone: this.isTone(degree),
        importance: "high" // it might be de-prioritize later
      }

      scale.push({
        ...relativeNote,
        degree,
        role,
      });
    }

    return scale;
  }

  isTone(degree: number): boolean {
    return TRIAD_DEGREES.includes(degree);
  }

  private getIntervalFromRoot(intervalNumber: number, semitonesDifference: number): Interval {
    const { semitones: semitonesReference, qualityClass } = DEGREE_INTERVAL_FAMILY[intervalNumber];
    const difference = normalizeDifference(semitonesDifference - semitonesReference);
    const quality = FAMILY_QUALITY[qualityClass][difference];

    if (quality === undefined) {
      throw new Error(`Invalid quality for semitones difference: ${intervalNumber}, ${difference} semitones`);
    }

    return { number: intervalNumber, quality };
  }

  private getSpelledNote(pitchClass: number, targetLetterPitchClass: number, targetLetter: string) {
    const accidental = normalizeDifference((pitchClass - targetLetterPitchClass) % 12);

    if (accidental === 0) {
      return targetLetter;
    }

    if (accidental > 2 || accidental < -2) {
      throw new Error(`Unsupported accidental: ${accidental}`);
    }

    let spelledNote = targetLetter;
    const accSign = accidental > 0 ? SHARP_ACC : FLAT_ACC;
    for (let j = 0; j < Math.abs(accidental); j++) {
      spelledNote += accSign;
    }
    return spelledNote;
  }


  public buildChordNotes(scale: RelativeNote[], outsideScale: RelativeNote[]): RelativeNote[] {
    const notes = [
      ...scale.filter(n => n.tone || n.colorTone),
      ...outsideScale
    ];

    if (notes.length > 4) {
        setImportanceIf(notes, "low", n => n.intervalFromRoot.number === 5)
        const extensions = notes.filter(n => n.extension);
        if (extensions.length > 0) {
          const last = extensions[extensions.length - 1];
          setImportanceIf(extensions, "medium", 
              n => n.intervalFromRoot.number !== 7 && n.intervalFromRoot.number !== last.intervalFromRoot.number);

          if (last.intervalFromRoot.number === 13) {
            setImportanceIf(extensions, "low", n => n.intervalFromRoot.number === 11);
          }
        }
    }
    
    return notes
  }

  private buildInversion(): Inversion | undefined {
    if (this.rootNote === this.bassNote) {
      return undefined;
    }

    const bassDegree = this.notes.find(sd => sd.spelledNote === this.bassNote.spelledNote)?.intervalFromRoot.number;
    switch (bassDegree) {
      case 3:
        return { degree: 1 };
      case 5:
        return { degree: 2 };
      case 7:
        return { degree: 3 };
      default:
        return undefined;
    }
  }

  private validateOutsideScale(beyondOctave: RelativeNote[]) {
    // Compare simple intervals: a 9th is the same note as a 2nd (C6add13, Cadd2add9 repeat a note)
    const counts = [...beyondOctave].map(n => String(simpleIntervalNumber(n.intervalFromRoot.number)) + n.intervalFromRoot.quality)
      .reduce((prev, value) => ({ ...prev, [value]: prev[value] ? prev[value] + 1 : 1 }), {} as Record<string, number>);

    for (const value of Object.values(counts)) {
      if (value > 1) {
        // can't contain duplicate additions or duplications
        throw new Error("Chord can't have duplicated additions and extensions");
      }
    }
  }
}

function simpleIntervalNumber(n: number) {
  return ((n - 1) % NOTE_LETTERS.length) + 1;
}

function convertToRole(n: number) {
  if (n < 1 || n > 13) {
    throw new Error(`We don't support ${n} as ordinal`);
  }
  switch (n) {
    case 1:
      return "root";
    case 2:
      return "second";
    case 3:
      return "third";
    case 4:
      return "fourth";
    case 5:
      return "fifth";
    case 6:
      return "sixth";
    case 7:
      return "seventh";
    case 8:
      return "octave";
    case 9:
      return "ninth";
    case 11:
      return "eleventh";
    case 13:
      return "thirteenth";
    default:
      return `${n}th`;
  }
}

function normalizeDifference(difference: number): number {
  if (difference > 6) {
    return difference - 12;
  } else if (difference < -6) {
    return difference + 12;
  }
  return difference;
}

function sameNoteInChord({intervalFromRoot: { number: n1, quality: q1 }}: RelativeNote, {intervalFromRoot: { number: n2, quality: q2 }}: RelativeNote) {
  return n1 === n2 && q1 === q2;
}

function sameNormalizedNoteInChord({intervalFromRoot: { number: n1, quality: q1 }}: RelativeNote, {intervalFromRoot: { number: n2, quality: q2 }}: RelativeNote) {
  return simpleIntervalNumber(n1) === simpleIntervalNumber(n2) && q1 === q2;
}

function setImportanceIf(notes: RelativeNote[], importance: NoteImportance, predicate: (note: RelativeNote) => boolean) {
  notes.filter(predicate).forEach(n => {
    n.importance = importance
  });

}