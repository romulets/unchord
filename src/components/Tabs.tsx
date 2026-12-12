export type TabId = 'chord' | 'scales';

interface TabsProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export function Tabs({ active, onChange }: TabsProps) {
  return (
    <div className="rw-tabs" role="tablist">
      <button
        role="tab"
        className="rw-tab"
        aria-selected={active === 'chord'}
        onClick={() => onChange('chord')}
      >
        Chord
      </button>
      <button
        role="tab"
        className="rw-tab"
        aria-selected={active === 'scales'}
        onClick={() => onChange('scales')}
      >
        Scales
      </button>
    </div>
  );
}
