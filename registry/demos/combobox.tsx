import * as React from 'react';

import { Combobox, ComboboxMulti, type ComboboxOption } from '@/components/ui/combobox';

function Dot({ className }: { className: string }) {
  return <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${className}`} />;
}

const projects: ComboboxOption[] = [
  { value: 'urban-tasks', label: 'Urban Tasks', icon: <Dot className="bg-terra" /> },
  { value: 'drops', label: 'Drops', icon: <Dot className="bg-sage" /> },
  { value: 'daybranch', label: 'Daybranch', icon: <Dot className="bg-brass-deep" /> },
  { value: 'cogas', label: 'Cogas', icon: <Dot className="bg-indigo" /> },
  { value: 'studio-site', label: 'Studio site', icon: <Dot className="bg-ink" /> },
];

const labels: ComboboxOption[] = [
  { value: 'errands', label: 'Errands' },
  { value: 'home', label: 'Home' },
  { value: 'work', label: 'Work' },
  { value: 'waiting', label: 'Waiting on someone', keywords: ['blocked'] },
  { value: 'someday', label: 'Someday' },
];

export default function ComboboxDemo() {
  const projectId = React.useId();
  const labelsId = React.useId();
  const [project, setProject] = React.useState('');
  const [chosenLabels, setChosenLabels] = React.useState<string[]>(['home']);

  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <label htmlFor={projectId} className="text-sm font-semibold">
          Project
        </label>
        <Combobox
          id={projectId}
          options={projects}
          value={project}
          onValueChange={setProject}
          placeholder="Choose a project"
          searchPlaceholder="Search projects"
          emptyText="No project found."
          label="Projects"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor={labelsId} className="text-sm font-semibold">
          Labels
        </label>
        <ComboboxMulti
          id={labelsId}
          options={labels}
          value={chosenLabels}
          onValueChange={setChosenLabels}
          placeholder="Add labels"
          searchPlaceholder="Search labels"
          emptyText="No label found."
          label="Labels to add"
        />
      </div>
    </div>
  );
}
