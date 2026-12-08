import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Combobox } from '@/components/ui/combobox';
import ComboboxDemo from '@/demos/combobox';
import { expectAccessible } from '../../test/a11y';

/** Open the single-value "Project" combobox with a click and wait for the search field to take focus. */
async function openProjects() {
  render(<ComboboxDemo />);
  const trigger = screen.getByRole('combobox', { name: 'Project' });
  await userEvent.click(trigger);
  const listbox = await screen.findByRole('listbox', { name: 'Projects' });
  const input = screen.getByRole('combobox', { name: 'Projects' });
  await waitFor(() => expect(input).toHaveFocus());
  return { trigger, listbox, input };
}

/** Open the multi-value "Labels" combobox. */
async function openLabels() {
  render(<ComboboxDemo />);
  const trigger = screen.getByRole('combobox', { name: 'Labels' });
  await userEvent.click(trigger);
  const listbox = await screen.findByRole('listbox', { name: 'Labels to add' });
  await waitFor(() => expect(screen.getByRole('combobox', { name: 'Labels to add' })).toHaveFocus());
  return { trigger, listbox };
}

describe('Combobox', () => {
  it('is a collapsed combobox showing the placeholder', () => {
    render(<ComboboxDemo />);
    const trigger = screen.getByRole('combobox', { name: 'Project' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveTextContent('Choose a project');
    expect(trigger).toHaveAttribute('data-placeholder');
  });

  it('opens a searchable list of options', async () => {
    const { trigger } = await openProjects();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog', { name: 'Projects' })).toHaveAttribute('data-slot', 'combobox-content');
    expect(screen.getAllByRole('option')).toHaveLength(5);
    expect(screen.getByRole('option', { name: 'Drops' })).toHaveAttribute('aria-checked', 'false');
  });

  it('filters the options as you type', async () => {
    await openProjects();
    await userEvent.keyboard('dro');
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));
    expect(screen.getByRole('option', { name: 'Drops' })).toBeInTheDocument();
  });

  it('shows the empty state when nothing matches', async () => {
    await openProjects();
    await userEvent.keyboard('zzz');
    expect(await screen.findByText('No project found.')).toBeInTheDocument();
    expect(screen.queryAllByRole('option')).toHaveLength(0);
  });

  it('chooses an option with a click, closes and marks it with a check', async () => {
    const { trigger } = await openProjects();
    await userEvent.click(screen.getByRole('option', { name: 'Drops' }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger).toHaveTextContent('Drops');
    expect(trigger).not.toHaveAttribute('data-placeholder');
    expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    await screen.findByRole('listbox', { name: 'Projects' });
    expect(screen.getByRole('option', { name: 'Drops' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('option', { name: 'Drops' })).toHaveAttribute('aria-selected', 'true');
  });

  it('works from the keyboard: open, type, Enter', async () => {
    render(<ComboboxDemo />);
    const trigger = screen.getByRole('combobox', { name: 'Project' });
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    const input = await screen.findByRole('combobox', { name: 'Projects' });
    await waitFor(() => expect(input).toHaveFocus());
    await userEvent.keyboard('day');
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Daybranch' })).toHaveAttribute('aria-selected', 'true'),
    );
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger).toHaveTextContent('Daybranch');
    expect(trigger).toHaveFocus();
  });

  it('closes with Escape without changing the value', async () => {
    const { trigger } = await openProjects();
    await userEvent.keyboard('{ArrowDown}{Escape}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger).toHaveTextContent('Choose a project');
    expect(trigger).toHaveFocus();
  });

  it('calls onValueChange with the chosen value', async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox
        aria-label="Drop folder"
        options={[
          { value: 'photos', label: 'Photos' },
          { value: 'receipts', label: 'Receipts' },
        ]}
        onValueChange={onValueChange}
        label="Folders"
      />,
    );
    await userEvent.click(screen.getByRole('combobox', { name: 'Drop folder' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Receipts' }));
    expect(onValueChange).toHaveBeenCalledWith('receipts');
  });

  describe('ComboboxMulti', () => {
    it('shows the chosen values as removable badges', () => {
      render(<ComboboxDemo />);
      expect(screen.getByRole('button', { name: 'Remove Home' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Remove Work' })).not.toBeInTheDocument();
    });

    it('adds and removes values from the list and stays open', async () => {
      await openLabels();
      expect(screen.getByRole('option', { name: 'Home' })).toHaveAttribute('aria-checked', 'true');
      await userEvent.click(screen.getByRole('option', { name: 'Work' }));
      expect(screen.getByRole('option', { name: 'Work' })).toHaveAttribute('aria-checked', 'true');
      expect(screen.getByRole('button', { name: 'Remove Work' })).toBeInTheDocument();
      expect(screen.getByRole('listbox', { name: 'Labels to add' })).toBeInTheDocument();

      await userEvent.click(screen.getByRole('option', { name: 'Work' }));
      expect(screen.getByRole('option', { name: 'Work' })).toHaveAttribute('aria-checked', 'false');
      expect(screen.queryByRole('button', { name: 'Remove Work' })).not.toBeInTheDocument();
    });

    it('finds an option by keyword and adds it with Enter', async () => {
      await openLabels();
      await userEvent.keyboard('blocked');
      await waitFor(() =>
        expect(screen.getByRole('option', { name: 'Waiting on someone' })).toHaveAttribute('aria-selected', 'true'),
      );
      await userEvent.keyboard('{Enter}');
      expect(await screen.findByRole('button', { name: 'Remove Waiting on someone' })).toBeInTheDocument();
    });

    it('removes a value with its badge button', async () => {
      render(<ComboboxDemo />);
      await userEvent.click(screen.getByRole('button', { name: 'Remove Home' }));
      expect(screen.queryByRole('button', { name: 'Remove Home' })).not.toBeInTheDocument();
      expect(screen.getByRole('combobox', { name: 'Labels' })).toHaveTextContent('Add labels');
    });
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ComboboxDemo />);
    await expectAccessible(container);
  });

  it('open list has no accessibility violations', async () => {
    await openProjects();
    await expectAccessible(screen.getByRole('dialog', { name: 'Projects' }));
  });

  it('open multi list has no accessibility violations', async () => {
    await openLabels();
    await expectAccessible(screen.getByRole('dialog', { name: 'Labels to add' }));
  });
});
