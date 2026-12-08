import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import LandingBlock from '../blocks/landing';
import { expectAccessible } from '../../test/a11y';

describe('Landing block', () => {
  it('renders a whole page: header, main and footer', () => {
    render(<LandingBlock />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'Fezcode Studio, home' })).toHaveAttribute('href', '/');
    expect(within(banner).getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/sign-in');
    const nav = within(banner).getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Apps' })).toHaveAttribute('href', '#apps');
    expect(within(nav).getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/pricing');

    expect(screen.getByRole('main')).toBeInTheDocument();
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('Made by fezcode')).toBeInTheDocument();
    expect(within(footer).getByRole('navigation', { name: 'Footer' })).toBeInTheDocument();
  });

  it('has the hero headline and its two actions', () => {
    render(<LandingBlock />);
    expect(screen.getByRole('heading', { level: 1, name: 'Small apps, made with care.' })).toBeInTheDocument();
    const main = screen.getByRole('main');
    expect(within(main).getByRole('link', { name: /See the apps/ })).toHaveAttribute('href', '#apps');
    expect(within(main).getByRole('link', { name: 'Visit fezcode.com' })).toHaveAttribute(
      'href',
      'https://fezcode.com/',
    );
  });

  it('shows one tile per app, each a link to the app', () => {
    render(<LandingBlock />);
    const apps = screen.getByRole('region', { name: 'The apps' });
    const expected: [string, string][] = [
      ['Urban Tasks', 'https://tasks.fezcode.studio/'],
      ['Drops', 'https://drops.fezcode.studio/'],
      ['Daybranch', 'https://daybranch.fezcode.studio/'],
      ['Cogas', 'https://cogas.fezcode.studio/'],
    ];
    for (const [name, href] of expected) {
      expect(within(apps).getByRole('heading', { level: 3, name })).toBeInTheDocument();
      expect(within(apps).getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', href);
    }
    // The previews are illustrations only.
    expect(within(apps).getByText('Renew the domain').closest('[data-slot="window"]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('has three steps and the strip to fezcode.com', () => {
    render(<LandingBlock />);
    const how = screen.getByRole('region', { name: 'How it works' });
    expect(within(how).getAllByRole('listitem')).toHaveLength(3);
    expect(within(how).getByRole('heading', { name: 'Open an app' })).toBeInTheDocument();

    const strip = screen.getByRole('region', { name: 'Everything else' });
    // The marquee's second copy is hidden from assistive technology; the first is a real list.
    expect(within(within(strip).getByRole('list')).getByText('Terminal tools')).toBeInTheDocument();
    expect(within(strip).getByRole('link', { name: 'Go to fezcode.com' })).toHaveAttribute(
      'href',
      'https://fezcode.com/',
    );
  });

  it('opens the menu sheet on phones and closes it with Escape', async () => {
    render(<LandingBlock />);
    const trigger = screen.getByRole('button', { name: 'Open menu' });
    await userEvent.click(trigger);
    const sheet = await screen.findByRole('dialog', { name: 'Menu' });
    const nav = within(sheet).getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/pricing');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<LandingBlock />);
    await expectAccessible(container);
  });
});
