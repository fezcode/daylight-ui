import { PlusIcon } from '@phosphor-icons/react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DataTable, DataTableColumnHeader, createDataTableColumnHelper } from '@/components/ui/data-table';

type Project = 'Urban Tasks' | 'Drops' | 'Daybranch' | 'Cogas' | 'Website';
type Status = 'To do' | 'In progress' | 'Done';

type Task = {
  id: string;
  title: string;
  project: Project;
  status: Status;
  /** ISO date, so it sorts and searches as text. */
  due: string;
  /** Hours. */
  estimate: number;
};

const tasks: Task[] = [
  { id: 't1', title: 'Write the release notes for 2.4', project: 'Urban Tasks', status: 'In progress', due: '2026-12-09', estimate: 2 },
  { id: 't2', title: 'Fix the burndown chart on narrow screens', project: 'Urban Tasks', status: 'To do', due: '2026-12-11', estimate: 3 },
  { id: 't3', title: 'Add recurring tasks to the weekly view', project: 'Urban Tasks', status: 'To do', due: '2026-12-18', estimate: 8 },
  { id: 't4', title: 'Answer the import question from support', project: 'Urban Tasks', status: 'Done', due: '2026-12-04', estimate: 1 },
  { id: 't5', title: 'Move dashboards to the new chart kit', project: 'Urban Tasks', status: 'In progress', due: '2026-12-15', estimate: 5 },
  { id: 't6', title: 'Archive projects with no open tasks', project: 'Urban Tasks', status: 'To do', due: '2027-01-08', estimate: 2 },
  { id: 't7', title: 'Ship the mobile build', project: 'Drops', status: 'In progress', due: '2026-12-12', estimate: 6 },
  { id: 't8', title: 'Show upload progress for large files', project: 'Drops', status: 'Done', due: '2026-12-02', estimate: 4 },
  { id: 't9', title: 'Expire drops after an hour on the server too', project: 'Drops', status: 'Done', due: '2026-11-28', estimate: 3 },
  { id: 't10', title: 'Let people resend a drop to the same device', project: 'Drops', status: 'To do', due: '2026-12-19', estimate: 2 },
  { id: 't11', title: 'Test pairing on a slow connection', project: 'Drops', status: 'To do', due: '2026-12-10', estimate: 1.5 },
  { id: 't12', title: 'Write the privacy page', project: 'Drops', status: 'In progress', due: '2026-12-14', estimate: 2 },
  { id: 't13', title: 'Draw the merge animation', project: 'Daybranch', status: 'To do', due: '2026-12-16', estimate: 4 },
  { id: 't14', title: 'Keep the branch list in order of last commit', project: 'Daybranch', status: 'Done', due: '2026-12-01', estimate: 1 },
  { id: 't15', title: 'Add a note field to each commit', project: 'Daybranch', status: 'In progress', due: '2026-12-13', estimate: 3 },
  { id: 't16', title: 'Export a branch as a plain text file', project: 'Daybranch', status: 'To do', due: '2027-01-05', estimate: 2.5 },
  { id: 't17', title: 'Pick a colour for archived branches', project: 'Daybranch', status: 'Done', due: '2026-11-30', estimate: 0.5 },
  { id: 't18', title: 'Answer the guide corrections', project: 'Cogas', status: 'To do', due: '2026-12-12', estimate: 1 },
  { id: 't19', title: 'Publish the new boss guide', project: 'Cogas', status: 'In progress', due: '2026-12-10', estimate: 3 },
  { id: 't20', title: 'Add a table of contents to long guides', project: 'Cogas', status: 'To do', due: '2026-12-22', estimate: 5 },
  { id: 't21', title: 'Fix images that load twice', project: 'Cogas', status: 'Done', due: '2026-12-03', estimate: 2 },
  { id: 't22', title: 'Check every guide link before the holidays', project: 'Cogas', status: 'To do', due: '2026-12-20', estimate: 2 },
  { id: 't23', title: 'Renew the domain', project: 'Website', status: 'Done', due: '2026-12-01', estimate: 0.5 },
  { id: 't24', title: 'Write the landing page copy', project: 'Website', status: 'In progress', due: '2026-12-09', estimate: 3 },
  { id: 't25', title: 'Compress the hero images', project: 'Website', status: 'To do', due: '2026-12-11', estimate: 1 },
  { id: 't26', title: 'Add the Cogas tile to the apps page', project: 'Website', status: 'To do', due: '2026-12-17', estimate: 1.5 },
  { id: 't27', title: 'Update the footer links', project: 'Website', status: 'Done', due: '2026-12-05', estimate: 0.5 },
  { id: 't28', title: 'Try the strict content policy on staging', project: 'Website', status: 'In progress', due: '2026-12-15', estimate: 2 },
  { id: 't29', title: 'Plan the January roadmap', project: 'Urban Tasks', status: 'To do', due: '2026-12-30', estimate: 2 },
  { id: 't30', title: 'Back up the task database', project: 'Urban Tasks', status: 'Done', due: '2026-12-06', estimate: 1 },
];

const projectBadge = {
  'Urban Tasks': 'terra',
  Drops: 'sage',
  Daybranch: 'brass',
  Cogas: 'indigo',
  Website: 'neutral',
} as const;

const statusDot = {
  Done: 'bg-sage',
  'In progress': 'bg-brass',
  'To do': 'bg-wash-strong',
} as const;

const dueFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

const helper = createDataTableColumnHelper<Task>();

const columns = helper.columns([
  helper.accessor('title', {
    header: 'Task',
    enableHiding: false,
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  helper.accessor('project', {
    header: 'Project',
    cell: (info) => <Badge variant={projectBadge[info.getValue()]}>{info.getValue()}</Badge>,
  }),
  helper.accessor('status', {
    header: 'Status',
    cell: (info) => (
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <span aria-hidden className={`size-2 rounded-full ${statusDot[info.getValue()]}`} />
        {info.getValue()}
      </span>
    ),
  }),
  helper.accessor('due', {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Due" />,
    cell: (info) => (
      <time dateTime={info.getValue()} className="whitespace-nowrap text-soft">
        {dueFormat.format(new Date(`${info.getValue()}T00:00:00`))}
      </time>
    ),
    meta: { label: 'Due' },
  }),
  helper.accessor('estimate', {
    header: 'Estimate',
    cell: (info) => <span className="tabular-nums">{info.getValue()} h</span>,
    meta: { className: 'text-right' },
  }),
]);

const rowLabel = (task: Task) => `Select ${task.title}`;
const rowId = (task: Task) => task.id;

export default function DataTableDemo() {
  return (
    <DataTable
      label="Tasks"
      columns={columns}
      data={tasks}
      getRowId={rowId}
      rowLabel={rowLabel}
      filterLabel="Search tasks"
      filterPlaceholder="Search tasks"
      pageSize={8}
      pageSizeOptions={[8, 16, 32]}
      toolbar={
        <Button>
          <PlusIcon aria-hidden weight="bold" />
          New task
        </Button>
      }
    />
  );
}
