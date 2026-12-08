import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const inviteSchema = z.object({
  name: z.string().trim().min(1, 'Add their name.'),
  email: z.email('Enter an email address like ada@example.com.'),
  role: z.enum(['viewer', 'editor', 'owner'], 'Choose what they can do.'),
});

type InviteInput = z.input<typeof inviteSchema>;
type InviteValues = z.output<typeof inviteSchema>;

export default function FormDemo() {
  const titleId = React.useId();
  const [sent, setSent] = React.useState('');
  const form = useForm<InviteInput, unknown, InviteValues>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { name: '', email: '', role: 'editor' },
  });

  function onSubmit(values: InviteValues) {
    setSent(`Invite sent to ${values.name} at ${values.email}.`);
    form.reset();
  }

  return (
    <Form {...form}>
      <form
        noValidate
        aria-labelledby={titleId}
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid w-full max-w-md gap-5 rounded-card bg-panel p-6 sm:p-7"
      >
        <div className="grid gap-1.5">
          <p id={titleId} className="font-display text-[26px] leading-none font-bold tracking-display">
            Invite someone
          </p>
          <p className="text-[15px] text-soft">They get an email with a link to join your board.</p>
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input autoComplete="off" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="off" placeholder="ada@example.com" {...field} />
              </FormControl>
              <FormDescription>We only use it to send the invite.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Role</FormLabel>
              <Select name={field.name} value={field.value} onValueChange={field.onChange} disabled={field.disabled}>
                <FormControl>
                  <SelectTrigger ref={field.ref} onBlur={field.onBlur}>
                    <SelectValue placeholder="Choose a role" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent aria-label="Roles">
                  <SelectItem value="viewer">Viewer</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="owner">Owner</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>Editors can add and move tasks. You can change this later.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex items-center justify-between gap-4">
          <p role="status" className="text-sm font-medium text-accent-ink">
            {sent}
          </p>
          <Button type="submit" className="ml-auto">
            Send invite
          </Button>
        </div>
      </form>
    </Form>
  );
}
