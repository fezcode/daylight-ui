import * as React from 'react';
import { CaretUpDownIcon, CheckIcon, XIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

/*
 * A select you can type into. The trigger looks like the select trigger; the
 * card under it holds a search field and the options, with a check on the
 * chosen ones. ComboboxMulti keeps several values and shows them as small
 * badges in the field, each with its own remove button.
 */
type ComboboxOption = {
  value: string;
  label: string;
  /** Extra words that should find this option. */
  keywords?: string[];
  /** Shown before the label, in the list and in the trigger. */
  icon?: React.ReactNode;
  disabled?: boolean;
};

type ComboboxSharedProps = {
  options: ComboboxOption[];
  /** Shown in the trigger while nothing is chosen. */
  placeholder?: string;
  /** Placeholder of the search field. */
  searchPlaceholder?: string;
  /** Shown when the search matches nothing. */
  emptyText?: React.ReactNode;
  /** Accessible name of the search field and the list, e.g. "Projects". */
  label?: string;
  /** Extra classes for the floating card. */
  contentClassName?: string;
};

function useControllableState<T>(prop: T | undefined, defaultProp: T, onChange?: (value: T) => void) {
  const [inner, setInner] = React.useState<T>(defaultProp);
  const controlled = prop !== undefined;
  const value = controlled ? prop : inner;
  const setValue = React.useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [value, setValue] as const;
}

const triggerSurface = [
  'bg-panel text-ink shadow-[inset_0_0_0_1.5px_var(--line)] transition-[box-shadow,background-color] duration-200 ease-day',
  'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]',
];

function ComboboxOptions({
  options,
  isChosen,
  onPick,
  label,
  searchPlaceholder,
  emptyText,
  defaultHighlighted,
}: {
  options: ComboboxOption[];
  isChosen: (value: string) => boolean;
  onPick: (value: string) => void;
  label: string;
  searchPlaceholder: string;
  emptyText: React.ReactNode;
  defaultHighlighted?: string;
}) {
  return (
    <Command label={label} defaultValue={defaultHighlighted} className="rounded-card">
      <CommandInput placeholder={searchPlaceholder} />
      <CommandList label={label} className="max-h-72">
        <CommandEmpty>{emptyText}</CommandEmpty>
        {options.map((option) => {
          const chosen = isChosen(option.value);
          return (
            <CommandItem
              key={option.value}
              data-slot="combobox-option"
              value={option.value}
              keywords={[option.label, ...(option.keywords ?? [])]}
              disabled={option.disabled}
              aria-checked={chosen}
              data-checked={chosen}
              onSelect={() => onPick(option.value)}
              className="pr-9"
            >
              {option.icon}
              <span className="truncate">{option.label}</span>
              <CheckIcon
                aria-hidden
                weight="bold"
                className={cn('absolute right-3 size-4 text-accent', chosen ? 'opacity-100' : 'opacity-0')}
              />
            </CommandItem>
          );
        })}
      </CommandList>
    </Command>
  );
}

function Combobox({
  options,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  placeholder = 'Choose an option',
  searchPlaceholder = 'Search',
  emptyText = 'No results found.',
  label,
  contentClassName,
  className,
  disabled,
  ...props
}: Omit<React.ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'children'> &
  ComboboxSharedProps & {
    /** The chosen option's value; an empty string means nothing is chosen. */
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
  }) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange);
  const chosen = options.find((option) => option.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          data-slot="combobox-trigger"
          type="button"
          role="combobox"
          aria-expanded={open}
          data-placeholder={chosen ? undefined : ''}
          disabled={disabled}
          className={cn(
            triggerSurface,
            'flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-control px-4 text-left text-[15px] whitespace-nowrap',
            'hover:bg-paper data-[state=open]:shadow-[inset_0_0_0_1.5px_var(--accent)] data-[placeholder]:text-soft',
            'disabled:cursor-not-allowed disabled:opacity-50',
            '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
            className,
          )}
          {...props}
        >
          <span data-slot="combobox-value" className="flex min-w-0 items-center gap-2 truncate">
            {chosen?.icon}
            <span className="truncate">{chosen ? chosen.label : placeholder}</span>
          </span>
          <CaretUpDownIcon aria-hidden weight="bold" className="size-4 text-soft" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        data-slot="combobox-content"
        align="start"
        aria-label={label ?? placeholder}
        className={cn('w-(--radix-popover-trigger-width) min-w-56 overflow-hidden p-0', contentClassName)}
      >
        <ComboboxOptions
          options={options}
          isChosen={(v) => v === value}
          onPick={(v) => {
            setValue(v);
            setOpen(false);
          }}
          label={label ?? placeholder}
          searchPlaceholder={searchPlaceholder}
          emptyText={emptyText}
          defaultHighlighted={chosen ? chosen.value : undefined}
        />
      </PopoverContent>
    </Popover>
  );
}

