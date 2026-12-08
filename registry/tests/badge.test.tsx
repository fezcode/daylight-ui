import { render, screen } from '@testing-library/react';

import { Badge } from '@/components/ui/badge';
import BadgeDemo from '@/demos/badge';
import { expectAccessible } from '../../test/a11y';

describe('Badge', () => {
  it('renders a neutral pill by default', () => {
    render(<Badge>Draft</Badge>);
    const badge = screen.getByText('Draft');
    expect(badge.tagName).toBe('SPAN');
    expect(badge).toHaveAttribute('data-slot', 'badge');
    expect(badge).toHaveAttribute('data-variant', 'neutral');
    expect(badge.className).toContain('rounded-full');
    expect(badge.className).toContain('bg-wash');
  });

  it('applies the variant colours and lets className override', () => {
    render(
      <Badge variant="terra" className="bg-sage-tint">
        Urban Tasks
      </Badge>,
    );
    const badge = screen.getByText('Urban Tasks');
    expect(badge.className).toContain('text-terra-ink');
    expect(badge.className).toContain('bg-sage-tint');
    expect(badge.className).not.toContain('bg-terra-tint');
  });

  it('renders its child with asChild', () => {
    render(
      <Badge asChild variant="ink">
        <a href="/tags/files">files</a>
      </Badge>,
    );
    const link = screen.getByRole('link', { name: 'files' });
    expect(link).toHaveAttribute('data-slot', 'badge');
    expect(link.className).toContain('bg-ink');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<BadgeDemo />);
    await expectAccessible(container);
  });
});
