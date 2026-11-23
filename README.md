# unchord

A browser-only app for studying music theory through chords. Type a chord symbol and unchord:

- parses it and spells every note correctly (Gb13 gives Fb and Cb, A#m6 gives F##)
- explains each note: its interval from the root, and whether it is a chord tone, an extension or an added colour tone
- names the bass: the inversion when the 3rd, 5th or 7th is in the bass, otherwise its interval from the root
- draws the chord on a guitar fretboard with a configurable tuning
- fades the notes a guitarist would usually leave out when a chord has too many notes to play

## Supported chord symbols

| Part | Examples |
|---|---|
| Root | `C`, `F#`, `Bb`, `Cbb` |
| Minor | `Cm`, `Cmin`, `C-` |
| Extensions (stack: 13 implies 7, 9 and 11) | `C7`, `C9`, `C11`, `C13` |
| Major 7th | `Cmaj7`, `CM7`, `CΔ7`, `Cm(maj7)`, `CmM7` |
| Additions (one note, no 7th implied) | `C2`, `C6`, `Cadd2`, `Cadd4`, `Cadd9`, `Cadd11`, `Cadd13`, `C6/9`, `C7add13` |
| Bass | `C/E`, `C7/Bb`, `C/F#`, `C6/9/E` |

Chords that repeat a note are rejected, also across the octave (`C9add9`, `C6add13`, `Cadd2add9`).
Ambiguous shorthand is rejected too: `C4` (usually means Csus4) and `C/9`.

## Colours

| Colour | Meaning |
|---|---|
| Root | the root of the chord |
| Chord tone | 3rd, 5th, 6th |
| Chord tone with extension outline | 7th |
| Extension | 9th, 11th, 13th implied by the stack |
| Added colour tone | add2, add4, add9, add11, add13, the 9 of 6/9 |
| Bass | the bass note, shown on the three lowest strings |
| Faded / very faded | notes that can be left out / should be left out first |

## Development

Requires Node 26 and pnpm.

```sh
pnpm install
pnpm dev        # start the app
pnpm test       # run the tests (vitest)
pnpm tsc -b     # type-check (vitest does not type-check)
pnpm lint
```

The theory lives in `src/theory` (parsing, chord building, fretboard) and is independent of React.
The UI lives in `src/components`.

## TODO

### Chord qualities (same slot as minor: design them together)
- [ ] **sus** (suspended): `Csus4`, `Csus2`, `Csus`. The 2nd or 4th replaces the 3rd
- [ ] **power chord**: `C5`. No 3rd. It currently parses and then throws
- [ ] **augmented**: `C+`, `Caug`. Raised 5th
- [ ] **diminished**: `Cdim`, `C°`. Minor 3rd and diminished 5th
- [ ] decide how a sus4 combines with an 11 (`C11` vs `C9sus4`)

### Diminished 7th chords
- [ ] **dim7**: `C°7`, `Cdim7`. Diminished 7th (Bbb, not A)
- [ ] **half-diminished**: `Cø`, `Cm7b5`. Diminished triad with a minor 7th

### Parentheses and alterations
- [ ] parentheses around additions: `C(add9)`, `C7(13)`
- [ ] alterations: `b5`, `#5`, `b9`, `#9`, `#11`, `b13`, e.g. `C7(b9)`, `Bbmaj7(#11)`
- [ ] check that `Cm7b5` and `Cø` build the same chord
- [ ] omissions: `C(no3)`, `C7(no5)`

### Importance (which notes to leave out)
- [ ] an altered 5th (b5, #5) always stays high
- [ ] in sus chords the 2nd or 4th takes the place of the 3rd as a high note
- [ ] C11 usually leaves out the 3rd, not the 11
- [ ] in minor chords the 11 does not clash with the 3rd, so it could stay medium instead of low

### Fretboard
- [ ] voicing heatmap
- [ ] fret board test where a colour tone is placed on the board
- [ ] scope `.importance-low` to `.fret-board` in `FretBoard.css`

### Spelling
- [ ] roots with double accidentals can need triple accidentals: `A##` throws "Unsupported accidental: 3"
  because its major 3rd is C###. Decide whether to reject these roots with a clear error or respell them (A## → B)

### Code
- [ ] React and style review (postponed)
