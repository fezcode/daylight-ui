import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import DropdownMenuDemo from '@/demos/dropdown-menu';
import { expectAccessible } from '../../test/a11y';

/** Render the demo, focus the trigger and open the menu with Enter. */
async function openDemoMenu() {
  render(<DropdownMenuDemo />);
  // Grab the trigger first: a modal menu hides the rest of the page from assistive tech.
  const trigger = screen.getByRole('button', { name: 'Task actions' });
  await userEvent.tab();
  expect(trigger).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  const menu = await screen.findByRole('menu', { name: 'Task actions' });
  return { trigger, menu };
}

describe('DropdownMenu', () => {
  it('opens from the keyboard and focuses the first item', async () => {
    const { trigger, menu } = await openDemoMenu();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(menu).toHaveAttribute('data-slot', 'dropdown-menu-content');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^Edit/ })).toHaveFocus());
  });

  it('moves through items with the arrow keys', async () => {
    await openDemoMenu();
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^Edit/ })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: /^Duplicate/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Move to' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitemcheckbox', { name: 'Remind me' })).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitem', { name: 'Move to' })).toHaveFocus();
  });

  it('closes with Escape and returns focus to the trigger', async () => {
    const { trigger } = await openDemoMenu();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('runs an item with Enter, then closes and returns focus', async () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Drop options</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={onSelect}>Archive drop</DropdownMenuItem>
          <DropdownMenuItem variant="danger">Delete drop</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    const trigger = screen.getByRole('button', { name: 'Drop options' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    const archive = await screen.findByRole('menuitem', { name: 'Archive drop' });
    expect(screen.getByRole('menuitem', { name: 'Delete drop' })).toHaveAttribute('data-variant', 'danger');
    await waitFor(() => expect(archive).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('toggles a checkbox item and picks a radio item', async () => {
    await openDemoMenu();
    const remind = screen.getByRole('menuitemcheckbox', { name: 'Remind me' });
    expect(remind).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('menuitemradio', { name: 'Normal' })).toHaveAttribute('aria-checked', 'true');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^Edit/ })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{Enter}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());

    // Reopen: the checkbox remembers, then choose a different priority.
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('menu', { name: 'Task actions' });
    expect(screen.getByRole('menuitemcheckbox', { name: 'Remind me' })).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'High' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());

    await userEvent.keyboard('{Enter}');
    await screen.findByRole('menu', { name: 'Task actions' });
    expect(screen.getByRole('menuitemradio', { name: 'High' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('menuitemradio', { name: 'Normal' })).toHaveAttribute('aria-checked', 'false');
  });

  it('opens a submenu with ArrowRight and closes it with ArrowLeft', async () => {
    await openDemoMenu();
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^Edit/ })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    const moveTo = screen.getByRole('menuitem', { name: 'Move to' });
    expect(moveTo).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await screen.findByRole('menu', { name: 'Move to' });
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Today' })).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(screen.queryByRole('menu', { name: 'Move to' })).not.toBeInTheDocument());
    expect(moveTo).toHaveFocus();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<DropdownMenuDemo />);
    await expectAccessible(container);
  });

  it('open menu has no accessibility violations', async () => {
    const { menu } = await openDemoMenu();
    await expectAccessible(menu);
  });
});
