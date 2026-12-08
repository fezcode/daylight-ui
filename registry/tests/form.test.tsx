import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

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
import FormDemo from '@/demos/form';
import { expectAccessible } from '../../test/a11y';

const projectSchema = z.object({
  project: z.string().trim().min(1, 'Give the project a name.'),
});

type ProjectInput = z.input<typeof projectSchema>;
type ProjectValues = z.output<typeof projectSchema>;

function ProjectForm({ onSubmit }: { onSubmit: (values: ProjectValues) => void }) {
  const form = useForm<ProjectInput, unknown, ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: { project: '' },
  });
  return (
    <Form {...form}>
      <form noValidate aria-label="New project" onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="project"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>Shown on the board.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <button type="submit">Create project</button>
      </form>
    </Form>
  );
}

describe('Form', () => {
  it('wires the label and description before anything is wrong', () => {
    render(<ProjectForm onSubmit={() => {}} />);
    const input = screen.getByRole('textbox', { name: 'Project name' });
    expect(input).toHaveAccessibleDescription('Shown on the board.');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input.closest('[data-slot="form-item"]')).toBeInTheDocument();
  });

  it('shows the error on invalid submit, bound with aria-describedby and aria-invalid', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ProjectForm onSubmit={onSubmit} />);
    await user.click(screen.getByRole('button', { name: 'Create project' }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Give the project a name.');
    expect(alert).toHaveAttribute('data-slot', 'form-message');
    const input = screen.getByRole('textbox', { name: 'Project name' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    await waitFor(() => expect(input.getAttribute('aria-describedby') ?? '').toContain(alert.id));
    expect(input).toHaveAccessibleDescription('Shown on the board. Give the project a name.');
    expect(screen.getByText('Project name')).toHaveAttribute('data-error', 'true');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with the parsed values when valid', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ProjectForm onSubmit={onSubmit} />);
    await user.type(screen.getByRole('textbox', { name: 'Project name' }), '  Garden plans ');
    await user.click(screen.getByRole('button', { name: 'Create project' }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0][0]).toEqual({ project: 'Garden plans' });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('clears the error once the field is fixed', async () => {
    const user = userEvent.setup();
    render(<ProjectForm onSubmit={() => {}} />);
    await user.click(screen.getByRole('button', { name: 'Create project' }));
    await screen.findByRole('alert');
    const input = screen.getByRole('textbox', { name: 'Project name' });
    await user.type(input, 'Garden plans');
    await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAccessibleDescription('Shown on the board.');
  });

  it('demo validates the invite and confirms it inline', async () => {
    const user = userEvent.setup();
    render(<FormDemo />);
    expect(screen.getByRole('form', { name: 'Invite someone' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Role' })).toHaveTextContent('Editor');

    await user.click(screen.getByRole('button', { name: 'Send invite' }));
    const name = screen.getByRole('textbox', { name: 'Name' });
    const email = screen.getByRole('textbox', { name: 'Email' });
    await waitFor(() => expect(screen.getAllByRole('alert')).toHaveLength(2));
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveAttribute('aria-invalid', 'true');
    await waitFor(() => expect(name).toHaveAccessibleDescription('Add their name.'));
    await waitFor(() =>
      expect(email).toHaveAccessibleDescription(
        'We only use it to send the invite. Enter an email address like ada@example.com.',
      ),
    );
    expect(screen.getByRole('status')).toBeEmptyDOMElement();

    await user.type(name, 'Ada Lovelace');
    await user.type(email, 'ada@example.com');
    await user.click(screen.getByRole('button', { name: 'Send invite' }));
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent('Invite sent to Ada Lovelace at ada@example.com.'),
    );
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<FormDemo />);
    await expectAccessible(container);
  });

  it('demo with errors showing has no accessibility violations', async () => {
    const user = userEvent.setup();
    const { container } = render(<FormDemo />);
    await user.click(screen.getByRole('button', { name: 'Send invite' }));
    await waitFor(() => expect(screen.getAllByRole('alert')).toHaveLength(2));
    await expectAccessible(container);
  });
});
