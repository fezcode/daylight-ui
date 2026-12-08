import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Switch } from '@/components/ui/switch';
import SwitchDemo from '@/demos/switch';
import { expectAccessible } from '../../test/a11y';

describe('Switch', () => {
  it('toggles with a click and reports its state', async () => {
    const onChange = vi.fn();
    render(<Switch aria-label="Digest" onCheckedChange={onChange} />);
    const sw = screen.getByRole('switch', { name: 'Digest' });
    expect(sw).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
    expect(sw).toHaveAttribute('data-state', 'checked');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('toggles with Space from the keyboard', async () => {
    render(<Switch aria-label="Digest" />);
    await userEvent.tab();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('does nothing when disabled', async () => {
    render(<Switch aria-label="Digest" disabled />);
    await userEvent.click(screen.getByRole('switch'));
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SwitchDemo />);
    await expectAccessible(container);
  });
});
