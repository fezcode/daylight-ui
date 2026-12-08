import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import NotFoundBlock from '../blocks/not-found';
import { expectAccessible } from '../../test/a11y';

function suggestions() {
  return within(screen.getByRole('region', { name: 'Suggested pages' })).getAllByRole('link');
}

describe('Not found block', () => {
  it('renders a whole page: header, main and footer', () => {
    render(<NotFoundBlock />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'Fezcode Studio, home' })).toHaveAttribute('href', '/');
    expect(within(banner).getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: 'Report a broken link' })).toBeInTheDocument();
  });

  it('says the page was not found and offers ways back', () => {
    render(<NotFoundBlock />);
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText('Error 404')).toBeInTheDocument();
    const main = screen.getByRole('main');
    expect(within(main).getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
    expect(within(main).getByRole('button', { name: 'Go back' })).toBeInTheDocument();
  });

  it('goes back in history from the Go back button', async () => {
    const back = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    render(<NotFoundBlock />);
    await userEvent.click(screen.getByRole('button', { name: 'Go back' }));
    expect(back).toHaveBeenCalledTimes(1);
    back.mockRestore();
  });

  it('lists suggested destinations as links', () => {
    render(<NotFoundBlock />);
    const links = suggestions();
    expect(links).toHaveLength(5);
    expect(links.find((l) => l.getAttribute('href') === 'https://drops.fezcode.studio/')).toHaveAccessibleName(
      /Drops/,
    );
  });

  it('narrows the suggestions as you search', async () => {
    render(<NotFoundBlock />);
    const search = within(screen.getByRole('search', { name: 'Search fezcode.studio' })).getByRole('searchbox', {
      name: 'Search pages',
    });
    await userEvent.type(search, 'drop');
    expect(suggestions()).toHaveLength(1);
    expect(suggestions()[0]).toHaveAttribute('href', 'https://drops.fezcode.studio/');
    expect(screen.getByRole('status')).toHaveTextContent('1 page matches “drop”.');

    await userEvent.clear(search);
    await userEvent.type(search, 'games');
    expect(suggestions().map((l) => l.getAttribute('href'))).toEqual([
      'https://cogas.fezcode.studio/',
      'https://fezcode.com/',
    ]);
    expect(screen.getByRole('status')).toHaveTextContent('2 pages match “games”.');

    await userEvent.clear(search);
    await userEvent.type(search, 'zebra{Enter}');
    expect(within(screen.getByRole('region', { name: 'Suggested pages' })).queryAllByRole('link')).toHaveLength(0);
    expect(screen.getByRole('status')).toHaveTextContent(/Nothing matches “zebra”/);

    await userEvent.clear(search);
    expect(suggestions()).toHaveLength(5);
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<NotFoundBlock />);
    await expectAccessible(container);
  });
});
