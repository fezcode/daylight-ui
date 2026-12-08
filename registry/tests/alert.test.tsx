import { render, screen } from '@testing-library/react';
import { InfoIcon } from '@phosphor-icons/react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import AlertDemo from '@/demos/alert';
import { expectAccessible } from '../../test/a11y';

describe('Alert', () => {
  it('uses role="alert" only for danger, role="status" otherwise', () => {
    render(
      <>
        <Alert variant="danger">
          <AlertTitle>Couldn't upload</AlertTitle>
        </Alert>
        <Alert variant="sage">
          <AlertTitle>Drop received</AlertTitle>
        </Alert>
        <Alert>
          <AlertTitle>Sync is paused</AlertTitle>
        </Alert>
      </>,
    );
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByRole('alert')).toHaveTextContent("Couldn't upload");
    const statuses = screen.getAllByRole('status');
    expect(statuses).toHaveLength(2);
    expect(statuses[1]).toHaveAttribute('data-variant', 'neutral');
    expect(statuses[1].className).toContain('bg-sunken');
  });

  it('renders the title, description and a hidden leading icon', () => {
    render(
      <Alert variant="indigo" icon={<InfoIcon data-testid="icon" />}>
        <AlertTitle>New version</AlertTitle>
        <AlertDescription>Cogas 2.1 is ready to install.</AlertDescription>
      </Alert>,
    );
    const alert = screen.getByRole('status');
    expect(alert).toHaveTextContent('New version');
    expect(alert).toHaveTextContent('Cogas 2.1 is ready to install.');
    expect(alert.className).toContain('bg-indigo-tint');
    expect(screen.getByTestId('icon').closest('[data-slot="alert-icon"]')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('New version')).toHaveAttribute('data-slot', 'alert-title');
  });

  it('lets role and className be overridden', () => {
    render(
      <Alert role="note" className="p-3">
        Drafts are kept for 30 days.
      </Alert>,
    );
    const note = screen.getByRole('note');
    expect(note.className).toContain('p-3');
    expect(note.className).not.toContain('p-5');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<AlertDemo />);
    await expectAccessible(container);
  });
});
