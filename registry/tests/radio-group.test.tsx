import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import RadioGroupDemo from '@/demos/radio-group';
import { expectAccessible } from '../../test/a11y';

function Reminder({ disableHour = false, ...props }: React.ComponentProps<typeof RadioGroup> & { disableHour?: boolean }) {
  return (
    <RadioGroup aria-label="Remind me" {...props}>
      <RadioGroupItem value="due" aria-label="At the due time" />
      <RadioGroupItem value="hour" aria-label="An hour before" disabled={disableHour} />
      <RadioGroupItem value="day" aria-label="The day before" />
    </RadioGroup>
  );
}

describe('RadioGroup', () => {
  it('picks an option with a click', async () => {
    const onChange = vi.fn();
    render(<Reminder onValueChange={onChange} />);
    expect(screen.getByRole('radiogroup', { name: 'Remind me' })).toBeInTheDocument();
    const day = screen.getByRole('radio', { name: 'The day before' });
    await userEvent.click(day);
    expect(day).toHaveAttribute('aria-checked', 'true');
    expect(day).toHaveAttribute('data-state', 'checked');
    expect(onChange).toHaveBeenCalledWith('day');
  });

  it('tabs to the picked option and moves the choice with arrow keys', async () => {
    const user = userEvent.setup();
    render(<Reminder defaultValue="due" />);
    await user.tab();
    expect(screen.getByRole('radio', { name: 'At the due time' })).toHaveFocus();

    const hour = screen.getByRole('radio', { name: 'An hour before' });
    await user.keyboard('{ArrowDown>}');
    await waitFor(() => expect(hour).toHaveFocus());
    await user.keyboard('{/ArrowDown}');
    expect(hour).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'At the due time' })).toHaveAttribute('aria-checked', 'false');
  });

  it('skips a disabled option', async () => {
    const user = userEvent.setup();
    render(<Reminder defaultValue="due" disableHour />);
    await user.tab();
    const day = screen.getByRole('radio', { name: 'The day before' });
    await user.keyboard('{ArrowDown>}');
    await waitFor(() => expect(day).toHaveFocus());
    await user.keyboard('{/ArrowDown}');
    expect(day).toHaveAttribute('aria-checked', 'true');
    await user.click(screen.getByRole('radio', { name: 'An hour before' }));
    expect(day).toHaveAttribute('aria-checked', 'true');
  });

  it('demo starts on an hour before', () => {
    render(<RadioGroupDemo />);
    expect(screen.getByRole('radiogroup', { name: 'Remind me' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'An hour before' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'Every morning, on paid plans' })).toBeDisabled();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<RadioGroupDemo />);
    await expectAccessible(container);
  });
});
