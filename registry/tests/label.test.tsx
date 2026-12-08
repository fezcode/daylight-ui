import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Label } from '@/components/ui/label';
import LabelDemo from '@/demos/label';
import { expectAccessible } from '../../test/a11y';

describe('Label', () => {
  it('names the control it points at', () => {
    render(
      <>
        <Label htmlFor="display-name">Display name</Label>
        <input id="display-name" />
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Display name' })).toBeInTheDocument();
    expect(screen.getByText('Display name')).toHaveAttribute('data-slot', 'label');
  });

  it('activates its control when clicked', async () => {
    render(
      <>
        <input type="checkbox" id="digest" />
        <Label htmlFor="digest">Daily digest</Label>
      </>,
    );
    await userEvent.click(screen.getByText('Daily digest'));
    expect(screen.getByRole('checkbox', { name: 'Daily digest' })).toBeChecked();
  });

  it('does not select text on double-click', () => {
    render(<Label>Display name</Label>);
    const notPrevented = fireEvent.mouseDown(screen.getByText('Display name'), { detail: 2 });
    expect(notPrevented).toBe(false);
  });

  it('demo labels a switch', () => {
    render(<LabelDemo />);
    expect(screen.getByRole('switch', { name: 'Daily digest' })).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<LabelDemo />);
    await expectAccessible(container);
  });
});
