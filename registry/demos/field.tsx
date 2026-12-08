import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export default function FieldDemo() {
  const titleId = React.useId();
  const [name, setName] = React.useState('Garden plans');
  const [slug, setSlug] = React.useState('Garden plans');
  const [about, setAbout] = React.useState('');
  const [tried, setTried] = React.useState(false);
  const [created, setCreated] = React.useState('');

  const nameError = tried && !name.trim() ? 'Give the project a name.' : '';
  const slugError = !slug
    ? tried
      ? 'Choose a short link.'
      : ''
    : SLUG.test(slug)
      ? ''
      : 'Use lowercase letters, numbers and dashes.';

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTried(true);
    setCreated(name.trim() && SLUG.test(slug) ? name.trim() : '');
  }

  return (
    <form
      noValidate
      aria-labelledby={titleId}
      onSubmit={onSubmit}
      className="grid w-full max-w-md gap-5 rounded-card bg-panel p-6 sm:p-7"
    >
      <p id={titleId} className="font-display text-[26px] leading-none font-bold tracking-display">
        New project
      </p>

      <Field>
        <FieldLabel>Project name</FieldLabel>
        <FieldControl>
          <Input required value={name} onChange={(event) => setName(event.target.value)} />
        </FieldControl>
        <FieldError>{nameError}</FieldError>
      </Field>

      <Field>
        <FieldLabel>Short link</FieldLabel>
        <FieldControl>
          <Input required value={slug} onChange={(event) => setSlug(event.target.value)} />
        </FieldControl>
        <FieldDescription>Used in the project's address, like garden-plans.</FieldDescription>
        <FieldError>{slugError}</FieldError>
      </Field>

      <Field>
        <FieldLabel>Description</FieldLabel>
        <FieldControl>
          <Textarea
            placeholder="What it's for, in a line or two"
            value={about}
            onChange={(event) => setAbout(event.target.value)}
          />
        </FieldControl>
        <FieldDescription>Optional. Everyone on the project can see it.</FieldDescription>
      </Field>

      <div className="flex items-center justify-between gap-4">
        <p role="status" className="text-sm font-medium text-accent-ink">
          {created && `Created ${created}.`}
        </p>
        <Button type="submit">Create project</Button>
      </div>
    </form>
  );
}
