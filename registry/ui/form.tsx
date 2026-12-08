import * as React from 'react';
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';

import { cn } from '@/lib/utils';
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';

/*
 * React Hook Form on top of Field. Form shares the form's methods; FormField
 * is a Controller that remembers which field it is; FormItem, FormLabel,
 * FormControl, FormDescription and FormMessage are the Field parts, fed with
 * that field's error. So the control gets its id, aria-invalid while there is
 * an error, and aria-describedby pointing at the hint and the message.
 *
 *   const form = useForm({ resolver: zodResolver(schema), defaultValues });
 *   <Form {...form}>
 *     <form onSubmit={form.handleSubmit(onSubmit)}>
 *       <FormField control={form.control} name="email" render={({ field }) => (
 *         <FormItem>
 *           <FormLabel>Email</FormLabel>
 *           <FormControl><Input {...field} /></FormControl>
 *           <FormDescription>We only use it for the invite.</FormDescription>
 *           <FormMessage />
 *         </FormItem>
 *       )} />
 *     </form>
 *   </Form>
 */
const Form = FormProvider;

type FormFieldContextValue = { name: string };

const FormFieldContext = React.createContext<FormFieldContextValue | null>(null);

function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(props: ControllerProps<TFieldValues, TName, TTransformedValues>) {
  const value = React.useMemo<FormFieldContextValue>(() => ({ name: props.name }), [props.name]);
  return (
    <FormFieldContext value={value}>
      <Controller {...props} />
    </FormFieldContext>
  );
}

/** The current field's name and state (error, invalid, touched, dirty). */
function useFormField() {
  const field = React.useContext(FormFieldContext);
  if (!field) throw new Error('Form parts must be used inside a FormField.');
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: field.name });
  const state = getFieldState(field.name, formState);
  return { name: field.name, ...state };
}

function FormItem({ className, ...props }: React.ComponentProps<typeof Field>) {
  const { error } = useFormField();
  return <Field data-slot="form-item" invalid={error ? true : undefined} className={className} {...props} />;
}

function FormLabel({ className, ...props }: React.ComponentProps<typeof FieldLabel>) {
  const { error } = useFormField();
  return (
    <FieldLabel
      data-slot="form-label"
      data-error={error ? true : undefined}
      className={cn('data-[error=true]:text-danger-ink', className)}
      {...props}
    />
  );
}

/* Renders no element of its own: the child control keeps its data-slot. */
function FormControl(props: React.ComponentProps<typeof FieldControl>) {
  return <FieldControl {...props} />;
}

function FormDescription(props: React.ComponentProps<typeof FieldDescription>) {
  return <FieldDescription data-slot="form-description" {...props} />;
}

/* The field's error message, or its children when there is no error. */
function FormMessage({ children, ...props }: React.ComponentProps<typeof FieldError>) {
  const { error } = useFormField();
  const body = error?.message ? error.message : children;
  return (
    <FieldError data-slot="form-message" {...props}>
      {body}
    </FieldError>
  );
}

export { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, useFormField };
