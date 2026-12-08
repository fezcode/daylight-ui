import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Input } from '@/components/ui/input';
import InputDemo from '@/demos/input';
import { expectAccessible } from '../../test/a11y';

describe('Input', () => {
  it('takes typed text and reports each change', async () => {
    const onChange = vi.fn();
    render(<Input aria-label="Task title" onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: 'Task title' });
    expect(input).toHaveAttribute('data-slot', 'input');
    await userEvent.type(input, 'Water the basil');
    expect(input).toHaveValue('Water the basil');
    expect(onChange).toHaveBeenCalledTimes('Water the basil'.length);
  });

  it('is reachable with Tab', async () => {
    render(
      <>
        <Input aria-label="First" />
        <Input aria-label="Second" />
      </>,
    );
    await userEvent.tab();
    expect(screen.getByRole('textbox', { name: 'First' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('textbox', { name: 'Second' })).toHaveFocus();
  });

  it('passes aria-invalid through and lets className override', () => {
    render(<Input aria-label="Email" aria-invalid className="h-9" />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.className).toContain('h-9');
    expect(input.className).not.toContain('h-11');
  });

  it('ignores typing when disabled', async () => {
    render(<Input aria-label="Workspace" defaultValue="Studio" disabled />);
    const input = screen.getByRole('textbox', { name: 'Workspace' });
    expect(input).toBeDisabled();
    await userEvent.type(input, ' plans');
    expect(input).toHaveValue('Studio');
  });

  it('accepts a file with type="file"', async () => {
    render(<Input type="file" aria-label="Attach a file" />);
    const input = screen.getByLabelText('Attach a file') as HTMLInputElement;
    const file = new File(['brief'], 'brief.pdf', { type: 'application/pdf' });
    await userEvent.upload(input, file);
    expect(input.files?.[0]).toBe(file);
    expect(input.files).toHaveLength(1);
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<InputDemo />);
    expect(screen.getByRole('textbox', { name: 'Share with' })).toHaveAccessibleDescription(
      'Enter a full email address.',
    );
    await expectAccessible(container);
  });
});
