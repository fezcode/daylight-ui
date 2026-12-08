import * as React from 'react';
import {
  ArrowLeftIcon,
  BellIcon,
  DesktopIcon,
  DeviceMobileIcon,
  LaptopIcon,
  PaletteIcon,
  ShieldCheckIcon,
  UploadSimpleIcon,
  UserIcon,
  WarningIcon,
} from '@phosphor-icons/react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '@/components/ui/item';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/ui/mark';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ data */

const ACCOUNT_NAME = 'ayse-demir';

type Accent = 'terra' | 'sage' | 'brass' | 'indigo';
type NotifyKey = 'dueDates' | 'mentions' | 'weeklySummary' | 'productNews';
type SectionId = 'profile' | 'notifications' | 'appearance' | 'security' | 'danger';

type SettingsForm = {
  name: string;
  email: string;
  bio: string;
  photo: string | null;
  notify: Record<NotifyKey, boolean>;
  accent: Accent;
};

const initialForm: SettingsForm = {
  name: 'Ayşe Demir',
  email: 'ayse@fezcode.studio',
  bio: 'Designer at a small studio in Kadıköy. I plan my week in Urban Tasks and send files with Drops.',
  photo: null,
  notify: { dueDates: true, mentions: true, weeklySummary: false, productNews: false },
  accent: 'sage',
};

const sections: { id: SectionId; label: string; Icon: typeof UserIcon }[] = [
  { id: 'profile', label: 'Profile', Icon: UserIcon },
  { id: 'notifications', label: 'Notifications', Icon: BellIcon },
  { id: 'appearance', label: 'Appearance', Icon: PaletteIcon },
  { id: 'security', label: 'Security', Icon: ShieldCheckIcon },
  { id: 'danger', label: 'Danger zone', Icon: WarningIcon },
];

const notifyOptions: { key: NotifyKey; title: string; description: string }[] = [
  { key: 'dueDates', title: 'Due dates', description: 'A reminder the morning a task is due.' },
  { key: 'mentions', title: 'Mentions', description: 'When someone mentions you in a task or a comment.' },
  { key: 'weeklySummary', title: 'Weekly summary', description: 'An email every Monday with last week in numbers.' },
  { key: 'productNews', title: 'Product news', description: 'New apps and features from fezcode.studio, a few times a year.' },
];

const accents: { value: Accent; label: string; app: string; swatch: string }[] = [
  { value: 'terra', label: 'Terra', app: 'Urban Tasks', swatch: 'bg-terra' },
  { value: 'sage', label: 'Sage', app: 'Drops', swatch: 'bg-sage' },
  { value: 'brass', label: 'Brass', app: 'Daybranch', swatch: 'bg-brass-deep' },
  { value: 'indigo', label: 'Indigo', app: 'Cogas', swatch: 'bg-indigo' },
];

type Device = { id: string; name: string; detail: string; current?: boolean; Icon: typeof DesktopIcon };

const initialDevices: Device[] = [
  { id: 'd1', name: 'Windows PC', detail: 'Firefox in İstanbul, active now', current: true, Icon: DesktopIcon },
  { id: 'd2', name: 'iPhone 15', detail: 'Urban Tasks app in İstanbul, 2 hours ago', Icon: DeviceMobileIcon },
  { id: 'd3', name: 'MacBook Air', detail: 'Safari in Ankara, 3 days ago', Icon: LaptopIcon },
];

function sameForm(a: SettingsForm, b: SettingsForm) {
  return JSON.stringify(a) === JSON.stringify(b);
}

/* ------------------------------------------------------------- sections */

type SectionProps = {
  form: SettingsForm;
  update: (patch: Partial<SettingsForm>) => void;
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <CardTitle asChild>
      <h2>{children}</h2>
    </CardTitle>
  );
}

