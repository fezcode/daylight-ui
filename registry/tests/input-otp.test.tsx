import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { PointerEventsCheckLevel } from '@testing-library/user-event';

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp';
import InputOTPDemo from '@/demos/input-otp';
import { expectAccessible } from '../../test/a11y';

// input-otp looks for password-manager badges with elementFromPoint, which jsdom lacks.
document.elementFromPoint ??= () => null;

// The real input sits over the slots with pointer-events juggling that jsdom can't resolve.
const setup = () => userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never });

const slots = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-slot="input-otp-slot"]'));

function Code(props: { value?: string; onChange?: (value: string) => void; onComplete?: (value: string) => void }) {
  return (
    <InputOTP aria-label="Verification code" maxLength={4} {...props}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  );
}

describe('InputOTP', () => {
  it('is one labelled text field with a slot per character', () => {
    const { container } = render(<InputOTPDemo />);
    const input = screen.getByRole('textbox', { name: 'Drop code' });
    expect(input).toHaveAttribute('data-slot', 'input-otp');
    expect(input).toHaveAttribute('maxlength', '6');
    expect(input).toHaveAttribute('autocomplete', 'one-time-code');
    expect(input).toHaveAccessibleDescription('The 6-digit code from the person who shared the files.');
    expect(slots(container)).toHaveLength(6);
    expect(screen.getByRole('separator')).toHaveAttribute('data-slot', 'input-otp-separator');
  });

  it('fills the slots as you type', async () => {
    const user = setup();
    const { container } = render(<InputOTPDemo />);
    const input = screen.getByRole('textbox', { name: 'Drop code' });
    await user.click(input);
    await user.keyboard('482');
    expect(input).toHaveValue('482');
    expect(slots(container).map((s) => s.textContent)).toEqual(['4', '8', '2', '', '', '']);

    await user.keyboard('915');
    expect(input).toHaveValue('482915');
    expect(slots(container).every((s) => s.hasAttribute('data-filled'))).toBe(true);
    expect(screen.getByRole('status')).toHaveTextContent('Opening drop 482 915.');
  });

  it('marks the active slot and shows a caret in it', async () => {
    const user = setup();
    const { container } = render(<InputOTPDemo />);
    await user.click(screen.getByRole('textbox', { name: 'Drop code' }));
    await waitFor(() => expect(slots(container)[0]).toHaveAttribute('data-active', 'true'));
    expect(slots(container)[0].querySelector('[data-slot="input-otp-caret"]')).not.toBeNull();
    expect(slots(container)[1]).not.toHaveAttribute('data-active');
  });

  it('ignores characters the pattern rejects and deletes with Backspace', async () => {
    const user = setup();
    render(<InputOTPDemo />);
    const input = screen.getByRole('textbox', { name: 'Drop code' });
    await user.click(input);
    await user.keyboard('a1b2');
    expect(input).toHaveValue('12');
    await user.keyboard('{Backspace}');
    expect(input).toHaveValue('1');
  });

  it('stays controlled and reports completion', async () => {
    const user = setup();
    const onChange = vi.fn();
    const { container, rerender } = render(<Code value="12" onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: 'Verification code' });
    await user.click(input);
    await user.keyboard('3');
    expect(onChange).toHaveBeenLastCalledWith('123');
    // The parent did not update the value, so the slots still show "12".
    expect(slots(container).map((s) => s.textContent)).toEqual(['1', '2', '', '']);

    const onComplete = vi.fn();
    rerender(<Code value="123" onChange={onChange} onComplete={onComplete} />);
    rerender(<Code value="1234" onChange={onChange} onComplete={onComplete} />);
    await waitFor(() => expect(onComplete).toHaveBeenCalledWith('1234'));
  });

  it('uses 48px rounded slots and lets className override them', () => {
    const { container } = render(
      <InputOTP aria-label="Code" maxLength={1}>
        <InputOTPGroup>
          <InputOTPSlot index={0} className="size-14" />
        </InputOTPGroup>
      </InputOTP>,
    );
    const [slot] = slots(container);
    expect(slot.className).toContain('rounded-control');
    expect(slot.className).toContain('size-14');
    expect(slot.className).not.toContain('size-12');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<InputOTPDemo />);
    await expectAccessible(container);
  });
});
