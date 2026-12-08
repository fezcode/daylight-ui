import { render, screen } from '@testing-library/react';

import { Logo, Mark } from '@/components/ui/mark';
import MarkDemo from '@/demos/mark';
import { expectAccessible } from '../../test/a11y';

describe('Mark', () => {
  it('is decorative and sized by its size prop, with no inline style element', () => {
    const { container } = render(<Mark size={40} />);
    const mark = container.querySelector<HTMLElement>('[data-slot="mark"]')!;
    expect(mark).toHaveAttribute('aria-hidden', 'true');
    expect(mark.style.getPropertyValue('--mark-size')).toBe('40px');
    expect(container.querySelector('style')).toBeNull();
  });

  it('logo pairs the mark with the wordmark', () => {
    const { container } = render(<Logo>fezcode.studio</Logo>);
    const logo = container.querySelector('[data-slot="logo"]')!;
    expect(logo).toHaveTextContent('fezcode.studio');
    expect(logo.firstElementChild).toHaveAttribute('data-slot', 'mark');
  });

  it('logo becomes a link with asChild', () => {
    render(
      <Logo asChild>
        <a href="/">fezcode.studio</a>
      </Logo>,
    );
    const link = screen.getByRole('link', { name: 'fezcode.studio' });
    expect(link).toHaveAttribute('data-slot', 'logo');
    expect(link.querySelector('[data-slot="mark"]')).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<MarkDemo />);
    await expectAccessible(container);
  });
});
