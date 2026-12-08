import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Calendar } from '@/components/ui/calendar';
import CalendarDemo from '@/demos/calendar';
import { expectAccessible } from '../../test/a11y';

const DECEMBER = new Date(2026, 11, 1);
const TODAY = new Date(2026, 11, 8);

const day = (name: RegExp) => screen.getByRole('button', { name });

describe('Calendar', () => {
  it('shows the month as a named grid with sentence-case navigation', () => {
    render(<CalendarDemo />);
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Month navigation' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next month' })).toBeInTheDocument();

    const selected = day(/^12 December 2026, \w+(, today)?, selected/);
    expect(selected).toHaveAttribute('data-slot', 'calendar-day-button');
    expect(selected).toHaveAttribute('data-selected-single', 'true');
    expect(selected.className.split(' ')).toContain('bg-accent');
    expect(selected.closest('td')).toHaveAttribute('aria-selected', 'true');
  });

  it('chooses a day on click', async () => {
    render(<CalendarDemo />);
    await userEvent.click(day(/^18 December 2026/));
    expect(day(/^18 December 2026, \w+(, today)?, selected/)).toBeInTheDocument();
    expect(day(/^12 December 2026/)).not.toHaveAttribute('data-selected-single');
    expect(screen.getByText('Friday 18 December')).toBeInTheDocument();
  });

  it('moves focus with the arrow keys and chooses with Enter', async () => {
    render(<CalendarDemo />);
    await userEvent.tab(); // previous month
    await userEvent.tab(); // next month
    await userEvent.tab(); // the chosen day
    expect(day(/^12 December 2026/)).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(day(/^13 December 2026/)).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(day(/^20 December 2026/)).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(day(/^19 December 2026/)).toHaveFocus());

    await userEvent.keyboard('{Enter}');
    expect(day(/^19 December 2026, \w+(, today)?, selected/)).toBeInTheDocument();
    expect(screen.getByText('Saturday 19 December')).toBeInTheDocument();
  });

  it('rings today in the accent', () => {
    render(<Calendar mode="single" defaultMonth={DECEMBER} today={TODAY} />);
    const today = day(/^8 December 2026, Tuesday, today/);
    expect(today).toHaveAttribute('data-today', 'true');
    expect(today.className).toContain('shadow-[inset_0_0_0_1.5px_var(--accent)]');
  });

  it('draws a range with solid ends and a tinted middle', () => {
    render(
      <Calendar
        mode="range"
        defaultMonth={DECEMBER}
        today={TODAY}
        selected={{ from: new Date(2026, 11, 14), to: new Date(2026, 11, 18) }}
      />,
    );
    expect(screen.getByRole('grid', { name: 'December 2026' })).toHaveAttribute('aria-multiselectable', 'true');

    const start = day(/^14 December 2026/);
    const middle = day(/^16 December 2026/);
    const end = day(/^18 December 2026/);
    expect(start).toHaveAttribute('data-range-start', 'true');
    expect(start.className.split(' ')).toContain('bg-accent');
    expect(middle).toHaveAttribute('data-range-middle', 'true');
    expect(middle.className.split(' ')).not.toContain('bg-accent');
    expect(middle.closest('td')?.className).toContain('bg-accent-tint');
    expect(end).toHaveAttribute('data-range-end', 'true');
    expect(day(/^19 December 2026/)).not.toHaveAttribute('data-range-middle');
  });

  it('reports picks in multiple mode and stays controlled', async () => {
    const onSelect = vi.fn();
    render(<Calendar mode="multiple" defaultMonth={DECEMBER} selected={[new Date(2026, 11, 3)]} onSelect={onSelect} />);
    await userEvent.click(day(/^4 December 2026/));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0]).toHaveLength(2);
    // The parent did not update `selected`, so nothing new is shown as chosen.
    expect(day(/^4 December 2026/)).not.toHaveAttribute('data-selected-single');
    expect(day(/^3 December 2026, \w+(, today)?, selected/)).toBeInTheDocument();
  });

  it('pages between months with the round nav buttons', async () => {
    render(<Calendar mode="single" defaultMonth={DECEMBER} />);
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByRole('grid', { name: 'January 2027' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }));
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }));
    expect(screen.getByRole('grid', { name: 'November 2026' })).toBeInTheDocument();
  });

  it('jumps with the month and year dropdowns', async () => {
    render(
      <Calendar
        mode="single"
        captionLayout="dropdown"
        defaultMonth={DECEMBER}
        startMonth={new Date(2020, 0, 1)}
        endMonth={new Date(2030, 11, 1)}
      />,
    );
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Year' }), '2028');
    expect(screen.getByRole('grid', { name: 'December 2028' })).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Month' }), '2');
    expect(screen.getByRole('grid', { name: 'March 2028' })).toBeInTheDocument();
  });

  it('shows several months side by side with one set of nav buttons', () => {
    render(<Calendar mode="range" numberOfMonths={2} defaultMonth={DECEMBER} />);
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
    expect(screen.getByRole('grid', { name: 'January 2027' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Next month' })).toHaveLength(1);
  });

  it('lets classNames override a part', () => {
    render(<Calendar mode="single" defaultMonth={DECEMBER} classNames={{ month_caption: 'my-caption' }} />);
    expect(screen.getByRole('grid', { name: 'December 2026' }).parentElement?.querySelector('.my-caption')).not.toBeNull();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<CalendarDemo />);
    await expectAccessible(container);
  });
});
