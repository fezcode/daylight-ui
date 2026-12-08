import * as React from 'react';
import { CheckIcon, PlusIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { DatePicker } from '@/components/ui/date-picker';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldControl, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/ui/mark';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

/*
 * A day planner for Urban Tasks: the month on the left with dots on busy days,
 * the chosen day's schedule on the right with tasks as small cards tinted by
 * project, and an "Add task" dialog. The dates are fixed (December 2026) so the
 * page reads the same every time; a real app would use today's date.
 */
const TODAY = new Date(2026, 11, 8);
const NOW_MINUTES = 10 * 60 + 40;
const DAY_START = 8;
const DAY_END = 20;
const HOUR_PX = 56;

const PROJECTS = {
  kitchen: { name: 'Kitchen renovation', card: 'bg-terra-tint text-terra-ink', dot: 'bg-terra', badge: 'terra' },
  studio: { name: 'Studio site', card: 'bg-sage-tint text-sage-ink', dot: 'bg-sage', badge: 'sage' },
  garden: { name: 'Garden', card: 'bg-brass-tint text-brass-ink', dot: 'bg-brass', badge: 'brass' },
  tax: { name: 'Tax return', card: 'bg-indigo-tint text-indigo-ink', dot: 'bg-indigo', badge: 'indigo' },
} as const;

type ProjectId = keyof typeof PROJECTS;

const PROJECT_IDS = Object.keys(PROJECTS) as ProjectId[];

function isProjectId(value: string): value is ProjectId {
  return value in PROJECTS;
}

type Task = {
  id: string;
  title: string;
  project: ProjectId;
  date: Date;
  /** Minutes after midnight. */
  start: number;
  /** Minutes. */
  estimate: number;
  note?: string;
  done?: boolean;
};

const at = (day: number) => new Date(2026, 11, day);

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Order kitchen tiles', project: 'kitchen', date: at(8), start: 540, estimate: 90, note: 'Matte white, 10 by 10. Ask about the delivery date.' },
  { id: 't2', title: 'Review homepage copy', project: 'studio', date: at(8), start: 660, estimate: 60 },
  { id: 't3', title: 'Plant the winter bulbs', project: 'garden', date: at(8), start: 810, estimate: 45, note: 'Tulips along the back fence.' },
  { id: 't4', title: 'Gather receipts for the accountant', project: 'tax', date: at(8), start: 960, estimate: 60 },
  { id: 't5', title: 'Measure the pantry wall', project: 'kitchen', date: at(9), start: 600, estimate: 60 },
  { id: 't6', title: 'Publish the December changelog', project: 'studio', date: at(9), start: 900, estimate: 30 },
  { id: 't7', title: 'Fix the image grid on mobile', project: 'studio', date: at(10), start: 570, estimate: 120 },
  { id: 't8', title: 'Pick up mulch', project: 'garden', date: at(10), start: 840, estimate: 60 },
  { id: 't9', title: 'Choose cabinet handles', project: 'kitchen', date: at(14), start: 600, estimate: 45 },
  { id: 't10', title: 'File quarterly VAT', project: 'tax', date: at(17), start: 660, estimate: 90, note: 'Due on the 20th.' },
  { id: 't11', title: 'Prune the apple tree', project: 'garden', date: at(21), start: 540, estimate: 60 },
];

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const formatDay = (date: Date) => `${WEEKDAYS[date.getDay()]} ${date.getDate()} ${MONTHS[date.getMonth()]}`;

const formatTime = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** Half-hour start times across the visible day, as "HH:MM" values. */
const TIME_OPTIONS = Array.from({ length: (DAY_END - DAY_START) * 2 }, (_, i) => DAY_START * 60 + i * 30);

/** Puts overlapping tasks side by side: each gets a lane, and the day knows how many lanes it needs. */
function layOut(tasks: Task[]) {
  const sorted = [...tasks].sort((a, b) => a.start - b.start);
  const laneEnds: number[] = [];
  const placed = sorted.map((task) => {
    let lane = laneEnds.findIndex((end) => end <= task.start);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(0);
    }
    laneEnds[lane] = task.start + task.estimate;
    return { task, lane };
  });
  return { placed, lanes: Math.max(1, laneEnds.length) };
}

