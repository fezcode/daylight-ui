import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Spinner } from '@/components/ui/spinner';
import SpinnerDemo from '@/demos/spinner';
import { expectAccessible } from '../../test/a11y';

describe('Spinner', () => {
  it('is a status named Loading by default', () => {
    render(<Spinner />);
    const status = screen.getByRole('status', { name: 'Loading' });
    expect(status).toHaveAttribute('data-slot', 'spinner');
    expect(status).toHaveAttribute('data-size', 'md');
    expect(status).toHaveTextContent('Loading');
  });

  it('takes a label and a size', () => {
    render(<Spinner size="lg" label="Loading your boards" />);
    const status = screen.getByRole('status', { name: 'Loading your boards' });
    expect(status).toHaveAttribute('data-size', 'lg');
    expect(status.className).toContain('size-10');
  });

  it('is hidden from assistive technology when decorative', () => {
    const { container } = render(<Spinner decorative />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(container.querySelector('[data-slot="spinner"]')).toHaveAttribute('aria-hidden', 'true');
  });

  it('demo shows loading states and a saving button', async () => {
    render(<SpinnerDemo />);
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'Checking for updates' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }));
    const saving = screen.getByRole('button', { name: 'Saving' });
    expect(saving).toBeDisabled();
    expect(saving.querySelector('[data-slot="spinner"]')).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SpinnerDemo />);
    await expectAccessible(container);
  });
});
