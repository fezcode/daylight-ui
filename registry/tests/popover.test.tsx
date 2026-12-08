import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import PopoverDemo from '@/demos/popover';
import { expectAccessible } from '../../test/a11y';

describe('Popover', () => {
  it('opens from its trigger as a named dialog', async () => {
    render(<PopoverDemo />);
    const trigger = screen.getByRole('button', { name: 'Share drop' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    const popover = await screen.findByRole('dialog', { name: 'Share this drop' });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(popover).toHaveAttribute('data-slot', 'popover-content');
    expect(screen.getByRole('textbox', { name: 'Link' })).toBeInTheDocument();
  });

  it('closes with Escape and returns focus to the trigger', async () => {
    render(<PopoverDemo />);
    const trigger = screen.getByRole('button', { name: 'Share drop' });
    await userEvent.click(trigger);
    const popover = await screen.findByRole('dialog');
    await waitFor(() => expect(popover).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('opens and closes from the keyboard', async () => {
    render(<PopoverDemo />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('dialog', { name: 'Share this drop' });
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Share drop' })).toHaveFocus();
  });

  it('uses the card surface and lets className override it', async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Due date</PopoverTrigger>
        <PopoverContent aria-label="Pick a due date" className="w-96">
          Tomorrow
        </PopoverContent>
      </Popover>,
    );
    const popover = await screen.findByRole('dialog', { name: 'Pick a due date' });
    expect(popover.className).toContain('w-96');
    expect(popover.className).not.toContain('w-72');
    expect(popover.className).toContain('rounded-card');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<PopoverDemo />);
    await expectAccessible(container);
  });

  it('open popover has no accessibility violations', async () => {
    render(<PopoverDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Share drop' }));
    const popover = await screen.findByRole('dialog');
    await expectAccessible(popover);
  });
});