function ComboboxMulti({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = 'Choose options',
  searchPlaceholder = 'Search',
  emptyText = 'No results found.',
  label,
  contentClassName,
  className,
  disabled,
  ...props
}: Omit<React.ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'children'> &
  ComboboxSharedProps & {
    /** The chosen values, in the order they were picked. */
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
  }) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = useControllableState<string[]>(valueProp, defaultValue ?? [], onValueChange);
  const chosen = value
    .map((v) => options.find((option) => option.value === v))
    .filter((option): option is ComboboxOption => option !== undefined);

  const toggle = (v: string) => setValue(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div
          data-slot="combobox-multi"
          data-disabled={disabled ? '' : undefined}
          className={cn(
            triggerSurface,
            'flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-control py-1.5 pr-1.5 pl-2',
            'has-[[data-slot=combobox-trigger][data-state=open]]:shadow-[inset_0_0_0_1.5px_var(--accent)]',
            'data-[disabled]:opacity-50',
            className,
          )}
        >
          {chosen.map((option) => (
            <Badge key={option.value} variant="accent" data-slot="combobox-badge" className="gap-1 py-0.5 pr-1 pl-2.5">
              {option.label}
              {!disabled && (
                <button
                  type="button"
                  aria-label={`Remove ${option.label}`}
                  onClick={() => setValue(value.filter((x) => x !== option.value))}
                  className="inline-flex size-5 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-wash-strong"
                >
                  <XIcon aria-hidden weight="bold" className="size-3" />
                </button>
              )}
            </Badge>
          ))}
          <PopoverTrigger asChild>
            <button
              data-slot="combobox-trigger"
              type="button"
              role="combobox"
              aria-expanded={open}
              data-placeholder={chosen.length ? undefined : ''}
              disabled={disabled}
              className={cn(
                'flex h-8 min-w-24 flex-1 cursor-pointer items-center justify-between gap-2 rounded-small px-2 text-left text-[15px]',
                'data-[placeholder]:text-soft disabled:cursor-not-allowed',
              )}
              {...props}
            >
              {chosen.length ? (
                <span className="sr-only">{chosen.map((option) => option.label).join(', ')}</span>
              ) : (
                <span className="truncate">{placeholder}</span>
              )}
              <CaretUpDownIcon aria-hidden weight="bold" className="ml-auto size-4 shrink-0 text-soft" />
            </button>
          </PopoverTrigger>
        </div>
      </PopoverAnchor>
      <PopoverContent
        data-slot="combobox-content"
        align="start"
        aria-label={label ?? placeholder}
        className={cn('w-(--radix-popover-trigger-width) min-w-56 overflow-hidden p-0', contentClassName)}
      >
        <ComboboxOptions
          options={options}
          isChosen={(v) => value.includes(v)}
          onPick={toggle}
          label={label ?? placeholder}
          searchPlaceholder={searchPlaceholder}
          emptyText={emptyText}
        />
      </PopoverContent>
    </Popover>
  );
}

export { Combobox, ComboboxMulti, type ComboboxOption };
