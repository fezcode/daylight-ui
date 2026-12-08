import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '@/components/ui/item';
import ItemDemo from '@/demos/item';
import { expectAccessible } from '../../test/a11y';

describe('Item', () => {
  it('renders its parts with slots and variants', () => {
    const { container } = render(
      <ItemGroup>
        <Item variant="outline" size="sm">
          <ItemMedia variant="icon">
            <svg aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Storage</ItemTitle>
            <ItemDescription>1.2 GB of 2 GB used</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button type="button">Manage</button>
          </ItemActions>
        </Item>
      </ItemGroup>,
    );
    const item = container.querySelector('[data-slot="item"]');
    expect(item).toHaveAttribute('data-variant', 'outline');
    expect(item).toHaveAttribute('data-size', 'sm');
    expect(item?.parentElement).toHaveAttribute('data-slot', 'item-group');
    expect(container.querySelector('[data-slot="item-media"]')).toHaveAttribute('data-variant', 'icon');
    expect(screen.getByText('Storage')).toHaveAttribute('data-slot', 'item-title');
    expect(screen.getByText('1.2 GB of 2 GB used')).toHaveAttribute('data-slot', 'item-description');
    expect(screen.getByRole('button', { name: 'Manage' }).parentElement).toHaveAttribute('data-slot', 'item-actions');
  });

  it('renders as a link with asChild', () => {
    render(
      <Item asChild variant="muted">
        <a href="#devices">
          <ItemContent>
            <ItemTitle>Connected devices</ItemTitle>
          </ItemContent>
        </a>
      </Item>,
    );
    const link = screen.getByRole('link', { name: 'Connected devices' });
    expect(link).toHaveAttribute('data-slot', 'item');
    expect(link).toHaveAttribute('data-variant', 'muted');
    expect(link).toHaveAttribute('href', '#devices');
    expect(link.className).toContain('[a&]:hover:bg-wash');
  });

  it('separates rows with a hairline, decorative unless asked', () => {
    const { container, rerender } = render(<ItemSeparator />);
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(container.querySelector('[data-slot="item-separator"]')).toBeInTheDocument();
    rerender(<ItemSeparator decorative={false} />);
    expect(screen.getByRole('separator')).toHaveAttribute('data-slot', 'item-separator');
  });

  it('demo is a settings list with a switch, storage meter and a link', async () => {
    render(<ItemDemo />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');

    expect(screen.getByRole('progressbar', { name: 'Storage' })).toHaveAttribute('aria-valuenow', '60');
    expect(screen.getByRole('link', { name: /Connected devices/ })).toHaveAttribute('href', '#connected-devices');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ItemDemo />);
    await expectAccessible(container);
  });
});
