import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { toast } from '@/components/ui/toast';
import SettingsBlock from '../blocks/settings';
import { expectAccessible } from '../../test/a11y';

// The toast store lives outside React; close whatever a test left open.
afterEach(() => {
  act(() => {
    toast.dismiss();
  });
});

function openSection(name: string) {
  const nav = screen.getByRole('navigation', { name: 'Settings sections' });
  return userEvent.click(within(nav).getByRole('button', { name }));
}

describe('Settings block', () => {
  it('renders the landmarks, the page heading and the profile section first', () => {
    render(<SettingsBlock />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Settings sections' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Settings' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Profile' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Upload photo' })).toBeInTheDocument();
  });

  it('switches sections from the side navigation and from the phone select', async () => {
    render(<SettingsBlock />);
    await openSection('Notifications');
    expect(screen.getByRole('heading', { level: 2, name: 'Notifications' })).toBeInTheDocument();
    expect(screen.getByRole('switch', { name: 'Mentions' })).toBeChecked();
    expect(screen.getByRole('button', { name: 'Notifications' })).toHaveAttribute('aria-current', 'true');

    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Section' }), 'security');
    expect(screen.getByRole('heading', { level: 2, name: 'Security' })).toBeInTheDocument();
    expect(screen.getByLabelText('Authentication code')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign out of iPhone 15' })).toBeInTheDocument();
  });

  it('sets data-accent on the page when an accent is picked', async () => {
    const { container } = render(<SettingsBlock />);
    const page = container.firstElementChild as HTMLElement;
    expect(page).toHaveAttribute('data-accent', 'sage');

    await openSection('Appearance');
    const indigo = screen.getByRole('radio', { name: /Indigo/ });
    await userEvent.click(indigo);
    expect(indigo).toHaveAttribute('aria-checked', 'true');
    expect(page).toHaveAttribute('data-accent', 'indigo');
    expect(screen.getByRole('region', { name: 'Unsaved changes' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Discard' }));
    expect(page).toHaveAttribute('data-accent', 'sage');
    expect(screen.queryByRole('region', { name: 'Unsaved changes' })).not.toBeInTheDocument();
  });

  it('shows the save bar while the form is dirty and saves with a toast', async () => {
    render(<SettingsBlock />);
    expect(screen.queryByRole('region', { name: 'Unsaved changes' })).not.toBeInTheDocument();

    await userEvent.type(screen.getByRole('textbox', { name: 'Display name' }), ' K.');
    const bar = screen.getByRole('region', { name: 'Unsaved changes' });
    expect(within(bar).getByText('You have unsaved changes.')).toBeInTheDocument();

    await userEvent.click(within(bar).getByRole('button', { name: 'Save changes' }));
    expect(await screen.findByText('Settings saved')).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Unsaved changes' })).not.toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Display name' })).toHaveValue('Ayşe Demir K.');
  });

  it('keeps the delete button disabled until the account name is typed', async () => {
    render(<SettingsBlock />);
    await openSection('Danger zone');
    expect(screen.getByRole('alert')).toHaveTextContent('Deleting your account is permanent');

    await userEvent.click(screen.getByRole('button', { name: 'Delete account' }));
    const dialog = await screen.findByRole('dialog', { name: 'Delete your account?' });
    const confirm = within(dialog).getByRole('button', { name: 'Delete my account' });
    expect(confirm).toBeDisabled();

    const input = within(dialog).getByRole('textbox', { name: 'Account name' });
    await userEvent.type(input, 'ayse');
    expect(confirm).toBeDisabled();

    await userEvent.type(input, '-demir');
    expect(confirm).toBeEnabled();

    await userEvent.click(confirm);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(await screen.findByText('Your account will be deleted in 14 days')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SettingsBlock />);
    await expectAccessible(container);
  });

  it('appearance section has no accessibility violations', async () => {
    const { container } = render(<SettingsBlock />);
    await openSection('Appearance');
    await expectAccessible(container);
  });
});
