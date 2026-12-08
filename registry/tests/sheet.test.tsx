import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import SheetDemo from '@/demos/sheet';
import { expectAccessible } from '../../test/a11y';

describe('Sheet', () => {
  it('opens from its trigger as a named, described dialog on the right', async () => {
    render(<SheetDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Edit details' }));
    const sheet = await screen.findByRole('dialog', { name: 'Task details' });
    expect(sheet).toHaveAccessibleDescription(/saved to every device/);
    expect(sheet).toHaveAttribute('data-side', 'right');
    expect(sheet.className).toContain('rounded-l-tile');
    expect(screen.getByRole('textbox', { name: 'Title' })).toHaveValue('Water the plants');
  });

  it('closes with Escape and returns focus to the trigger', async () => {
    render(<SheetDemo />);
    const trigger = screen.getByRole('button', { name: 'Edit details' });
    await userEvent.click(trigger);
    await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('keeps focus inside while open', async () => {
    render(<SheetDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Edit details' }));
    const sheet = await screen.findByRole('dialog');
    for (let i = 0; i < 7; i++) {
      await userEvent.tab();
      expect(sheet).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it('closes from the round close button and from the footer', async () => {
    render(<SheetDemo />);
    const trigger = screen.getByRole('button', { name: 'Edit details' });
    await userEvent.click(trigger);
    await screen.findByRole('dialog');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await userEvent.click(trigger);
    await screen.findByRole('dialog');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('slides from the side it is given and can hide the close button', async () => {
    render(
      <Sheet defaultOpen>
        <SheetTrigger>Filters</SheetTrigger>
        <SheetContent side="left" showClose={false}>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Show only the drops you need.</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
    const sheet = await screen.findByRole('dialog', { name: 'Filters' });
    expect(sheet).toHaveAttribute('data-side', 'left');
    expect(sheet.className).toContain('rounded-r-tile');
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SheetDemo />);
    await expectAccessible(container);
  });

  it('open sheet has no accessibility violations', async () => {
    render(<SheetDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'Edit details' }));
    const sheet = await screen.findByRole('dialog');
    await expectAccessible(sheet);
  });
});
