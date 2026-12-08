import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import NavigationMenuDemo from '@/demos/navigation-menu';
import { expectAccessible } from '../../test/a11y';

/** Render the demo, tab to the Apps trigger and open it with Enter. */
async function openApps() {
  const utils = render(<NavigationMenuDemo />);
  const trigger = screen.getByRole('button', { name: 'Apps' });
  await userEvent.tab();
  await userEvent.tab();
  expect(trigger).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
  const viewport = await waitFor(() => {
    const el = utils.container.querySelector<HTMLElement>('[data-slot="navigation-menu-viewport"]');
    expect(el).not.toBeNull();
    return el as HTMLElement;
  });
  return { trigger, viewport };
}

describe('NavigationMenu', () => {
  it('is a named navigation landmark of links and triggers', () => {
    render(<NavigationMenuDemo />);
    const nav = screen.getByRole('navigation', { name: 'Studio' });
    expect(nav).toHaveAttribute('data-slot', 'navigation-menu');
    expect(screen.getByRole('button', { name: 'Apps' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('link', { name: 'fezcodex' })).toHaveAttribute('href', 'https://fezcode.com');
    expect(screen.queryByRole('link', { name: /^Drops/ })).not.toBeInTheDocument();
  });

  it('marks the current page with aria-current', () => {
    render(<NavigationMenuDemo />);
    expect(screen.getByRole('link', { name: 'Guides' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'fezcodex' })).not.toHaveAttribute('aria-current');
  });

  it('expands a trigger from the keyboard and shows its links', async () => {
    const { trigger, viewport } = await openApps();
    expect(trigger).toHaveAttribute('data-state', 'open');
    for (const name of ['Urban Tasks', 'Drops', 'Daybranch', 'Cogas']) {
      const link = screen.getByRole('link', { name: new RegExp(`^${name}`) });
      expect(viewport).toContainElement(link);
    }
    expect(screen.getByRole('link', { name: /^Daybranch/ })).toHaveAttribute('href', 'https://daybranch.fezcode.studio');
  });

  it('moves into the panel with ArrowDown', async () => {
    await openApps();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(screen.getByRole('link', { name: /^Urban Tasks/ })).toHaveFocus());
  });

  it('closes with Escape and keeps focus on the trigger', async () => {
    const { trigger } = await openApps();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
    expect(trigger).toHaveFocus();
    await waitFor(() => expect(screen.queryByRole('link', { name: /^Drops/ })).not.toBeInTheDocument());
  });

  it('toggles a panel with clicks', async () => {
    render(<NavigationMenuDemo />);
    const trigger = screen.getByRole('button', { name: 'Apps' });
    await userEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
    expect(await screen.findByRole('link', { name: /^Cogas/ })).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<NavigationMenuDemo />);
    await expectAccessible(container);
  });

  it('open panel has no accessibility violations', async () => {
    const { viewport } = await openApps();
    await expectAccessible(viewport);
  });
});
