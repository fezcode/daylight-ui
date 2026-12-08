import { Kbd, KbdGroup } from '@/components/ui/kbd';

const shortcuts = [
  { label: 'New task', keys: ['N'] },
  { label: 'Search tasks', keys: ['Ctrl', 'K'] },
  { label: 'Mark as done', keys: ['Ctrl', 'Enter'] },
  { label: 'Move to tomorrow', keys: ['Shift', 'T'] },
];

export default function KbdDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-5">
      <p className="text-[15px] text-soft">
        Press <Kbd>/</Kbd> anywhere to jump to search.
      </p>
      <ul className="flex flex-col divide-y divide-line rounded-card bg-panel px-5">
        {shortcuts.map((s) => (
          <li key={s.label} className="flex items-center justify-between gap-6 py-3 text-[15px]">
            <span>{s.label}</span>
            <KbdGroup>
              {s.keys.map((k) => (
                <Kbd key={k}>{k}</Kbd>
              ))}
            </KbdGroup>
          </li>
        ))}
      </ul>
    </div>
  );
}