function ProfileSection({ form, update }: SectionProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const photoHintId = React.useId();

  return (
    <Card>
      <CardHeader>
        <SectionTitle>Profile</SectionTitle>
        <CardDescription>How you appear to the people you share boards and drops with.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex flex-wrap items-center gap-4">
          <Avatar size="lg">
            <AvatarFallback name={form.name.trim() || 'Your name'} />
          </Avatar>
          <div className="grid gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="w-fit"
              aria-describedby={photoHintId}
              onClick={() => fileRef.current?.click()}
            >
              <UploadSimpleIcon weight="bold" aria-hidden />
              Upload photo
            </Button>
            <p id={photoHintId} className="text-sm text-soft">
              {form.photo ? `${form.photo} will be used after you save.` : 'PNG or JPG, up to 2 MB.'}
            </p>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg"
            aria-label="Profile photo"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) update({ photo: file.name });
            }}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel>Display name</FieldLabel>
            <FieldControl>
              <Input value={form.name} autoComplete="name" onChange={(event) => update({ name: event.target.value })} />
            </FieldControl>
            <FieldError>{form.name.trim() ? null : 'Enter a display name.'}</FieldError>
          </Field>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <FieldControl>
              <Input
                type="email"
                value={form.email}
                autoComplete="email"
                onChange={(event) => update({ email: event.target.value })}
              />
            </FieldControl>
            <FieldDescription>Sign-in links and summaries go here.</FieldDescription>
          </Field>
        </div>

        <Field>
          <FieldLabel>Bio</FieldLabel>
          <FieldControl>
            <Textarea value={form.bio} maxLength={200} onChange={(event) => update({ bio: event.target.value })} />
          </FieldControl>
          <FieldDescription>{`Shown on shared boards. ${200 - form.bio.length} characters left.`}</FieldDescription>
        </Field>
      </CardContent>
    </Card>
  );
}

