import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import DialogDemo from '@/demos/dialog';
import { expectAccessible } from '../../test/a11y';

describe('Dialog', () => {
  it('opens from its trigger with a title and description', async () => {
    render(<DialogDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete drop' }));
    const dialog = await screen.findByRole('dialog', { name: 'Delete this drop?' });
    expect(dialog).toHaveAccessibleDescription(/removed from every device/);
  });

  it('closes with Escape and returns focus to the trigger', async () => {
    render(<DialogDemo />);
    const trigger = screen.getByRole('button', { name: 'Delete drop' });
    await userEvent.click(trigger);
    await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('keeps focus inside while open', async () => {
    render(<DialogDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete drop' }));
    const dialog = await screen.findByRole('dialog');
    for (let i = 0; i < 5; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it('closes from the round close button', async () => {
    render(<DialogDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete drop' }));
    await screen.findByRole('dialog');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('open dialog has no accessibility violations', async () => {
    render(<DialogDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete drop' }));
    const dialog = await screen.findByRole('dialog');
    await expectAccessible(dialog);
  });
});
