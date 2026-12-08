import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeftIcon, CheckIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Flow } from '@/components/ui/flow';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Logo } from '@/components/ui/mark';
import { Progress } from '@/components/ui/progress';

/*
 * Accepting an invitation to fezcode.studio, in three steps: the code from the
 * invitation, then name, user name and password, then a short "you're in".
 * Each step validates only its own fields before moving on.
 */
const inviteSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'Enter the 6-digit code from your invitation.'),
  name: z.string().trim().min(1, 'Add your name.'),
  username: z
    .string()
    .trim()
    .min(3, 'Use at least 3 characters.')
    .max(24, 'Use 24 characters or fewer.')
    .regex(/^[a-z0-9-]+$/, 'Use lowercase letters, digits and hyphens.'),
  password: z.string().min(10, 'Use at least 10 characters.'),
});

type InviteInput = z.input<typeof inviteSchema>;
type InviteValues = z.output<typeof inviteSchema>;

const STEPS = ['Invitation', 'Your account', 'Done'] as const;

const STEP_FIELDS: Record<1 | 2, (keyof InviteInput)[]> = {
  1: ['code'],
  2: ['name', 'username', 'password'],
};

const STRENGTH = [
  { label: 'Too short', bar: 'bg-danger' },
  { label: 'Weak', bar: 'bg-danger' },
  { label: 'Fair', bar: 'bg-brass' },
  { label: 'Good', bar: 'bg-sage' },
  { label: 'Strong', bar: 'bg-sage' },
] as const;

/** 0 (too short) to 4 (strong): length plus a mix of kinds of characters. */
function passwordScore(password: string) {
  if (password.length < 10) return 0;
  let score = 1;
  if (password.length >= 14) score++;
  if (/\d/.test(password) && /[a-z]/i.test(password)) score++;
  if (/[^a-z0-9]/i.test(password) || (/[a-z]/.test(password) && /[A-Z]/.test(password))) score++;
  return Math.min(score, 4);
}

