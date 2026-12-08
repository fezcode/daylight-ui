import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import CheckboxDemo from '@/demos/checkbox';
import { expectAccessible } from '../../test/a11y';

describe('Checkbox', () => {
  it('toggles with a click and reports its state', async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label="Buy compost" onCheckedChange={onChange} />);
    const box = screen.getByRole('checkbox', { name: 'Buy compost' });
    expect(box).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(box);
    expect(box).toHaveAttribute('aria-checked', 'true');
    expect(box).toHaveAttribute('data-state', 'checked');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('toggles with Space from the keyboard', async () => {
    render(<Checkbox aria-label="Buy compost" />);
    await userEvent.tab();
    expect(screen.getByRole('checkbox')).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
  });

  it('is named by and toggled from its label', async () => {
    render(
      <>
        <Checkbox id="fig" />
        <Label htmlFor="fig">Repot the fig</Label>
      </>,
    );
    await userEvent.click(screen.getByText('Repot the fig'));
    expect(screen.getByRole('checkbox', { name: 'Repot the fig' })).toHaveAttribute('aria-checked', 'true');
  });

  it('reports indeterminate as mixed and checks on click', async () => {
    render(<Checkbox aria-label="All tasks" defaultChecked="indeterminate" />);
    const box = screen.getByRole('checkbox', { name: 'All tasks' });
    expect(box).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(box);
    expect(box).toHaveAttribute('aria-checked', 'true');
  });

  it('does nothing when disabled', async () => {
    render(<Checkbox aria-label="Pay rent" disabled />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'false');
  });

  it('demo checks every task from the parent box', async () => {
    render(<CheckboxDemo />);
    const parent = screen.getByRole('checkbox', { name: "Today's tasks" });
    expect(parent).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(parent);
    expect(parent).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('checkbox', { name: 'Repot the fig' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('3 of 3 done')).toBeInTheDocument();
    await userEvent.click(parent);
    expect(screen.getByRole('checkbox', { name: 'Buy compost' })).toHaveAttribute('aria-checked', 'false');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<CheckboxDemo />);
    await expectAccessible(container);
  });
});