function NotificationsSection({ form, update }: SectionProps) {
  const baseId = React.useId();
  return (
    <Card>
      <CardHeader>
        <SectionTitle>Notifications</SectionTitle>
        <CardDescription>Choose what reaches you. Everything else waits quietly in the app.</CardDescription>
      </CardHeader>
      <CardContent className="px-3 sm:px-4">
        <ItemGroup>
          {notifyOptions.map((option, index) => {
            const titleId = `${baseId}-${option.key}-title`;
            const descriptionId = `${baseId}-${option.key}-description`;
            return (
              <React.Fragment key={option.key}>
                {index > 0 ? <ItemSeparator /> : null}
                <Item className="flex-nowrap">
                  <ItemContent>
                    <ItemTitle id={titleId}>{option.title}</ItemTitle>
                    <ItemDescription id={descriptionId}>{option.description}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Switch
                      aria-labelledby={titleId}
                      aria-describedby={descriptionId}
                      checked={form.notify[option.key]}
                      onCheckedChange={(checked) => update({ notify: { ...form.notify, [option.key]: checked } })}
                    />
                  </ItemActions>
                </Item>
              </React.Fragment>
            );
          })}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}

function AppearanceSection({ form, update }: SectionProps) {
  const baseId = React.useId();
  const labelId = `${baseId}-label`;
  return (
    <Card>
      <CardHeader>
        <SectionTitle>Appearance</SectionTitle>
        <CardDescription>The accent colours buttons, switches and selected rows across your apps.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid gap-3">
          <p id={labelId} className="text-[15px] font-semibold">
            Accent colour
          </p>
          <RadioGroup
            aria-labelledby={labelId}
            value={form.accent}
            onValueChange={(value) => update({ accent: value as Accent })}
            className="grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {accents.map((accent) => {
              const id = `${baseId}-${accent.value}`;
              return (
                <Label
                  key={accent.value}
                  htmlFor={id}
                  className={cn(
                    'flex min-w-0 cursor-pointer flex-col items-stretch gap-3 rounded-card bg-panel p-3 font-normal sm:p-4',
                    'shadow-[inset_0_0_0_1.5px_var(--line)] transition-shadow duration-200 ease-day hover:bg-sunken',
                    'has-[[data-state=checked]]:shadow-[inset_0_0_0_2px_var(--ink)]',
                  )}
                >
                  <span aria-hidden className={cn('h-12 w-full rounded-control', accent.swatch)} />
                  <span className="flex min-w-0 items-center gap-2.5">
                    <RadioGroupItem id={id} value={accent.value} />
                    <span className="grid min-w-0">
                      <span className="font-semibold">{accent.label}</span>
                      <span className="truncate text-[13px] text-soft">{accent.app}</span>
                    </span>
                  </span>
                </Label>
              );
            })}
          </RadioGroup>
        </div>

        <div className="grid gap-3">
          <p className="text-[15px] font-semibold">Preview</p>
          <div className="flex flex-wrap items-center gap-3 rounded-card bg-sunken p-4 sm:p-5">
            <span className="inline-flex h-11 items-center rounded-control bg-accent px-5 text-[15px] font-semibold text-on-ink">
              Share board
            </span>
            <Badge variant="accent">3 due today</Badge>
            <span className="inline-flex h-11 items-center rounded-full bg-accent-tint px-4 text-[15px] font-medium text-accent-ink">
              Selected row
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SecuritySection() {
  const otpId = React.useId();
  const otpHintId = React.useId();
  const [code, setCode] = React.useState('');
  const [twoStep, setTwoStep] = React.useState(false);
  const [devices, setDevices] = React.useState(initialDevices);

  return (
    <Card>
      <CardHeader>
        <SectionTitle>Security</SectionTitle>
        <CardDescription>Two-step sign-in and the devices signed in to your account.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8">
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[20px] leading-tight">Two-step sign-in</h3>
            <Badge variant={twoStep ? 'sage' : 'neutral'}>{twoStep ? 'On' : 'Off'}</Badge>
          </div>
          {twoStep ? (
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[15px] text-soft">You'll be asked for a code from your authenticator app.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setTwoStep(false);
                  toast('Two-step sign-in turned off');
                }}
              >
                Turn off
              </Button>
            </div>
          ) : (
            <>
              <Label htmlFor={otpId} className="w-fit">
                Authentication code
              </Label>
              <InputOTP
                id={otpId}
                aria-describedby={otpHintId}
                maxLength={6}
                value={code}
                onChange={(value) => setCode(value.replace(/\D/g, ''))}
                inputMode="numeric"
                containerClassName="gap-2 sm:gap-3"
              >
                <InputOTPGroup className="gap-1.5 sm:gap-2">
                  <InputOTPSlot index={0} className="size-10 sm:size-12" />
                  <InputOTPSlot index={1} className="size-10 sm:size-12" />
                  <InputOTPSlot index={2} className="size-10 sm:size-12" />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup className="gap-1.5 sm:gap-2">
                  <InputOTPSlot index={3} className="size-10 sm:size-12" />
                  <InputOTPSlot index={4} className="size-10 sm:size-12" />
                  <InputOTPSlot index={5} className="size-10 sm:size-12" />
                </InputOTPGroup>
              </InputOTP>
              <p id={otpHintId} className="text-sm text-soft">
                Scan the QR code in your authenticator app, then enter the 6-digit code it shows.
              </p>
              <Button
                className="w-fit"
                disabled={code.length < 6}
                onClick={() => {
                  setTwoStep(true);
                  setCode('');
                  toast.success('Two-step sign-in is on');
                }}
              >
                Turn on
              </Button>
            </>
          )}
        </div>

        <div className="grid gap-2">
          <h3 className="text-[20px] leading-tight">Devices</h3>
          <ItemGroup role="list" aria-label="Signed-in devices" className="-mx-3 sm:-mx-4">
            {devices.map((device) => (
              <Item key={device.id} role="listitem">
                <ItemMedia variant="icon">
                  <device.Icon weight="bold" aria-hidden />
                </ItemMedia>
                <ItemContent className="min-w-40">
                  <ItemTitle>{device.name}</ItemTitle>
                  <ItemDescription>{device.detail}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  {device.current ? (
                    <Badge variant="accent">This device</Badge>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setDevices((list) => list.filter((d) => d.id !== device.id));
                        toast(`Signed out of ${device.name}`);
                      }}
                    >
                      Sign out{' '}<span className="sr-only">of {device.name}</span>
                    </Button>
                  )}
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>
        </div>
      </CardContent>
    </Card>
  );
}

function DangerSection() {
  const [open, setOpen] = React.useState(false);
  const [confirm, setConfirm] = React.useState('');

  return (
    <Card>
      <CardHeader>
        <SectionTitle>Danger zone</SectionTitle>
        <CardDescription>Things you can't undo.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Alert variant="danger" icon={<WarningIcon weight="bold" />}>
          <AlertTitle>Deleting your account is permanent</AlertTitle>
          <AlertDescription>
            Your tasks, drops and branches are removed after 14 days, and shared links stop working straight away.
          </AlertDescription>
        </Alert>
        <Dialog
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) setConfirm('');
          }}
        >
          <DialogTrigger asChild>
            <Button variant="danger" className="w-fit">
              Delete account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete your account?</DialogTitle>
              <DialogDescription>
                This deletes {ACCOUNT_NAME} and everything in it. Type the account name to confirm.
              </DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel>Account name</FieldLabel>
              <FieldControl>
                <Input
                  value={confirm}
                  placeholder={ACCOUNT_NAME}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(event) => setConfirm(event.target.value)}
                />
              </FieldControl>
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="quiet">Cancel</Button>
              </DialogClose>
              <Button
                variant="danger"
                disabled={confirm.trim() !== ACCOUNT_NAME}
                onClick={() => {
                  setOpen(false);
                  setConfirm('');
                  toast('Your account will be deleted in 14 days', {
                    description: 'Sign in before then to keep it.',
                  });
                }}
              >
                Delete my account
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}

