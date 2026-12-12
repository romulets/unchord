# unchord

A browser-only app for studying music theory through chords. The theory is being rebuilt from scratch while following
*Hands-On Music Theory* by Richard Wentk, one chapter section at a time. The first version still works and is kept at `/old`.

| Path | What |
|---|---|
| `/` | the new version (this README describes it) |
| `/old` | the first version: full chord parser and guitar fretboard (`src/old`) |

## What we have

### Theory (`src/theory`, no React)
- **Notes**: letters A to G with sharps and flats (`#`, `b`, `♯`, `♭`), including double and triple accidentals (`F♯♯`, `G♭♭♭`).
  Mixed accidentals (`Cb#`) and invalid roots are rejected with an error.
- **Scales**: major, natural minor, harmonic minor, major pentatonic, minor pentatonic and blues.
  Every note is spelled correctly, even with double accidentals (A♯ major gives C♯♯, F♯♯, G♯♯), and carries its scale degree,
  its semitones from the root and its pitch class (0 to 11, counted from C).
- **Chords**: major triads only (`C`, `F♯`, `B♭`). Every chord note has its chord degree (1, 3, 5) and its roles:
  root, bass, tone. The root is also the bass for now.
- `src/theory/index.ts` is the API contract. The UI imports only from there.

### UI (`src/App.tsx`, `src/components`)
- one input for the chord. When it is cleared or invalid, the last valid chord stays on screen
- **Chord tab**: a 12 column grid with the major scale of the root, only the chord notes coloured, and a three octave piano
- **Scales tab**: pills to pick any number of scales (major by default), each drawn on the same 12 column grid
- the UI has no theory logic. If something is missing, it goes to the theory first

### Colours (Chord tab)

| Colour | Meaning |
|---|---|
| Yellow | root |
| Orange | bass (shown only when the bass is not also the root) |
| Green | chord tone |
| Gray | scale note that is not in the chord |

When a note has several roles, the first in this order wins: root, bass, tone.

## What is missing

The list follows the sub chapters of *Chapter 3: Chords and Colors*. A box ticked means it exists in the new version.
Items marked *(old)* already work in the first version and can be used as a reference.

### Using Scales
- [x] scales as a source of notes for tunes and chords

### Making Shapes
- [x] **Steps and Jumps**: semitones and tones, scales as semitone counts from the root (`0, 2, 4, 5, 7, 9, 11`)
- [x] **Scale Degrees**: every scale note knows its degree
- [ ] **Beyond Scale Degrees**: major, minor and perfect intervals (major 3rd, minor 7th, perfect 5th...), and the major scale intervals against the minor ones
- [ ] **Starting Anywhere**: the interval between any two notes, not only from the root
- [ ] interval cheat sheets (Table 3.1, and the full one in Table 3.5 with the tritone and every semitone count)

### Building Simple Chords
- [x] major triad (1, 3, 5)
- [ ] minor, diminished and augmented triads. The formulas exist in `chord_formulas.ts` but nothing uses them yet *(old)*
- [ ] **Spelling Chords**: closed (block) and open position, doubled notes at other octaves
- [ ] **Rule of Thirds**: build a triad on every degree of a scale and keep the ones that stay inside the scale
- [ ] **Getting Started with Chord Symbols**: parse the quality after the root: `C`, `Cmaj`, `Cm`, `Cmin`, `C-` *(old)*
- [ ] **Roman numeral symbols** (relative pitches): `I`, `IV`, `V`, `i`, `iv`, `v`

### Tricks, Tips, and Progressions
- [ ] **three chord trick**: I-IV-V in any key, major (C, F, G) and minor (Am, Dm, Em)
- [ ] **More Three-Chord Tricks**: I-V-IV, IV-V-I, V-IV-I, IV-I-V, V-I-IV, I-IV-I-V
- [ ] **Major to Minor**: add a minor chord to I-IV-V
- [ ] the chords that fit a major scale (Table 3.3) and a minor scale (Table 3.4), for natural, harmonic and melodic minor
- [ ] a progression as a list of chords, drawn on the piano

### Beyond Simple Chords
Six ways to add colour: color notes, suspensions, sevenths, inversions, diminished and augmented, and free harmony.

#### Those Other Intervals
- [ ] **Adding Color Notes**: `add2`, `add4`, `add9`, `add11`, `add13`, `6`, `6/9` *(old)*
- [ ] **Using Suspensions**: `sus2`, `sus4`, where the 2nd or 4th replaces the 3rd *(old: not done either)*
- [ ] **Uncanny Sevenths**: `7`, `maj7`, `m7`, `m(maj7)`, and the twelve bar blues on I7, IV7 and V7 *(old)*

#### Upside Down
- [ ] **Inversions**: root position, first and second inversion
- [ ] slash chords (`C/E`), where the bass is not the root. This needs the bass role to move away from the root *(old)*
- [ ] inversion symbols: figured bass `6` and `6/4`, `b` and `c`, and `A`, `B`, `C`
- [ ] the smooth change rule: pick the inversion that changes the fewest notes between two chords

#### Exotic Colors
- [ ] **Beyond the Octave**: 9, 11 and 13 as 2, 4 and 6 an octave up, and the free 7th, 9th, 11th they bring *(old)*
- [ ] **Diminished chords**: `dim`, `°`, `dim7` (with the double flat 7th), half diminished `ø` and `m7b5`
- [ ] **Augmented chords**: `aug`, `+`
- [ ] the semitone effect: moving a diminished or augmented chord by one note to reach neighbours

### Harmony Stahp!
Optional and advanced in the book. Last on the list.
- [ ] **Substitutions**
- [ ] **Secondary Dominants**
- [ ] **Jazz Harmony**
- [ ] **Free Harmony**: alterations (`b5`, `#9`...), parentheses, omissions (`no3`) *(old: not done either)*

### Not from the book, but still open
- [ ] a guitar representation next to the piano (the old fretboard is in `src/old`)
- [ ] more Chord tab views: choose the scale to show, instead of always the major scale of the root
- [ ] roots with many accidentals: stacking more than a few sharps or flats is not handled
- [ ] chord input errors name the problem for chord symbols (today `Cm` says "Invalid chord")

## Development

Requires Node 26 and pnpm.

```sh
pnpm install
pnpm dev        # start the app, then open / or /old
pnpm test       # run the tests (vitest)
pnpm tsc -b     # type-check (vitest does not type-check)
pnpm lint
```

The build also copies `index.html` to `404.html`, so `/old` still loads after a refresh on GitHub Pages.