function TaskCard({ task, onToggleDone }: { task: Task; onToggleDone: () => void }) {
  const titleId = React.useId();
  const project = PROJECTS[task.project];
  const end = task.start + task.estimate;
  const height = (task.estimate / 60) * HOUR_PX;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            'flex size-full cursor-pointer flex-col items-start overflow-hidden rounded-small px-2.5 py-1.5 text-left',
            'text-[13px] leading-tight transition-[filter] duration-200 ease-day hover:brightness-[0.97]',
            project.card,
            // Done reads as quiet, not faded: faded text would fail contrast.
            task.done && 'bg-sunken text-soft',
          )}
        >
          <span className={cn('w-full truncate font-semibold', task.done && 'line-through')}>{task.title}</span>
          {height >= 44 && (
            <span className="w-full truncate font-normal">
              {formatTime(task.start)} – {formatTime(end)}
            </span>
          )}
          {task.done && <span className="sr-only">(done)</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-labelledby={titleId} className="grid w-[min(18rem,calc(100vw-2rem))] gap-3">
        <Badge variant={project.badge}>{project.name}</Badge>
        <div className="grid gap-1">
          <h3 id={titleId} className="font-display text-xl leading-tight font-bold tracking-display">
            {task.title}
          </h3>
          <p className="text-sm text-soft">
            {formatDay(task.date)} · {formatTime(task.start)} – {formatTime(end)} · {formatDuration(task.estimate)}
          </p>
        </div>
        {task.note && <p className="text-[15px] leading-relaxed">{task.note}</p>}
        <Button size="sm" variant={task.done ? 'quiet' : 'accent'} className="justify-self-start" onClick={onToggleDone}>
          {task.done ? (
            'Mark as not done'
          ) : (
            <>
              <CheckIcon weight="bold" />
              Mark as done
            </>
          )}
        </Button>
      </PopoverContent>
    </Popover>
  );
}

type Errors = { title?: string; estimate?: string };

