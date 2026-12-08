import { render, screen } from '@testing-library/react';

import { AspectRatio } from '@/components/ui/aspect-ratio';
import AspectRatioDemo from '@/demos/aspect-ratio';
import { expectAccessible } from '../../test/a11y';

describe('AspectRatio', () => {
  it('holds its ratio with padding on a wrapper and fills it with the content', () => {
    render(
      <AspectRatio ratio={2}>
        <p>Cover</p>
      </AspectRatio>,
    );
    const box = screen.getByText('Cover').parentElement as HTMLElement;
    expect(box).toHaveAttribute('data-slot', 'aspect-ratio');
    expect(box).toHaveStyle({ position: 'absolute' });
    expect(box).toHaveClass('overflow-hidden', 'rounded-card');
    // Twice as wide as tall: the wrapper's padding is half its width.
    expect(box.parentElement?.style.paddingBottom).toBe('50%');
  });

  it('can be a plain, unrounded box', () => {
    render(
      <AspectRatio ratio={1} rounded={false} className="bg-sunken">
        <p>Thumbnail</p>
      </AspectRatio>,
    );
    const box = screen.getByText('Thumbnail').parentElement as HTMLElement;
    expect(box).not.toHaveClass('rounded-card');
    expect(box).toHaveClass('bg-sunken');
    expect(box.parentElement?.style.paddingBottom).toBe('100%');
  });

  it('renders the demo cover and thumbnail', () => {
    render(<AspectRatioDemo />);
    expect(screen.getByText('Every day has a history')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Green circle and yellow square' })).toHaveAttribute(
      'src',
      expect.stringMatching(/^data:image\/svg\+xml,/),
    );
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<AspectRatioDemo />);
    await expectAccessible(container);
  });
});