export default function SignUpBlock() {
  const titleId = React.useId();
  const stepTitleId = React.useId();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const stepHeading = React.useRef<HTMLHeadingElement>(null);
  const moved = React.useRef(false);

  const form = useForm<InviteInput, unknown, InviteValues>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { code: '', name: '', username: '', password: '' },
  });

  const password = form.watch('password');
  const score = passwordScore(password);
  const strength = STRENGTH[score];

  // After moving between steps, bring focus to the new step's heading.
  React.useEffect(() => {
    if (!moved.current) return;
    stepHeading.current?.focus();
  }, [step]);

  async function onNext(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 3) return;
    const ok = await form.trigger(STEP_FIELDS[step], { shouldFocus: true });
    if (!ok) return;
    moved.current = true;
    setStep(step === 1 ? 2 : 3);
  }

  function onBack() {
    moved.current = true;
    setStep(1);
  }

  const name = form.getValues('name').trim();
  const username = form.getValues('username').trim();

  return (
    <Flow palette="hero" className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <Logo>fezcode.studio</Logo>
        <a href="/sign-in" className="text-sm font-semibold text-ink underline decoration-accent underline-offset-4">
          Sign in instead
        </a>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 pt-4 pb-12 sm:items-center sm:px-8">
        <Card className="w-full max-w-lg gap-6 py-7 shadow-float sm:py-8">
          <CardHeader className="gap-5 px-5 sm:px-8">
            <CardTitle asChild className="text-[30px]">
              <h1 id={titleId}>Accept your invitation</h1>
            </CardTitle>

            <div className="grid gap-3">
              <Progress
                value={(step / STEPS.length) * 100}
                aria-label="Invitation progress"
                getValueLabel={() => `Step ${step} of ${STEPS.length}: ${STEPS[step - 1]}`}
              />
              <ol className="grid grid-cols-3 gap-2 text-[13px] sm:text-sm">
                {STEPS.map((label, index) => {
                  const number = index + 1;
                  const state = number < step ? 'done' : number === step ? 'current' : 'upcoming';
                  return (
                    <li
                      key={label}
                      aria-current={state === 'current' ? 'step' : undefined}
                      className={cn(
                        'flex min-w-0 items-center gap-1.5 leading-tight',
                        index === 1 && 'justify-center',
                        index === 2 && 'justify-end',
                        state === 'upcoming' ? 'text-soft' : 'font-semibold text-ink',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold',
                          state === 'upcoming' ? 'bg-wash text-soft' : 'bg-accent text-on-ink',
                        )}
                      >
                        {state === 'done' ? <CheckIcon weight="bold" className="size-3" /> : number}
                      </span>
                      <span className="truncate">{label}</span>
                      {state === 'done' && <span className="sr-only">(done)</span>}
                    </li>
                  );
                })}
              </ol>
            </div>
          </CardHeader>

          <CardContent className="px-5 sm:px-8">
            {step === 3 ? (
              <Empty className="p-0 sm:p-0">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <CheckIcon weight="bold" />
                  </EmptyMedia>
                  <EmptyTitle asChild>
                    <h2 ref={stepHeading} tabIndex={-1}>
                      You're in
                    </h2>
                  </EmptyTitle>
                  <EmptyDescription>
                    Your account is ready{name ? `, ${name}` : ''}. Sign in on any device as{' '}
                    <span className="font-semibold text-ink">{username}</span>.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button asChild className="w-full sm:w-auto">
                    <a href="https://apps.fezcode.studio">Open your apps</a>
                  </Button>
                </EmptyContent>
              </Empty>
            ) : (
              <Form {...form}>
                <form noValidate aria-labelledby={stepTitleId} onSubmit={onNext} className="grid gap-5">
                  <div className="grid gap-1.5">
                    <h2
                      id={stepTitleId}
                      ref={stepHeading}
                      tabIndex={-1}
                      className="font-display text-[22px] leading-tight font-bold tracking-display"
                    >
                      {step === 1 ? 'Enter your invitation code' : 'Set up your account'}
                    </h2>
                    <p className="text-[15px] text-soft">
                      {step === 1
                        ? 'It is in the invitation email, under the button.'
                        : 'This is how people in your workspace will see you.'}
                    </p>
                  </div>

                  {step === 1 ? (
                    <FormField
                      control={form.control}
                      name="code"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Invitation code</FormLabel>
                          <FormControl>
                            <InputOTP
                              maxLength={6}
                              pattern="^\d+$"
                              inputMode="numeric"
                              autoComplete="one-time-code"
                              {...field}
                            >
                              <InputOTPGroup>
                                {[0, 1, 2, 3, 4, 5].map((index) => (
                                  <InputOTPSlot
                                    key={index}
                                    index={index}
                                    className="size-10 text-lg sm:size-12 sm:text-xl"
                                  />
                                ))}
                              </InputOTPGroup>
                            </InputOTP>
                          </FormControl>
                          <FormDescription>Codes work for 7 days.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ) : (
                    <>
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input autoComplete="name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>User name</FormLabel>
                            <FormControl>
                              <Input autoComplete="username" autoCapitalize="none" spellCheck={false} {...field} />
                            </FormControl>
                            <FormDescription>Lowercase letters, digits and hyphens.</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <Input type="password" autoComplete="new-password" {...field} />
                            </FormControl>
                            <div aria-hidden="true" className="grid grid-cols-4 gap-1.5">
                              {[1, 2, 3, 4].map((bar) => (
                                <span
                                  key={bar}
                                  className={cn(
                                    'h-1.5 rounded-full transition-colors duration-300 ease-day',
                                    password && score >= bar ? strength.bar : 'bg-wash-strong',
                                  )}
                                />
                              ))}
                            </div>
                            <FormDescription>
                              {password
                                ? `Strength: ${strength.label}.`
                                : 'At least 10 characters.'}{' '}
                              A short sentence is easy to remember and hard to guess.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  <div className="mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                    {step === 2 ? (
                      <Button variant="quiet" onClick={onBack}>
                        <ArrowLeftIcon weight="bold" />
                        Back
                      </Button>
                    ) : (
                      <span className="hidden sm:block" />
                    )}
                    <Button type="submit">{step === 1 ? 'Continue' : 'Create account'}</Button>
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </main>
    </Flow>
  );
}
