import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { PointerEventsCheckLevel } from '@testing-library/user-event';

import SignUpBlock from '../blocks/sign-up';
import { expectAccessible } from '../../test/a11y';

// input-otp looks for password-manager badges with elementFromPoint, which jsdom lacks.
document.elementFromPoint ??= () => null;

// The code's real input sits over the slots with pointer-events juggling that jsdom can't resolve.
const setup = () => userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never });

async function enterCode(user: ReturnType<typeof setup>, code = '482915') {
  await user.click(screen.getByRole('textbox', { name: 'Invitation code' }));
  await user.keyboard(code);
  await user.click(screen.getByRole('button', { name: 'Continue' }));
  await screen.findByRole('heading', { level: 2, name: 'Set up your account' });
}

describe('SignUpBlock', () => {
  it('starts on the invitation code step with a labelled stepper', () => {
    render(<SignUpBlock />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Accept your invitation' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Enter your invitation code' })).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Invitation progress' })).toHaveAttribute(
      'aria-valuetext',
      'Step 1 of 3: Invitation',
    );
    expect(screen.getByText('Invitation').closest('li')).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('textbox', { name: 'Invitation code' })).toHaveAttribute('maxlength', '6');
  });

  it('blocks Continue until the code is complete', async () => {
    const user = setup();
    render(<SignUpBlock />);
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Enter the 6-digit code from your invitation.');
    expect(screen.getByRole('heading', { level: 2, name: 'Enter your invitation code' })).toBeInTheDocument();

    await user.click(screen.getByRole('textbox', { name: 'Invitation code' }));
    await user.keyboard('482');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('heading', { level: 2, name: 'Enter your invitation code' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('moves through every step and finishes with a link to the apps', async () => {
    const user = setup();
    render(<SignUpBlock />);
    await enterCode(user);
    expect(screen.getByText('Your account').closest('li')).toHaveAttribute('aria-current', 'step');

    // Next is blocked while the account details are invalid.
    await user.click(screen.getByRole('button', { name: 'Create account' }));
    await waitFor(() => expect(screen.getAllByRole('alert')).toHaveLength(3));
    expect(screen.getByText('Add your name.')).toBeInTheDocument();
    expect(screen.getByText('Use at least 3 characters.')).toBeInTheDocument();
    expect(screen.getByText('Use at least 10 characters.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Set up your account' })).toBeInTheDocument();

    await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Defne Aksoy');
    await user.type(screen.getByRole('textbox', { name: 'User name' }), 'defne');
    const password = screen.getByLabelText('Password');
    await user.type(password, 'quiet-river-42');
    expect(password).toHaveAccessibleDescription(/Strength: Strong\./);

    await user.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByRole('heading', { level: 2, name: "You're in" })).toBeInTheDocument();
    expect(screen.getByText(/Your account is ready, Defne Aksoy\./)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open your apps' })).toHaveAttribute('href', 'https://apps.fezcode.studio');
    expect(screen.getByRole('progressbar', { name: 'Invitation progress' })).toHaveAttribute(
      'aria-valuetext',
      'Step 3 of 3: Done',
    );
  });

  it('goes back to the code step and keeps the code', async () => {
    const user = setup();
    render(<SignUpBlock />);
    await enterCode(user);
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(await screen.findByRole('heading', { level: 2, name: 'Enter your invitation code' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Invitation code' })).toHaveValue('482915');
  });

  it('rejects a user name with capitals or spaces', async () => {
    const user = setup();
    render(<SignUpBlock />);
    await enterCode(user);
    await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Defne Aksoy');
    await user.type(screen.getByRole('textbox', { name: 'User name' }), 'Defne A');
    await user.type(screen.getByLabelText('Password'), 'quiet-river-42');
    await user.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Use lowercase letters, digits and hyphens.');
    expect(screen.getByRole('heading', { level: 2, name: 'Set up your account' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SignUpBlock />);
    await expectAccessible(container);
  });

  it('has no accessibility violations on the account step', async () => {
    const user = setup();
    const { container } = render(<SignUpBlock />);
    await enterCode(user);
    await expectAccessible(container);
  });
});
