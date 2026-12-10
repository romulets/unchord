import { useState } from 'react';
import { noteFromString, SCALE_TYPES, type Note, type ScaleType } from '../../theory/rework';
import { Tabs, type TabId } from './Tabs';
import { ScalePills } from './ScalePills';
import { ScaleGrid } from './ScaleGrid';
import './rework.css';

export function ReworkApp() {
  const [input, setInput] = useState<string>('');
  const [tab, setTab] = useState<TabId>('scales');
  const [selected, setSelected] = useState<ScaleType[]>(['major']);

  const { note, error } = parse(input);
  // Keep rows in the canonical order from the theory API, whatever the click order was.
  const orderedSelection = SCALE_TYPES.filter(type => selected.includes(type));

  const toggle = (type: ScaleType) => {
    setSelected(current =>
      current.includes(type) ? current.filter(t => t !== type) : [...current, type]
    );
  };

  return (
    <main className="rw-app">
      <h1>Unchord</h1>
      <form onSubmit={e => e.preventDefault()}>
        <input
          type="text"
          className="rw-input"
          placeholder="Enter a note"
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        {error && <span className="rw-error">{error}</span>}
      </form>

      <Tabs active={tab} onChange={setTab} />

      {tab === 'scales' && (
        <>
          <ScalePills selected={selected} onToggle={toggle} />
          {note && (
            <div className="rw-scroll-x">
              <ScaleGrid root={note} types={orderedSelection} />
            </div>
          )}
        </>
      )}
    </main>
  );
}

function parse(input: string): { note?: Note; error?: string } {
  if (input.trim() === '') {
    return {};
  }
  try {
    return { note: noteFromString(input.trim()) };
  } catch (err) {
    return { error: (err as Error).message };
  }
}
