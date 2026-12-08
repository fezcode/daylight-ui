import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Textarea } from '@/components/ui/textarea';
import TextareaDemo from '@/demos/textarea';
import { expectAccessible } from '../../test/a11y';

describe('Textarea', () => {
  it('takes several lines of text', async () => {
    render(<Textarea aria-label="Note" />);
    const textarea = screen.getByRole('textbox', { name: 'Note' });
    expect(textarea).toHaveAttribute('data-slot', 'textarea');
    await userEvent.type(textarea, 'Line one{Enter}Line two');
    expect(textarea).toHaveValue('Line one\nLine two');
  });

  it('is reachable with Tab and passes aria-invalid through', async () => {
    render(<Textarea aria-label="Note" aria-invalid />);
    await userEvent.tab();
    const textarea = screen.getByRole('textbox', { name: 'Note' });
    expect(textarea).toHaveFocus();
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
  });

  it('ignores typing when disabled', async () => {
    render(<Textarea aria-label="Note" defaultValue="Closed" disabled />);
    const textarea = screen.getByRole('textbox', { name: 'Note' });
    await userEvent.type(textarea, ' for edits');
    expect(textarea).toHaveValue('Closed');
  });

  it('demo counts down the characters left', async () => {
    render(<TextareaDemo />);
    const textarea = screen.getByRole('textbox', { name: 'Note for the drop' });
    expect(textarea).toHaveAccessibleDescription('200 characters left');
    await userEvent.type(textarea, 'Hello');
    expect(textarea).toHaveAccessibleDescription('195 characters left');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<TextareaDemo />);
    await expectAccessible(container);
  });
});
