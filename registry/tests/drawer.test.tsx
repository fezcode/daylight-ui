import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import DrawerDemo from '@/demos/drawer';
import { expectAccessible } from '../../test/a11y';

/*
 * Inside the open drawer the tests use the keyboard only: vaul starts a drag on
 * pointerdown inside the panel, which needs real layout that jsdom lacks.
 */
async function openDrawer(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: 'Move to list' }));
  return screen.findByRole('dialog', { name: 'Move task' });
}

describe('Drawer', () => {
  // vaul runs its own close timing on top of Radix, which jsdom can't settle, so
  // here 'closed' means the drawer reached its closed state. Unmounting and focus
  // returning to the trigger are checked in a real browser by e2e/run.mjs.
  const expectClosed = () => {
    const content = document.querySelector('[data-slot="drawer-content"]');
    if (content) expect(content).toHaveAttribute('data-state', 'closed');
  };

  it('opens as a named, described dialog with focus inside', async () => {
    const user = userEvent.setup();
    render(<DrawerDemo />);
    const drawer = await openDrawer(user);
    expect(drawer).toHaveAccessibleDescription('Choose a list for “Water the plants”.');
    expect(drawer).toHaveAttribute('data-slot', 'drawer-content');
    expect(drawer).toHaveAttribute('data-vaul-drawer-direction', 'bottom');
    expect(drawer.className).toContain('rounded-t-tile');
    expect(drawer.querySelector('[data-slot="drawer-handle"]')).toHaveAttribute('aria-hidden', 'true');
    await waitFor(() => expect(drawer).toContainElement(document.activeElement as HTMLElement));
  });

  it('keeps focus inside while open', async () => {
    const user = userEvent.setup();
    render(<DrawerDemo />);
    const drawer = await openDrawer(user);
    await waitFor(() => expect(drawer).toContainElement(document.activeElement as HTMLElement));
    for (let i = 0; i < 8; i++) {
      await user.tab();
      expect(drawer).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it('closes with Escape', async () => {
    const user = userEvent.setup();
    render(<DrawerDemo />);
    const trigger = screen.getByRole('button', { name: 'Move to list' });
    await openDrawer(user);
    await user.keyboard('{Escape}');
    await waitFor(() => expectClosed());
    expect(trigger).toBeInTheDocument();
  });

  it('closes from the Cancel button', async () => {
    const user = userEvent.setup();
    render(<DrawerDemo />);
    await openDrawer(user);
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    act(() => cancel.focus());
    await user.keyboard('{Enter}');
    await waitFor(() => expectClosed());
    expect(screen.getByRole('status', { hidden: true })).toBeEmptyDOMElement();
  });

  it('moves the task to the list picked and closes', async () => {
    const user = userEvent.setup();
    render(<DrawerDemo />);
    await openDrawer(user);
    expect(screen.getByRole('button', { name: /Today/ })).toHaveAttribute('aria-pressed', 'true');
    const errands = screen.getByRole('button', { name: /Errands/ });
    expect(errands).toHaveAttribute('aria-pressed', 'false');
    act(() => errands.focus());
    await user.keyboard('{Enter}');
    await waitFor(() => expectClosed());
    expect(screen.getByRole('status', { hidden: true })).toHaveTextContent('Moved to Errands.');
    expect(document.body).toHaveTextContent('In Errands');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<DrawerDemo />);
    await expectAccessible(container);
  });

  it('open drawer has no accessibility violations', async () => {
    const user = userEvent.setup();
    render(<DrawerDemo />);
    const drawer = await openDrawer(user);
    await expectAccessible(drawer);
  });
});
