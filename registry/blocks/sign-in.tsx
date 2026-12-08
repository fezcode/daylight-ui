import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Flow } from '@/components/ui/flow';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Logo } from '@/components/ui/mark';
import { Spinner } from '@/components/ui/spinner';

/*
 * Sign in to fezcode.studio. On wide screens a Flow surface with the logo sits
 * beside the form; on phones only the card shows. Accounts are created by
 * invitation, so there is deliberately no sign-up link.
 */
const signInSchema = z.object({
  login: z.string().trim().min(1, 'Enter your email or user name.'),
  password: z.string().min(1, 'Enter your password.'),
  remember: z.boolean(),
});

type SignInInput = z.input<typeof signInSchema>;
type SignInValues = z.output<typeof signInSchema>;

export default function SignInBlock() {
  const titleId = React.useId();
  const [showPassword, setShowPassword] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState('');
  const form = useForm<SignInInput, unknown, SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { login: '', password: '', remember: true },
  });
  const submitting = form.formState.isSubmitting;

  async function onSubmit(values: SignInValues) {
    setSignedIn('');
    // Stands in for the request to the server.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSignedIn(`Signed in as ${values.login}. Opening your apps.`);
  }

  return (
    <div className="flex min-h-svh flex-col bg-paper lg:grid lg:grid-cols-2">
      <aside aria-label="About fezcode.studio" className="hidden p-4 lg:block">
        <Flow palette="sage" className="flex h-full min-h-[36rem] flex-col justify-between rounded-tile p-10 xl:p-12">
          <Logo>fezcode.studio</Logo>
          <div className="grid max-w-md gap-4">
            <p className="font-display text-5xl leading-[1.02] font-bold tracking-display text-ink">
              Small, calm apps for everyday work.
            </p>
            <p className="text-[17px] leading-relaxed text-ink/75">
              Urban Tasks, Drops and Daybranch share one account. Sign in once and pick up where you left off.
            </p>
          </div>
        </Flow>
      </aside>

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-10 sm:px-8">
        <Logo className="lg:hidden">fezcode.studio</Logo>

        <Card className="w-full max-w-md gap-6 py-7 sm:py-8">
          <CardHeader className="px-5 sm:px-8">
            <CardTitle asChild className="text-[30px]">
              <h1 id={titleId}>Sign in</h1>
            </CardTitle>
            <CardDescription>Use the account you were invited with.</CardDescription>
          </CardHeader>

          <CardContent className="px-5 sm:px-8">
            <Form {...form}>
              <form noValidate aria-labelledby={titleId} onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
                <FormField
                  control={form.control}
                  name="login"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email or user name</FormLabel>
                      <FormControl>
                        <Input autoComplete="username" autoCapitalize="none" spellCheck={false} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <FormLabel>Password</FormLabel>
                        <a
                          href="/forgot-password"
                          className="text-sm font-medium text-ink underline decoration-accent underline-offset-4"
                        >
                          Forgot password?
                        </a>
                      </div>
                      <InputGroup>
                        <FormControl>
                          <InputGroupInput
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            {...field}
                          />
                        </FormControl>
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            size="icon-xs"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            onClick={() => setShowPassword((shown) => !shown)}
                          >
                            {showPassword ? <EyeSlashIcon weight="bold" /> : <EyeIcon weight="bold" />}
                          </InputGroupButton>
                        </InputGroupAddon>
                      </InputGroup>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="remember"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-3">
                      <FormControl>
                        <Checkbox
                          ref={field.ref}
                          name={field.name}
                          checked={field.value}
                          onCheckedChange={(checked) => field.onChange(checked === true)}
                          onBlur={field.onBlur}
                        />
                      </FormControl>
                      <FormLabel className="font-medium">Keep me signed in</FormLabel>
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={submitting} className="mt-1 w-full">
                  {submitting ? (
                    <>
                      <Spinner size="sm" decorative />
                      Signing in
                    </>
                  ) : (
                    'Sign in'
                  )}
                </Button>

                <p role="status" className="min-h-5 text-center text-sm font-medium text-accent-ink empty:min-h-0">
                  {signedIn}
                </p>
              </form>
            </Form>
          </CardContent>
        </Card>

        <p className="max-w-sm text-center text-sm leading-relaxed text-soft text-pretty">
          Accounts are invitation-only. If you need one, ask the person who runs your workspace to invite you.
        </p>
      </main>
    </div>
  );
}
