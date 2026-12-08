import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import SignInBlock from '../blocks/sign-in';
import { expectAccessible } from '../../test/a11y';

describe('SignInBlock', () => {
  it('lays out the page with a main landmark, a heading and the invitation note', () => {
    render(<SignInBlock />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('complementary', { name: 'About fezcode.studio' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByRole('form', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Forgot password?' })).toBeInTheDocument();
    expect(screen.getByText(/Accounts are invitation-only/)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /sign up/i })).not.toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Keep me signed in' })).toBeChecked();
    expect(document.querySelector('[data-slot="flow"]')).toHaveAttribute('data-palette', 'sage');
  });

  it('shows validation errors on an empty submit', async () => {
    const user = userEvent.setup();
    render(<SignInBlock />);
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => expect(screen.getAllByRole('alert')).toHaveLength(2));
    expect(screen.getByText('Enter your email or user name.')).toBeInTheDocument();
    expect(screen.getByText('Enter your password.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email or user name' })).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Password')).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows and hides the password', async () => {
    const user = userEvent.setup();
    render(<SignInBlock />);
    const password = screen.getByLabelText('Password');
    expect(password).toHaveAttribute('type', 'password');

    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(password).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(password).toHaveAttribute('type', 'password');
  });

  it('shows a spinner while signing in, then confirms', async () => {
    const user = userEvent.setup();
    render(<SignInBlock />);
    await user.type(screen.getByRole('textbox', { name: 'Email or user name' }), 'defne');
    await user.type(screen.getByLabelText('Password'), 'quiet-river-42');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    const busy = await screen.findByRole('button', { name: 'Signing in' });
    expect(busy).toBeDisabled();
    expect(busy.querySelector('[data-slot="spinner"]')).not.toBeNull();
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Signed in as defne.'), {
      timeout: 3000,
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SignInBlock />);
    await expectAccessible(container);
  });

  it('has no accessibility violations with errors showing', async () => {
    const user = userEvent.setup();
    const { container } = render(<SignInBlock />);
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    await waitFor(() => expect(screen.getAllByRole('alert')).toHaveLength(2));
    await expectAccessible(container);
  });
});
