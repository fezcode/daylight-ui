import { render, screen } from '@testing-library/react';

import { Kbd, KbdGroup } from '@/components/ui/kbd';
import KbdDemo from '@/demos/kbd';
import { expectAccessible } from '../../test/a11y';

describe('Kbd', () => {
  it('renders a kbd key cap in Inter, not monospace', () => {
    render(<Kbd>Esc</Kbd>);
    const key = screen.getByText('Esc');
    expect(key.tagName).toBe('KBD');
    expect(key).toHaveAttribute('data-slot', 'kbd');
    expect(key.className).toContain('font-sans');
    expect(key.className).not.toContain('font-mono');
  });

  it('groups the keys of one shortcut inside a kbd', () => {
    const { container } = render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>,
    );
    const group = container.querySelector('[data-slot="kbd-group"]')!;
    expect(group.tagName).toBe('KBD');
    expect(group.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2);
    expect(group).toHaveTextContent('CtrlK');
  });

  it('demo lists each shortcut', () => {
    render(<KbdDemo />);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText('Search tasks').nextElementSibling).toHaveTextContent('CtrlK');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<KbdDemo />);
    await expectAccessible(container);
  });
});
