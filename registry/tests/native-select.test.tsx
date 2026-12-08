import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import NativeSelectDemo from '@/demos/native-select';
import { expectAccessible } from '../../test/a11y';

describe('NativeSelect', () => {
  it('is a labelled combobox showing the chosen option', () => {
    render(<NativeSelectDemo />);
    const repeat = screen.getByRole('combobox', { name: 'Repeat' });
    expect(repeat).toHaveAttribute('data-slot', 'native-select');
    expect(repeat).toHaveValue('never');
    expect(screen.getByRole('option', { name: 'Never' })).toHaveProperty('selected', true);
    expect(screen.getByRole('combobox', { name: 'Move to list' })).toHaveValue('groceries');
  });

  it('groups options under their labels', () => {
    render(<NativeSelectDemo />);
    const work = screen.getByRole('group', { name: 'Work' });
    expect(work).toHaveAttribute('data-slot', 'native-select-optgroup');
    expect(screen.getByRole('option', { name: 'Archived projects' })).toBeDisabled();
  });

  it('takes focus from the keyboard and changes value when an option is chosen', async () => {
    render(<NativeSelectDemo />);
    const repeat = screen.getByRole('combobox', { name: 'Repeat' });
    await userEvent.tab();
    expect(repeat).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('combobox', { name: 'Move to list' })).toHaveFocus();

    await userEvent.selectOptions(repeat, 'Every week');
    expect(repeat).toHaveValue('weekly');
    expect(screen.getByText('A new copy appears when you finish this one.')).toBeInTheDocument();
  });

  it('stays controlled', async () => {
    const onChange = vi.fn();
    render(
      <NativeSelect aria-label="Priority" value="low" onChange={onChange}>
        <NativeSelectOption value="low">Low</NativeSelectOption>
        <NativeSelectOption value="high">High</NativeSelectOption>
      </NativeSelect>,
    );
    const select = screen.getByRole('combobox', { name: 'Priority' });
    await userEvent.selectOptions(select, 'high');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(select).toHaveValue('low');
  });

  it('sizes, carries a hidden caret and puts className on the wrapper', () => {
    const { container } = render(
      <NativeSelect aria-label="Sort" size="sm" className="w-48">
        <NativeSelectOption value="due">Due date</NativeSelectOption>
      </NativeSelect>,
    );
    const select = screen.getByRole('combobox', { name: 'Sort' });
    expect(select).toHaveAttribute('data-size', 'sm');
    expect(select.parentElement).toHaveAttribute('data-slot', 'native-select-wrapper');
    expect(select.parentElement?.className).toContain('w-48');
    expect(select.parentElement?.className).not.toContain('w-full');
    const icon = container.querySelector('[data-slot="native-select-icon"]');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('drops the caret for a multiple select', () => {
    const { container } = render(
      <NativeSelect aria-label="Labels" multiple defaultValue={['home']}>
        <NativeSelectOption value="home">Home</NativeSelectOption>
        <NativeSelectOption value="errands">Errands</NativeSelectOption>
      </NativeSelect>,
    );
    expect(screen.getByRole('listbox', { name: 'Labels' })).toHaveAttribute('data-multiple', 'true');
    expect(container.querySelector('[data-slot="native-select-icon"]')).toBeNull();
  });

  it('is skipped by the keyboard when disabled', async () => {
    render(
      <>
        <NativeSelect aria-label="List" disabled>
          <NativeSelectOption value="inbox">Inbox</NativeSelectOption>
        </NativeSelect>
        <button type="button">Save</button>
      </>,
    );
    expect(screen.getByRole('combobox', { name: 'List' })).toBeDisabled();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<NativeSelectDemo />);
    await expectAccessible(container);
  });
});
