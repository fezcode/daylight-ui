import { render, screen } from '@testing-library/react';

import { Separator } from '@/components/ui/separator';
import SeparatorDemo from '@/demos/separator';
import { expectAccessible } from '../../test/a11y';

describe('Separator', () => {
  it('is a decorative horizontal hairline by default', () => {
    const { container } = render(<Separator />);
    const sep = container.querySelector('[data-slot="separator"]')!;
    expect(sep).toHaveAttribute('role', 'none');
    expect(sep).toHaveAttribute('data-orientation', 'horizontal');
    expect(sep.className).toContain('bg-line');
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });

  it('is exposed as a separator when not decorative', () => {
    render(<Separator decorative={false} orientation="vertical" />);
    const sep = screen.getByRole('separator');
    expect(sep).toHaveAttribute('aria-orientation', 'vertical');
    expect(sep).toHaveAttribute('data-orientation', 'vertical');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SeparatorDemo />);
    await expectAccessible(container);
  });
});
