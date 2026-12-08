import * as React from 'react';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

/*
 * A form field that wires itself up. Field makes the ids; FieldLabel points at
 * the control; FieldControl hands its one child the id, aria-describedby (the
 * description and the error, whichever are showing) and aria-invalid. An error
 * with no content renders nothing, so the field is only invalid while there is
 * something to say.
 *
 *   <Field>
 *     <FieldLabel>Project name</FieldLabel>
 *     <FieldControl><Input /></FieldControl>
 *     <FieldDescription>Shown on the board.</FieldDescription>
 *     <FieldError>{error}</FieldError>
 *   </Field>
 */
type FieldContextValue = {
  controlId: string;
  descriptionId: string;
  errorId: string;
  invalid: boolean;
  hasDescription: boolean;
  hasError: boolean;
  setHasDescription: React.Dispatch<React.SetStateAction<boolean>>;
  setHasError: React.Dispatch<React.SetStateAction<boolean>>;
};

const FieldContext = React.createContext<FieldContextValue | null>(null);

function useFieldContext(part: string) {
  const context = React.useContext(FieldContext);
  if (!context) throw new Error(`${part} must be used inside a Field.`);
  return context;
}

function Field({
  className,
  invalid,
  ...props
}: React.ComponentProps<'div'> & {
  /** Mark the control invalid. Defaults to true while a FieldError has content. */
  invalid?: boolean;
}) {
  const id = React.useId();
  const [hasDescription, setHasDescription] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);
  const isInvalid = invalid ?? hasError;

  const value = React.useMemo<FieldContextValue>(
    () => ({
      controlId: `${id}-control`,
      descriptionId: `${id}-description`,
      errorId: `${id}-error`,
      invalid: isInvalid,
      hasDescription,
      hasError,
      setHasDescription,
      setHasError,
    }),
    [id, isInvalid, hasDescription, hasError],
  );

  return (
    <FieldContext value={value}>
      <div
        data-slot="field"
        data-invalid={isInvalid || undefined}
        // content-start: beside a taller field (one with a hint), rows stay packed at
        // the top instead of stretching and pushing the label and input down.
        className={cn('grid content-start gap-2', className)}
        {...props}
      />
    </FieldContext>
  );
}

function FieldLabel(props: React.ComponentProps<typeof Label>) {
  const { controlId } = useFieldContext('FieldLabel');
  return <Label data-slot="field-label" htmlFor={controlId} {...props} />;
}

/* Renders no element of its own: the child (Input, Textarea, Checkbox...) keeps its data-slot. */
function FieldControl(props: React.ComponentProps<typeof Slot.Root>) {
  const { controlId, descriptionId, errorId, invalid, hasDescription, hasError } = useFieldContext('FieldControl');
  const describedBy = [hasDescription ? descriptionId : null, hasError ? errorId : null].filter(Boolean).join(' ');
  return (
    <Slot.Root
      id={controlId}
      aria-describedby={describedBy || undefined}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<'p'>) {
  const { descriptionId, setHasDescription } = useFieldContext('FieldDescription');
  React.useEffect(() => {
    setHasDescription(true);
    return () => setHasDescription(false);
  }, [setHasDescription]);
  return (
    <p
      data-slot="field-description"
      className={cn('text-sm leading-snug text-soft', className)}
      {...props}
      id={descriptionId}
    />
  );
}

function FieldError({ className, children, ...props }: React.ComponentProps<'p'>) {
  const { errorId, setHasError } = useFieldContext('FieldError');
  const hasContent = children !== undefined && children !== null && children !== false && children !== '';
  React.useEffect(() => {
    if (!hasContent) return undefined;
    setHasError(true);
    return () => setHasError(false);
  }, [hasContent, setHasError]);

  if (!hasContent) return null;
  return (
    <p
      data-slot="field-error"
      role="alert"
      className={cn('text-sm leading-snug font-medium text-danger-ink', className)}
      {...props}
      id={errorId}
    >
      {children}
    </p>
  );
}

export { Field, FieldControl, FieldDescription, FieldError, FieldLabel };
