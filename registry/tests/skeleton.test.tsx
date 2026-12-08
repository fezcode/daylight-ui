import { render, screen } from '@testing-library/react';

import { Skeleton } from '@/components/ui/skeleton';
import SkeletonDemo from '@/demos/skeleton';
import { expectAccessible } from '../../test/a11y';

describe('Skeleton', () => {
  it('is a breathing placeholder hidden from assistive technology', () => {
    const { container } = render(<Skeleton className="h-4 w-40" />);
    const skeleton = container.querySelector('[data-slot="skeleton"]')!;
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    expect(skeleton.className).toContain('animate-day-breathe');
    expect(skeleton.className).toContain('bg-sunken');
    expect(skeleton.className).toContain('w-40');
  });

  it('demo announces loading once through a status message', () => {
    render(<SkeletonDemo />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading your drops');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SkeletonDemo />);
    await expectAccessible(container);
  });
});
