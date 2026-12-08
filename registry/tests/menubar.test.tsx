import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import MenubarDemo from '@/demos/menubar';
import { expectAccessible } from '../../test/a11y';

/** Render the demo, focus File and open it with Enter. */
async function openFileMenu() {
  render(<MenubarDemo />);
  const file = screen.getByRole('menuitem', { name: 'File' });
  await userEvent.tab();
  expect(file).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  const menu = await screen.findByRole('menu', { name: 'File' });
  return { file, menu };
}

describe('Menubar', () => {
  it('is a named menu bar of triggers', () => {
    render(<MenubarDemo />);
    const bar = screen.getByRole('menubar', { name: 'Daybranch' });
    expect(bar).toHaveAttribute('data-slot', 'menubar');
    for (const name of ['File', 'Edit', 'View']) {
      expect(screen.getByRole('menuitem', { name })).toHaveAttribute('aria-expanded', 'false');
    }
  });

  it('opens a menu with Enter and focuses its first item', async () => {
    const { file, menu } = await openFileMenu();
    expect(file).toHaveAttribute('aria-expanded', 'true');
    expect(file).toHaveAttribute('data-state', 'open');
    expect(menu).toHaveAttribute('data-slot', 'menubar-content');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^New branch/ })).toHaveFocus());
  });

  it('walks across the menus with the arrow keys', async () => {
    const { file } = await openFileMenu();
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^New branch/ })).toHaveFocus());

    await userEvent.keyboard('{ArrowRight}');
    const editMenu = await screen.findByRole('menu', { name: 'Edit' });
    expect(screen.queryByRole('menu', { name: 'File' })).not.toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveAttribute('aria-expanded', 'true');
    expect(file).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(editMenu).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^Undo/ })).toHaveFocus());

    await userEvent.keyboard('{ArrowRight}');
    await screen.findByRole('menu', { name: 'View' });

    // The bar loops: right from the last menu goes back to the first.
    await userEvent.keyboard('{ArrowRight}');
    await screen.findByRole('menu', { name: 'File' });

    await userEvent.keyboard('{ArrowLeft}');
    await screen.findByRole('menu', { name: 'View' });
  });

  it('closes with Escape and returns focus to the trigger', async () => {
    const { file } = await openFileMenu();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(file).toHaveFocus();
    expect(file).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens with a click and toggles a checkbox item', async () => {
    render(<MenubarDemo />);
    await userEvent.click(screen.getByRole('menuitem', { name: 'View' }));
    await screen.findByRole('menu', { name: 'View' });
    const timeline = screen.getByRole('menuitemcheckbox', { name: 'Show the timeline' });
    expect(timeline).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('menuitemradio', { name: 'Day' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(timeline);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());

    await userEvent.click(screen.getByRole('menuitem', { name: 'View' }));
    await screen.findByRole('menu', { name: 'View' });
    expect(screen.getByRole('menuitemcheckbox', { name: 'Show the timeline' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<MenubarDemo />);
    await expectAccessible(container);
  });

  it('open menu has no accessibility violations', async () => {
    const { menu } = await openFileMenu();
    await expectAccessible(menu);
  });
});
