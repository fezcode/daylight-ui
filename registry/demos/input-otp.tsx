import * as React from 'react';
import { REGEXP_ONLY_DIGITS } from 'input-otp';

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp';

export default function InputOTPDemo() {
  const inputId = React.useId();
  const hintId = React.useId();
  const [code, setCode] = React.useState('');

  return (
    <div className="grid w-fit gap-3">
      <label htmlFor={inputId} className="text-sm font-semibold">
        Drop code
      </label>
      <InputOTP
        id={inputId}
        aria-describedby={hintId}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={code}
        onChange={setCode}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p id={hintId} className="text-sm text-soft">
        The 6-digit code from the person who shared the files.
      </p>
      <p role="status" className="min-h-5 text-sm font-medium text-accent-ink">
        {code.length === 6 && `Opening drop ${code.slice(0, 3)} ${code.slice(3)}.`}
      </p>
    </div>
  );
}
