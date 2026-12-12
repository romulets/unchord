import { useState } from 'react';
import { chordFromString, SCALE_TYPES, type Chord, type ScaleType } from './theory';
import { Tabs, type TabId } from './components/Tabs';
import { ScalePills } from './components/ScalePills';
import { ScaleGrid } from './components/ScaleGrid';
import { ChordGrid } from './components/ChordGrid';
import { PianoRepresentation } from './components/PianoRepresentation';
import './App.css';

export default function App() {
  const [input, setInput] = useState<string>('');
  const [tab, setTab] = useState<TabId>('chord');
  const [selected, setSelected] = useState<ScaleType[]>(['major']);

  // Last chord that parsed successfully; kept when the input is cleared or invalid.
  const [chord, setChord] = useState<Chord | undefined>(undefined);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleInputChange = (value: string) => {
    setInput(value);
    const result = parse(value);
    setError(result.error);
    if (result.chord) {
      setChord(result.chord);
    }
  };

  // Keep rows in the canonical order from the theory API, whatever the click order was.
  const orderedSelection = SCALE_TYPES.filter(type => selected.includes(type));

  const toggle = (type: ScaleType) => {
    setSelected(current =>
      current.includes(type) ? current.filter(t => t !== type) : [...current, type]
    );
  };

  return (
    <main className="rw-app">
      <h1 className="rw-title">Unchord</h1>
      <div className="rw-toolbar">
      <form onSubmit={e => e.preventDefault()}>
        <input
          type="text"
          className="rw-input"
          placeholder="Enter a chord"
          value={input}
          onChange={e => handleInputChange(e.target.value)}
        />
        {error && <span className="rw-error">{error}</span>}
      </form>

      <Tabs active={tab} onChange={setTab} />
      </div>

      {tab === 'chord' && chord && (
        <div className="rw-scroll-x">
          <ChordGrid chord={chord} />
          <PianoRepresentation chord={chord} />
        </div>
      )}

      {tab === 'scales' && (
        <>
          <ScalePills selected={selected} onToggle={toggle} />
          {chord && (
            <div className="rw-scroll-x">
              <ScaleGrid root={chord.root.scaleNote.note} types={orderedSelection} />
            </div>
          )}
        </>
      )}
    </main>
  );
}

function parse(input: string): { chord?: Chord; error?: string } {
  if (input.trim() === '') {
    return {};
  }
  try {
    return { chord: chordFromString(input.trim()) };
  } catch (err) {
    return { error: (err as Error).message };
  }
}
