import { render, screen } from '@testing-library/react';

import { Tile, TileDescription, TilePill, TileTitle } from '@/components/ui/tile';
import TileDemo from '@/demos/tile';
import { expectAccessible } from '../../test/a11y';

describe('Tile', () => {
  it('renders its parts with slots and a heading title', () => {
    const { container } = render(
      <Tile tone="sage">
        <TilePill>drops.fezcode.studio</TilePill>
        <TileTitle>Drops</TileTitle>
        <TileDescription>Send a file to your other device.</TileDescription>
      </Tile>,
    );
    const tile = container.querySelector('[data-slot="tile"]')!;
    expect(tile.tagName).toBe('DIV');
    expect(tile).toHaveAttribute('data-tone', 'sage');
    expect(tile.className).toContain('rounded-tile');
    expect(screen.getByRole('heading', { level: 3, name: 'Drops' })).toHaveAttribute('data-slot', 'tile-title');
    expect(screen.getByText('drops.fezcode.studio')).toHaveAttribute('data-slot', 'tile-pill');
    expect(screen.getByText('Send a file to your other device.')).toHaveAttribute('data-slot', 'tile-description');
  });

  it('exposes the tone as CSS variables for its children', () => {
    const { container } = render(<Tile tone="brass">Daybranch</Tile>);
    const cls = container.querySelector('[data-slot="tile"]')!.className;
    expect(cls).toContain('[--tile-tint:var(--brass-tint)]');
    expect(cls).toContain('[--tile-tone:var(--brass-deep)]');
  });

  it('defaults to the neutral tone', () => {
    const { container } = render(<Tile>Plain</Tile>);
    expect(container.querySelector('[data-slot="tile"]')).toHaveAttribute('data-tone', 'neutral');
  });

  it('becomes a link with asChild', () => {
    render(
      <Tile asChild tone="terra">
        <a href="https://tasks.fezcode.studio/">
          <TileTitle>Urban Tasks</TileTitle>
        </a>
      </Tile>,
    );
    const link = screen.getByRole('link', { name: 'Urban Tasks' });
    expect(link).toHaveAttribute('data-slot', 'tile');
    expect(link).toHaveAttribute('href', 'https://tasks.fezcode.studio/');
    expect(link.className).toContain('duration-500');
  });

  it('demo shows one link per app', () => {
    render(<TileDemo />);
    for (const name of ['Urban Tasks', 'Drops', 'Daybranch', 'Cogas']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
    expect(screen.getAllByRole('link')).toHaveLength(4);
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<TileDemo />);
    await expectAccessible(container);
  });
});
