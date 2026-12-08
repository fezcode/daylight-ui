import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SelectDemo from '@/demos/select';
import { expectAccessible } from '../../test/a11y';

async function openList() {
  const trigger = screen.getByRole('combobox', { name: 'List' });
  await userEvent.tab();
  expect(trigger).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  const listbox = await screen.findByRole('listbox');
  return { trigger, listbox };
}

describe('Select', () => {
  it('is a labelled combobox showing the chosen value', () => {
    render(<SelectDemo />);
    const trigger = screen.getByRole('combobox', { name: 'List' });
    expect(trigger).toHaveTextContent('Inbox');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the placeholder until something is chosen', () => {
    render(
      <Select>
        <SelectTrigger aria-label="Reminder">
          <SelectValue placeholder="No reminder" />
        </SelectTrigger>
        <SelectContent aria-label="Reminders">
          <SelectItem value="1h">1 hour before</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Reminder' });
    expect(trigger).toHaveTextContent('No reminder');
    expect(trigger).toHaveAttribute('data-placeholder');
  });

  it('opens from the keyboard and focuses the selected option', async () => {
    render(<SelectDemo />);
    const { trigger } = await openList();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const inbox = screen.getByRole('option', { name: 'Inbox' });
    expect(inbox).toHaveAttribute('aria-selected', 'true');
    await waitFor(() => expect(inbox).toHaveFocus());
  });

  it('moves with the arrow keys and chooses with Enter', async () => {
    render(<SelectDemo />);
    const { trigger } = await openList();
    await waitFor(() => expect(screen.getByRole('option', { name: 'Inbox' })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(screen.getByRole('option', { name: 'Groceries' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger).toHaveTextContent('Groceries');
    expect(trigger).toHaveFocus();
  });

  it('closes with Escape without changing the value', async () => {
    render(<SelectDemo />);
    const { trigger } = await openList();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger).toHaveTextContent('Inbox');
    expect(trigger).toHaveFocus();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SelectDemo />);
    await expectAccessible(container);
  });

  it('open menu has no accessibility violations', async () => {
    render(<SelectDemo />);
    const { listbox } = await openList();
    await expectAccessible(listbox);
  });
});
