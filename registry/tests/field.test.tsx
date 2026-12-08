import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import FieldDemo from '@/demos/field';
import { expectAccessible } from '../../test/a11y';

describe('Field', () => {
  it('wires the label and description to the control', () => {
    render(
      <Field>
        <FieldLabel>Project name</FieldLabel>
        <FieldControl>
          <Input />
        </FieldControl>
        <FieldDescription>Shown on the board.</FieldDescription>
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Project name' });
    expect(input).toHaveAttribute('data-slot', 'input');
    expect(input).toHaveAccessibleDescription('Shown on the board.');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('marks the control invalid and describes it with the error', () => {
    render(
      <Field>
        <FieldLabel>Project name</FieldLabel>
        <FieldControl>
          <Input />
        </FieldControl>
        <FieldDescription>Shown on the board.</FieldDescription>
        <FieldError>Give the project a name.</FieldError>
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Project name' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Shown on the board. Give the project a name.');
    expect(screen.getByRole('alert')).toHaveTextContent('Give the project a name.');
  });

  it('renders nothing for an empty error and stays valid', () => {
    render(
      <Field>
        <FieldLabel>Project name</FieldLabel>
        <FieldControl>
          <Input />
        </FieldControl>
        <FieldError>{''}</FieldError>
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Project name' });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).not.toHaveAttribute('aria-describedby');
  });

  it('can be marked invalid without an error message', () => {
    render(
      <Field invalid>
        <FieldLabel>Short link</FieldLabel>
        <FieldControl>
          <Input />
        </FieldControl>
      </Field>,
    );
    expect(screen.getByRole('textbox', { name: 'Short link' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('works with a checkbox, label after the control', async () => {
    render(
      <Field className="flex items-center gap-3">
        <FieldControl>
          <Checkbox />
        </FieldControl>
        <FieldLabel>Notify me when it ships</FieldLabel>
      </Field>,
    );
    await userEvent.click(screen.getByText('Notify me when it ships'));
    expect(screen.getByRole('checkbox', { name: 'Notify me when it ships' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  it('demo shows a live error, clears it when fixed, and validates on submit', async () => {
    const user = userEvent.setup();
    render(<FieldDemo />);
    expect(screen.getByRole('form', { name: 'New project' })).toBeInTheDocument();

    const slug = screen.getByRole('textbox', { name: 'Short link' });
    expect(slug).toHaveAttribute('aria-invalid', 'true');
    expect(slug).toHaveAccessibleDescription(/Use lowercase letters, numbers and dashes\./);
    expect(screen.getByRole('alert')).toHaveTextContent('Use lowercase letters, numbers and dashes.');

    await user.clear(slug);
    await user.type(slug, 'garden-plans');
    expect(slug).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    const name = screen.getByRole('textbox', { name: 'Project name' });
    await user.clear(name);
    await user.click(screen.getByRole('button', { name: 'Create project' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Give the project a name.');
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('Give the project a name.');

    await user.type(name, 'Garden plans');
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Created Garden plans.');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<FieldDemo />);
    await expectAccessible(container);
  });
});
