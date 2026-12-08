import * as React from 'react';
import { OTPInput, OTPInputContext } from 'input-otp';

import { cn } from '@/lib/utils';

/*
 * A one-time code field on input-otp: one real (invisible) input over a row of
 * 48px slots, so typing, pasting, autofill and the keyboard all behave like a
 * normal text field. The active slot takes the accent line and outline; an
 * empty active slot shows a caret that breathes slowly and holds still under
 * reduced motion. Name it with a <label htmlFor> or aria-label on InputOTP.
 *
 * input-otp adds one small <style> element at runtime; under a strict CSP pass
 * your nonce with the `nonce` prop.
 */
function InputOTP({ className, containerClassName, ...props }: React.ComponentProps<typeof OTPInput>) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn('flex max-w-full min-w-0 items-center gap-3 has-disabled:opacity-50', containerClassName)}
      className={cn('disabled:cursor-not-allowed', className)}
      {...props}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="input-otp-group" className={cn('flex min-w-0 items-center gap-2', className)} {...props} />;
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  /** The position of the character this slot shows, from 0. */
  index: number;
}) {
  const context = React.useContext(OTPInputContext);
  const slot = context?.slots?.[index];
  const char = slot?.char ?? null;
  const isActive = slot?.isActive ?? false;
  const hasFakeCaret = slot?.hasFakeCaret ?? false;

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive || undefined}
      data-filled={char !== null || undefined}
      className={cn(
        // 48px, shrinking to no less than 36px when the row is too narrow (phones).
        'relative flex size-12 min-w-9 shrink items-center justify-center rounded-control bg-panel',
        'font-sans text-xl font-semibold text-ink tabular-nums',
        'shadow-[inset_0_0_0_1.5px_var(--line)] transition-[box-shadow,outline-color] duration-200 ease-day',
        'data-active:z-10 data-active:shadow-[inset_0_0_0_1.5px_var(--accent)]',
        'data-active:outline-2 data-active:outline-offset-2 data-active:outline-accent',
        'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)] aria-invalid:data-active:outline-danger',
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            data-slot="input-otp-caret"
            className="h-6 w-0.5 rounded-full bg-ink animate-day-breathe motion-reduce:animate-none"
          />
        </div>
      )}
    </div>
  );
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-otp-separator"
      role="separator"
      className={cn('flex items-center justify-center px-0.5', className)}
      {...props}
    >
      <span className="size-1.5 rounded-full bg-soft/50" />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