/* ---------------------------------------------------------------- block */

export default function SettingsBlock() {
  const [saved, setSaved] = React.useState<SettingsForm>(initialForm);
  const [form, setForm] = React.useState<SettingsForm>(initialForm);
  const [active, setActive] = React.useState<SectionId>('profile');
  const sectionSelectId = React.useId();

  const dirty = !sameForm(form, saved);
  const valid = form.name.trim().length > 0;
  const update = React.useCallback((patch: Partial<SettingsForm>) => setForm((f) => ({ ...f, ...patch })), []);

  function save() {
    setSaved(form);
    toast.success('Settings saved', { description: 'Your changes are live in every app.' });
  }

  let content: React.ReactNode = null;
  switch (active) {
    case 'profile':
      content = <ProfileSection form={form} update={update} />;
      break;
    case 'notifications':
      content = <NotificationsSection form={form} update={update} />;
      break;
    case 'appearance':
      content = <AppearanceSection form={form} update={update} />;
      break;
    case 'security':
      content = <SecuritySection />;
      break;
    case 'danger':
      content = <DangerSection />;
      break;
  }

  return (
    <div data-accent={form.accent} className="flex min-h-svh flex-col bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Logo asChild markSize={26}>
            <a href="#home">fezcode.studio</a>
          </Logo>
          <Button asChild variant="quiet" size="sm">
            <a href="#apps">
              <ArrowLeftIcon weight="bold" aria-hidden />
              Back to apps
            </a>
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-8 sm:px-6 sm:pt-10">
        <div className="grid gap-2">
          <h1 className="text-[clamp(32px,5vw,44px)] leading-none">Settings</h1>
          <p className="text-[16px] text-soft">Your studio account, shared by Urban Tasks, Drops, Daybranch and Cogas.</p>
        </div>

        <div className="mt-6 grid flex-1 content-start gap-6 pb-10 md:mt-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
          <div className="grid gap-2 md:hidden">
            <Label htmlFor={sectionSelectId} className="sr-only">
              Section
            </Label>
            <NativeSelect
              id={sectionSelectId}
              value={active}
              onChange={(event) => setActive(event.target.value as SectionId)}
            >
              {sections.map((section) => (
                <NativeSelectOption key={section.id} value={section.id}>
                  {section.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <nav aria-label="Settings sections" className="hidden md:block">
            <ul className="sticky top-6 grid gap-1">
              {sections.map(({ id, label, Icon }) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-current={active === id ? 'true' : undefined}
                    onClick={() => setActive(id)}
                    className={cn(
                      'flex h-11 w-full cursor-pointer items-center gap-3 rounded-full px-4 text-left text-[15px] font-medium',
                      'transition-colors duration-200 ease-day hover:bg-wash',
                      'aria-[current]:bg-accent-tint aria-[current]:text-accent-ink',
                      id === 'danger' && 'text-danger-ink',
                    )}
                  >
                    <Icon weight="bold" aria-hidden className="size-5 shrink-0" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">{content}</div>
        </div>

        {dirty ? (
          <div
            role="region"
            aria-label="Unsaved changes"
            className="sticky bottom-0 z-20 -mx-4 animate-day-rise px-4 pb-4 sm:-mx-6 sm:px-6 sm:pb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-ink px-5 py-3.5 text-on-ink shadow-float">
              <p className="text-[15px] font-medium">You have unsaved changes.</p>
              <div className="flex items-center gap-2">
                <Button variant="link" className="text-on-ink" onClick={() => setForm(saved)}>
                  Discard
                </Button>
                <Button variant="light" size="sm" disabled={!valid} onClick={save}>
                  Save changes
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <Toaster />
    </div>
  );
}
