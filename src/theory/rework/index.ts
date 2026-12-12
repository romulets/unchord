// Public API of the theory rework. The front end must import only from here.
export { noteFromString, type Note } from "./notes";
export { getScale, SCALE_TYPES, type ScaleNote, type ScaleType } from "./scales";
export { chordFromString, type Chord, type ChordNote, type ChordNoteRoles } from "./chord";
