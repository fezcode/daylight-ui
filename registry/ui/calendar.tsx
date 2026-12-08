import * as React from 'react';
import { DayButton, DayPicker, type ChevronProps, type DayButtonProps } from 'react-day-picker';
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, CaretUpIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * A month grid on react-day-picker, restyled from scratch (no library CSS).
 * Round 40px days; today carries a fine accent ring; chosen days are solid
 * accent; a range fills its middle with the accent tint between two solid ends.
 * Arrow keys move between days, Page Up and Page Down change month, Enter and
 * Space choose. Works with mode="single" | "multiple" | "range", several months
 * and captionLayout="dropdown".
 */
const NAV_BUTTON = [
  'pointer-events-auto inline-flex size-10 cursor-pointer items-center justify-center rounded-full',
  'bg-wash text-ink select-none transition-colors duration-200 ease-day hover:bg-wash-strong',
  'aria-disabled:pointer-events-none aria-disabled:opacity-40',
].join(' ');

function CalendarChevron({ className, orientation = 'left' }: ChevronProps) {
  const Icon =
    orientation === 'left'
      ? CaretLeftIcon
      : orientation === 'right'
        ? CaretRightIcon
        : orientation === 'up'
          ? CaretUpIcon
          : CaretDownIcon;
  return <Icon aria-hidden weight="bold" data-slot="calendar-chevron" className={cn('size-4', className)} />;
}

function CalendarDayButton({ className, day, modifiers, ...props }: DayButtonProps) {
  const rangeEnd = modifiers.range_start || modifiers.range_end;
  const rangeMiddle = modifiers.range_middle && !rangeEnd;
  const solid = rangeEnd || (modifiers.selected && !rangeMiddle);

  return (
    <DayButton
      day={day}
      modifiers={modifiers}
      data-slot="calendar-day-button"
      data-today={modifiers.today || undefined}
      data-outside={modifiers.outside || undefined}
      data-selected-single={(solid && !rangeEnd) || undefined}
      data-range-start={modifiers.range_start || undefined}
      data-range-end={modifiers.range_end || undefined}
      data-range-middle={rangeMiddle || undefined}
      className={cn(
        'relative flex size-10 cursor-pointer items-center justify-center rounded-full text-[15px] tabular-nums select-none',
        'transition-[background-color,color,box-shadow] duration-200 ease-day focus-visible:z-10',
        'disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40',
        solid
          ? 'bg-accent font-semibold text-on-ink'
          : rangeMiddle
            ? 'text-accent-ink hover:bg-wash'
            : 'text-ink hover:bg-wash-strong',
        !solid && modifiers.today && 'font-semibold text-accent-ink shadow-[inset_0_0_0_1.5px_var(--accent)]',
        !solid && !rangeMiddle && !modifiers.today && modifiers.outside && 'text-soft font-normal',
        className,
      )}
      {...props}
    />
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  labels,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const dropdowns = captionLayout !== 'label';
  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      className={cn('w-fit text-ink', className)}
      classNames={{
        months: 'relative flex flex-col gap-6 sm:flex-row',
        month: 'flex flex-col gap-3',
        nav: 'pointer-events-none absolute inset-x-0 top-0 flex h-10 items-center justify-between',
        button_previous: NAV_BUTTON,
        button_next: NAV_BUTTON,
        chevron: 'size-4',
        month_caption: 'flex h-10 items-center justify-center px-12',
        caption_label: dropdowns
          ? 'flex h-9 items-center gap-1 rounded-small pr-2 pl-3 text-[15px] font-semibold text-ink [&>svg]:size-4 [&>svg]:text-soft'
          : 'font-display text-lg leading-none font-bold tracking-display text-ink',
        dropdowns: 'flex h-10 items-center justify-center gap-1.5',
        dropdown_root: [
          'relative rounded-small bg-wash transition-colors duration-200 ease-day hover:bg-wash-strong',
          'has-[select:focus-visible]:outline-3 has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-ink',
        ].join(' '),
        dropdown: 'absolute inset-0 w-full cursor-pointer opacity-0',
        months_dropdown: '',
        years_dropdown: '',
        month_grid: 'border-collapse',
        weekdays: 'flex',
        weekday: 'flex size-10 items-center justify-center text-[13px] font-medium text-soft select-none',
        weeks: '',
        week: 'mt-1 flex',
        week_number_header: 'flex size-10 items-center justify-center text-[13px] font-medium text-soft',
        week_number: 'flex size-10 items-center justify-center text-[13px] text-soft',
        day: 'relative size-10 p-0 text-center',
        day_button: '',
        range_start: 'rounded-l-full bg-accent-tint',
        range_middle: 'bg-accent-tint first:rounded-l-full last:rounded-r-full',
        range_end: 'rounded-r-full bg-accent-tint',
        selected: '',
        today: '',
        outside: '',
        disabled: '',
        focused: '',
        hidden: 'invisible',
        footer: 'mt-3 text-sm text-soft',
        ...classNames,
      }}
      labels={{
        labelPrevious: () => 'Previous month',
        labelNext: () => 'Next month',
        labelNav: () => 'Month navigation',
        labelMonthDropdown: () => 'Month',
        labelYearDropdown: () => 'Year',
        // Lead with the number on the button ("29 November 2026, Sunday") so the
        // name contains the visible label (WCAG 2.5.3): "click 29" works by voice.
        labelDayButton: (date, modifiers) =>
          [
            new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date),
            new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(date),
            modifiers.today ? 'today' : '',
            modifiers.selected ? 'selected' : '',
          ]
            .filter(Boolean)
            .join(', '),
        ...labels,
      }}
      components={{ Chevron: CalendarChevron, DayButton: CalendarDayButton, ...components }}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