export default function PlannerBlock() {
  const scheduleTitleId = React.useId();
  const dateLabelId = React.useId();

  const [tasks, setTasks] = React.useState<Task[]>(INITIAL_TASKS);
  const [day, setDay] = React.useState<Date>(TODAY);
  const [month, setMonth] = React.useState<Date>(new Date(2026, 11, 1));

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [title, setTitle] = React.useState('');
  const [project, setProject] = React.useState<ProjectId>('kitchen');
  const [date, setDate] = React.useState<Date>(TODAY);
  const [time, setTime] = React.useState('14:00');
  const [estimate, setEstimate] = React.useState('60');
  const [errors, setErrors] = React.useState<Errors>({});

  const dayTasks = tasks.filter((task) => sameDay(task.date, day));
  const { placed, lanes } = layOut(dayTasks);
  const planned = dayTasks.reduce((sum, task) => sum + task.estimate, 0);
  const busyDays = tasks.map((task) => task.date);
  const showNow = sameDay(day, TODAY);
  const hours = Array.from({ length: DAY_END - DAY_START + 1 }, (_, i) => DAY_START + i);

  function openDialog(open: boolean) {
    if (open) {
      setTitle('');
      setProject('kitchen');
      setDate(day);
      setTime('14:00');
      setEstimate('60');
      setErrors({});
    }
    setDialogOpen(open);
  }

  function onAddTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const minutes = Number(estimate);
    const next: Errors = {};
    if (!title.trim()) next.title = 'Give the task a title.';
    if (!Number.isFinite(minutes) || minutes < 5 || minutes > 480) next.estimate = 'Use 5 to 480 minutes.';
    setErrors(next);
    if (next.title || next.estimate) return;

    const [h = DAY_START, m = 0] = time.split(':').map(Number);
    setTasks((current) => [
      ...current,
      {
        id: `new-${current.length + 1}`,
        title: title.trim(),
        project,
        date,
        start: h * 60 + m,
        estimate: Math.round(minutes),
      },
    ]);
    setDay(date);
    setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    setDialogOpen(false);
  }

  function toggleDone(id: string) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  return (
    <div data-accent="terra" className="min-h-svh bg-paper text-ink">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <Logo>Urban Tasks</Logo>
        <Button onClick={() => openDialog(true)}>
          <PlusIcon weight="bold" />
          Add task
        </Button>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 sm:px-8 md:grid-cols-[auto_minmax(0,1fr)]">
        <div className="grid gap-1 md:col-span-2">
          <h1 className="font-display text-[40px] leading-none font-bold tracking-display">Planner</h1>
          <p className="text-[15px] text-soft">Pick a day to see what is on it.</p>
        </div>

        <aside aria-label="Calendar" className="grid content-start gap-4">
          <Card className="items-center gap-4 px-4 py-4">
            <Calendar
              mode="single"
              selected={day}
              onSelect={(next: Date | undefined) => {
                if (next) setDay(next);
              }}
              month={month}
              onMonthChange={setMonth}
              today={TODAY}
              modifiers={{ busy: busyDays }}
              modifiersClassNames={{
                busy: cn(
                  'after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:z-10 after:size-1.5',
                  'after:-translate-x-1/2 after:rounded-full after:bg-terra after:shadow-[0_0_0_1.5px_var(--panel)]',
                ),
              }}
              footer="Dots mark days with tasks."
            />
          </Card>
          <ul aria-label="Projects" className="grid grid-cols-2 gap-x-4 gap-y-2 px-1 text-sm text-soft">
            {PROJECT_IDS.map((id) => (
              <li key={id} className="flex min-w-0 items-center gap-2">
                <span aria-hidden="true" className={cn('size-2.5 shrink-0 rounded-full', PROJECTS[id].dot)} />
                <span className="truncate">{PROJECTS[id].name}</span>
              </li>
            ))}
          </ul>
        </aside>

        <section aria-labelledby={scheduleTitleId} className="min-w-0">
          <Card className="gap-5 px-4 py-5 sm:px-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 id={scheduleTitleId} className="font-display text-[26px] leading-tight font-bold tracking-display">
                {formatDay(day)}
              </h2>
              <p className="text-sm text-soft">
                {dayTasks.length === 0
                  ? 'Nothing planned yet.'
                  : `${dayTasks.length} ${dayTasks.length === 1 ? 'task' : 'tasks'}, ${formatDuration(planned)} planned`}
              </p>
            </div>

            {showNow && <p className="sr-only">It is {formatTime(NOW_MINUTES)} now.</p>}

            <div className="relative mt-2" style={{ height: (DAY_END - DAY_START) * HOUR_PX }}>
              <div aria-hidden="true" className="absolute inset-0">
                {hours.map((hour, index) => (
                  <div
                    key={hour}
                    className="absolute inset-x-0 flex items-center gap-3"
                    style={{ top: index * HOUR_PX, transform: 'translateY(-50%)' }}
                  >
                    <span className="w-10 shrink-0 text-right text-xs text-soft tabular-nums">{hour}:00</span>
                    <span className="h-px flex-1 bg-line" />
                  </div>
                ))}
              </div>

              <ol aria-label={`Tasks on ${formatDay(day)}`} className="absolute inset-y-0 right-0 left-[3.25rem] overflow-hidden">
                {placed.map(({ task, lane }) => {
                  const top = ((task.start - DAY_START * 60) / 60) * HOUR_PX;
                  const height = Math.max(30, (task.estimate / 60) * HOUR_PX);
                  return (
                    <li
                      key={task.id}
                      className="absolute p-0.5"
                      style={{
                        top,
                        height,
                        left: `calc(${lane} * 100% / ${lanes})`,
                        width: `calc(100% / ${lanes})`,
                      }}
                    >
                      <TaskCard task={task} onToggleDone={() => toggleDone(task.id)} />
                    </li>
                  );
                })}
              </ol>

              {showNow && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 left-[3.25rem] z-10 flex items-center"
                  style={{ top: ((NOW_MINUTES - DAY_START * 60) / 60) * HOUR_PX, transform: 'translateY(-50%)' }}
                >
                  <span className="-ml-1.5 size-3 rounded-full bg-ink" />
                  <span className="h-0.5 flex-1 bg-ink" />
                </div>
              )}
            </div>
          </Card>
        </section>
      </main>

      <Dialog open={dialogOpen} onOpenChange={openDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a task</DialogTitle>
            <DialogDescription>It goes on the day you pick.</DialogDescription>
          </DialogHeader>
          <form noValidate onSubmit={onAddTask} className="grid gap-5">
            <Field>
              <FieldLabel>Title</FieldLabel>
              <FieldControl>
                <Input value={title} onChange={(event) => setTitle(event.target.value)} autoComplete="off" />
              </FieldControl>
              <FieldError>{errors.title}</FieldError>
            </Field>

            <Field>
              <FieldLabel>Project</FieldLabel>
              <Select
                value={project}
                onValueChange={(value) => {
                  if (isProjectId(value)) setProject(value);
                }}
              >
                <FieldControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FieldControl>
                <SelectContent aria-label="Projects">
                  {PROJECT_IDS.map((id) => (
                    <SelectItem key={id} value={id}>
                      <span aria-hidden="true" className={cn('size-2.5 rounded-full', PROJECTS[id].dot)} />
                      {PROJECTS[id].name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <div className="grid gap-2">
              <Label id={dateLabelId}>Date</Label>
              <DatePicker
                aria-labelledby={dateLabelId}
                value={date}
                onValueChange={(next) => {
                  if (next) setDate(next);
                }}
                today={TODAY}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel>Time</FieldLabel>
                <FieldControl>
                  <NativeSelect value={time} onChange={(event) => setTime(event.target.value)}>
                    {TIME_OPTIONS.map((minutes) => {
                      const value = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
                      return (
                        <NativeSelectOption key={value} value={value}>
                          {formatTime(minutes)}
                        </NativeSelectOption>
                      );
                    })}
                  </NativeSelect>
                </FieldControl>
              </Field>

              <Field>
                <FieldLabel>Estimate</FieldLabel>
                <InputGroup>
                  <FieldControl>
                    <InputGroupInput
                      type="number"
                      inputMode="numeric"
                      min={5}
                      max={480}
                      step={5}
                      value={estimate}
                      onChange={(event) => setEstimate(event.target.value)}
                    />
                  </FieldControl>
                  <InputGroupAddon align="inline-end">
                    <InputGroupText>min</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError>{errors.estimate}</FieldError>
              </Field>
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="quiet">Cancel</Button>
              </DialogClose>
              <Button type="submit">Add task</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
