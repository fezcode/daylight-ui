import { render, screen, within } from '@testing-library/react';

import { Marquee, Strip } from '@/components/ui/marquee';
import MarqueeDemo from '@/demos/marquee';
import { expectAccessible } from '../../test/a11y';

const items = ['Desktop apps', 'Terminal tools', 'Games', 'Libraries'];

describe('Marquee', () => {
  it('exposes the items once as a list and hides the loop copy', () => {
    const { container } = render(<Marquee items={items} />);
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(items.length);
    // Only one copy is in the accessibility tree.
    expect(screen.getAllByRole('list')).toHaveLength(1);
    expect(screen.getAllByText('Games')).toHaveLength(2);

    const copy = container.querySelector('[data-slot="marquee-copy"]')!;
    expect(copy).toHaveAttribute('aria-hidden', 'true');
    expect(copy).toHaveAttribute('inert');
    expect(copy.querySelectorAll('li')).toHaveLength(items.length);
    expect(container.querySelector('[data-slot="marquee-list"]')).not.toHaveAttribute('aria-hidden');
  });

  it('hides the shape bullets and cycles their look', () => {
    const { container } = render(<Marquee items={items} />);
    const bullets = Array.from(
      container.querySelectorAll('[data-slot="marquee-list"] [data-slot="marquee-bullet"]'),
    );
    expect(bullets).toHaveLength(items.length);
    bullets.forEach((b) => expect(b).toHaveAttribute('aria-hidden', 'true'));
    expect(bullets[0]).toHaveClass('bg-brass', 'rounded-full');
    expect(bullets[1]).toHaveClass('bg-terra');
    expect(bullets[3]).toHaveClass('bg-brass');
  });

  it('sets its loop length as a custom property, with no inline style element', () => {
    const { container } = render(<Marquee items={items} duration={20} />);
    const host = container.querySelector<HTMLElement>('[data-slot="marquee"]')!;
    expect(host.style.getPropertyValue('--marquee-duration')).toBe('20s');
    expect(container.querySelector('style')).toBeNull();
  });

  it('strip holds the marquee and an action', () => {
    render(
      <Strip>
        <Marquee items={items} />
        <a href="https://fezcode.com/">Go to fezcodex</a>
      </Strip>,
    );
    const link = screen.getByRole('link', { name: 'Go to fezcodex' });
    expect(link.parentElement).toHaveAttribute('data-slot', 'strip');
    expect(link.parentElement).toHaveClass('bg-ink', 'text-on-ink', 'rounded-tile');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<MarqueeDemo />);
    await expectAccessible(container);
  });
});
