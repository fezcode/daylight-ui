import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import ToggleGroupDemo from '@/demos/toggle-group';
import { expectAccessible } from '../../test/a11y';

describe('ToggleGroup', () => {
  it('is a labelled group of radios when type="single"', async () => {
    render(<ToggleGroupDemo />);
    const group = screen.getByRole('radiogroup', { name: 'View' });
    const list = screen.getByRole('radio', { name: 'List' });
    const board = screen.getByRole('radio', { name: 'Board' });
    expect(group).toContainElement(list);
    expect(list).toHaveAttribute('aria-checked', 'true');
    expect(list).toHaveAttribute('data-state', 'on');

    await userEvent.click(board);
    expect(board).toHaveAttribute('aria-checked', 'true');
    expect(list).toHaveAttribute('aria-checked', 'false');

    // The demo keeps one view chosen.
    await userEvent.click(board);
    expect(board).toHaveAttribute('aria-checked', 'true');
  });

  it('moves with the arrow keys and presses with Space and Enter', async () => {
    render(<ToggleGroupDemo />);
    const list = screen.getByRole('radio', { name: 'List' });
    const board = screen.getByRole('radio', { name: 'Board' });
    const calendar = screen.getByRole('radio', { name: 'Calendar' });

    await userEvent.tab();
    expect(list).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(board).toHaveFocus());
    expect(board).toHaveAttribute('aria-checked', 'false');

    await userEvent.keyboard(' ');
    expect(board).toHaveAttribute('aria-checked', 'true');
    expect(list).toHaveAttribute('aria-checked', 'false');

    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(list).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(calendar).toHaveFocus());

    await userEvent.keyboard('{Enter}');
    expect(calendar).toHaveAttribute('aria-checked', 'true');
    expect(board).toHaveAttribute('aria-checked', 'false');
  });

  it('toggles items independently when type="multiple"', async () => {
    render(<ToggleGroupDemo />);
    expect(screen.getByRole('toolbar', { name: 'Show tasks' })).toBeInTheDocument();
    const mine = screen.getByRole('button', { name: 'Assigned to me' });
    const flagged = screen.getByRole('button', { name: 'Flagged' });
    expect(mine).toHaveAttribute('aria-pressed', 'true');
    expect(flagged).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(flagged);
    expect(flagged).toHaveAttribute('aria-pressed', 'true');
    expect(mine).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(mine);
    expect(mine).toHaveAttribute('aria-pressed', 'false');
  });

  it('applies variant and size, and lets an item override the size', () => {
    render(
      <ToggleGroup type="single" variant="outline" size="sm" aria-label="Density">
        <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
        <ToggleGroupItem value="cosy" size="md">
          Cosy
        </ToggleGroupItem>
      </ToggleGroup>,
    );
    const group = screen.getByRole('radiogroup', { name: 'Density' });
    expect(group).toHaveAttribute('data-variant', 'outline');
    expect(group.className).toContain('shadow-[inset_0_0_0_1.5px_var(--line)]');
    const compact = screen.getByRole('radio', { name: 'Compact' });
    const cosy = screen.getByRole('radio', { name: 'Cosy' });
    expect(compact).toHaveAttribute('data-size', 'sm');
    expect(compact.className).toContain('h-7');
    expect(cosy).toHaveAttribute('data-size', 'md');
    expect(cosy.className).toContain('h-9');
  });

  it('does nothing when an item is disabled', async () => {
    const onChange = vi.fn();
    render(
      <ToggleGroup type="single" aria-label="Sort" onValueChange={onChange}>
        <ToggleGroupItem value="date">Date</ToggleGroupItem>
        <ToggleGroupItem value="name" disabled>
          Name
        </ToggleGroupItem>
      </ToggleGroup>,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Name' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ToggleGroupDemo />);
    await expectAccessible(container);
  });
});
