import { render, screen, within } from '@testing-library/react';

import { Window, WindowDots, WindowRow, WindowRows, WindowTag } from '@/components/ui/window';
import WindowDemo from '@/demos/window';
import { expectAccessible } from '../../test/a11y';

describe('Window', () => {
  it('renders every part with its data-slot', () => {
    const { container } = render(
      <Window>
        <WindowDots />
        <WindowRows>
          <WindowRow>
            Renew the domain <WindowTag>Mon</WindowTag>
          </WindowRow>
        </WindowRows>
      </Window>,
    );
    for (const slot of ['window', 'window-dots', 'window-rows', 'window-row', 'window-tag']) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
    }
    expect(screen.getByText('Mon')).toHaveAttribute('data-slot', 'window-tag');
  });

  it('hides the decorative dots from assistive technology', () => {
    const { container } = render(<WindowDots />);
    const dots = container.querySelector('[data-slot="window-dots"]')!;
    expect(dots).toHaveAttribute('aria-hidden', 'true');
    expect(dots.children).toHaveLength(3);
  });

  it('lets className override the surface', () => {
    const { container } = render(<Window className="bg-sunken" />);
    const win = container.querySelector('[data-slot="window"]')!;
    expect(win).toHaveClass('bg-sunken', 'rounded-card', 'shadow-float');
    expect(win).not.toHaveClass('bg-panel');
  });

  it('demo reads as a list of tasks', () => {
    render(<WindowDemo />);
    const list = screen.getByRole('list', { name: 'This week' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    expect(within(list).getByText('today')).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<WindowDemo />);
    await expectAccessible(container);
  });
});
