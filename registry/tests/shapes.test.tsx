import { render } from '@testing-library/react';

import { Shapes, type ShapesKind } from '@/components/ui/shapes';
import ShapesDemo from '@/demos/shapes';
import { expectAccessible } from '../../test/a11y';

const kinds: ShapesKind[] = ['orbit', 'drops', 'branch', 'blobs'];

describe('Shapes', () => {
  it.each(kinds)('draws a decorative %s layer hidden from assistive technology', (kind) => {
    const { container } = render(<Shapes kind={kind} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('data-slot', 'shapes');
    expect(svg).toHaveAttribute('data-kind', kind);
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveClass('pointer-events-none', 'absolute', 'inset-0', '-z-10');
    expect(svg.querySelectorAll('circle, rect, ellipse, path').length).toBeGreaterThan(1);
  });

  it('ships no inline style element (its motion lives in the theme, CSP-safe)', () => {
    const { container } = render(<Shapes kind="orbit" />);
    expect(container.querySelector('style')).toBeNull();
    expect(container.querySelector('.s-spin')).toBeInTheDocument();
  });

  it('takes its colour from --tile-tone and lets a class override it', () => {
    const { container, rerender } = render(<Shapes />);
    expect(container.querySelector('svg')!.getAttribute('class')).toContain('var(--tile-tone,var(--ink))');
    rerender(<Shapes className="text-terra" />);
    const cls = container.querySelector('svg')!.getAttribute('class')!;
    expect(cls).toContain('text-terra');
    expect(cls).not.toContain('--tile-tone');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ShapesDemo />);
    await expectAccessible(container);
  });
});
