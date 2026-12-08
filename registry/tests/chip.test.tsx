import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Chip, ChipGroup } from '@/components/ui/chip';
import ChipDemo from '@/demos/chip';
import { expectAccessible } from '../../test/a11y';

describe('Chip', () => {
  it('is a real button that defaults to type="button"', async () => {
    const onClick = vi.fn();
    render(<Chip onClick={onClick}>Today</Chip>);
    const chip = screen.getByRole('button', { name: 'Today' });
    expect(chip).toHaveAttribute('type', 'button');
    expect(chip).toHaveAttribute('data-slot', 'chip');
    await userEvent.click(chip);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders a link with asChild and keeps aria-current', () => {
    render(
      <Chip asChild>
        <a href="/apps" aria-current="page">
          Apps
        </a>
      </Chip>,
    );
    const link = screen.getByRole('link', { name: 'Apps' });
    expect(link).toHaveAttribute('aria-current', 'page');
    expect(link).toHaveAttribute('data-slot', 'chip');
    expect(link).not.toHaveAttribute('type');
  });

  it('marks the current page in the demo navigation', () => {
    render(<ChipDemo />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav).toHaveAttribute('data-slot', 'chip-group');
    expect(screen.getByRole('link', { name: 'Apps' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
  });

  it('toggles aria-pressed from the mouse and keyboard', async () => {
    render(<ChipDemo />);
    expect(screen.getByRole('group', { name: 'Show tasks' })).toBeInTheDocument();
    const week = screen.getByRole('button', { name: 'This week' });
    expect(week).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(week);
    expect(week).toHaveAttribute('aria-pressed', 'true');
    week.focus();
    await userEvent.keyboard('{Enter}');
    expect(week).toHaveAttribute('aria-pressed', 'false');
  });

  it('renders a group with role="group" by default', () => {
    render(
      <ChipGroup aria-label="Filters">
        <Chip>One</Chip>
      </ChipGroup>,
    );
    expect(screen.getByRole('group', { name: 'Filters' })).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ChipDemo />);
    await expectAccessible(container);
  });
});
